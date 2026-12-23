"""exam/mock/src/{tc,gs,toeic,ielts}.txt → exam/mock/data.json（英文版原創模擬試題，和歷屆 exam/data.json 分開）。
用法：python3 tools/build-mock.py（有錯誤就不寫檔、回傳 1）
題目一行：題型|題目|正確答案|錯1|錯2|錯3|中文翻譯|詳解
  題型 V=字彙 G=文法 D=對話 R=閱讀；P| 開頭是短文（之後的 R 題都屬於這篇）；#n 是第 n 回
正確答案永遠寫第一個。答案位置由這支程式分配：每類 150 題 A–D 各 37 或 38 題，四類合計 A–D 各 150 題（完全均分）。"""
import json,random,re,sys,collections,pathlib
R=pathlib.Path(__file__).resolve().parent.parent
CAT=[('tc','統測'),('gs','學測'),('toeic','多益'),('ielts','雅思')]
SEC={'V':'vocab','G':'gram','D':'dialog','R':'reading'}
PAPERS,PER=10,15
OKP={'due to','owing to','cut in','blends in','attended to','where in','will reach to'}  # 故意考介系詞用法的干擾選項
papers,items,pas,err=[],[],[],[]
norm=lambda t:re.sub(r'[^a-z0-9]+',' ',t.lower().replace('’',"'")).strip()
real={norm(i['q']) for i in json.loads((R/'exam/data.json').read_text('utf8'))['items']}
seen,seenP={},{}
for ci,(c,ex) in enumerate(CAT):
    y=0;pid=None;q=0;mine=[]
    for ln,l in enumerate((R/f'exam/mock/src/{c}.txt').read_text('utf8').splitlines(),1):
        l=l.strip();at=f'{c}.txt:{ln}'
        if not l:continue
        if l[0]=='#':
            y+=1;pid=None;q=0
            if l!='#%d'%y:err.append(at+' 回數編號錯誤')
            papers.append({'id':f'mk-{c}-{y:02d}','ex':ex,'y':y,'n':0,'mk':1});continue
        pp=papers[-1]
        if l.startswith('P|'):
            t=l[2:].strip();k=norm(t)
            if k in seenP:err.append(at+' 短文重複 '+seenP[k])
            seenP[k]=at;pid=pp['id']+'-p1';pas.append({'id':pid,'sec':'reading','text':t});continue
        f=[t.strip() for t in l.split('|')]
        if len(f)!=8 or f[0] not in SEC or not all(f):err.append(at+' 欄位錯誤');continue
        o=f[2:6]
        if len({norm(x) for x in o})!=4:err.append(at+' 選項重複')
        if f[0] in 'VGD' and '______' not in f[1]:err.append(at+' 沒有空格 ______')
        if f[0]=='R' and not pid:err.append(at+' 閱讀題前面沒有短文')
        for x in o[1:]:
            if x not in OKP and re.search(r' (to|in|from|for)$',x) and not re.search(r' (to|in|from|for)$',o[0]):err.append(at+f' 干擾選項「{x}」多了介系詞，不自然')
        if not re.search(r'[\u4e00-\u9fff]',f[6]) or not re.search(r'[\u4e00-\u9fff]',f[7]):err.append(at+' 翻譯或詳解不是中文')
        k=norm(f[1])
        if f[0]!='R':
            if k in seen:err.append(at+' 題目重複 '+seen[k])
            if k in real:err.append(at+' 和歷屆試題重複')
        else:
            k=pid+'|'+k
            if k in seen:err.append(at+' 閱讀題重複 '+seen[k])
        seen[k]=at
        q+=1;it={'id':f"{pp['id']}-{q:02d}",'ex':ex,'y':y,'sec':SEC[f[0]],'n':q,'q':f[1],'o':o,'pp':pp['id'],'zh':f[6],'why':f[7],'mk':1}
        if f[0]=='R':it['p']=pid
        mine.append(it);pp['n']=q
    if y!=PAPERS:err.append(f'{c} 只有 {y} 回（要 {PAPERS} 回）')
    # 答案位置：這一類 A–D 各 37 或 38 題（多出的 2 題輪流給 AB／CD），打散後依序分配
    n=len(mine);base=[i%4 for i in range(n)]
    extra=[0,1] if ci%2==0 else [2,3]
    pos=[a for a in range(4) for _ in range(n//4)]+extra[:n%4]+[a for a in range(4) if a not in extra][:max(0,n%4-2)]
    random.Random('mock-'+c).shuffle(pos)
    for it,a in zip(mine,pos):
        ans=it['o'][0];rest=it['o'][1:];random.Random(it['id']).shuffle(rest);rest.insert(a,ans);it['o']=rest;it['a']=a
    items+=mine
for p in papers:
    if p['n']!=PER:err.append(p['id']+' 題數 %d（要 %d）'%(p['n'],PER))
dist=collections.Counter(i['a'] for i in items)
print(len(papers),'回',len(items),'題',len(pas),'篇短文')
for c,ex in CAT:
    L=[i for i in items if i['ex']==ex];print(f'  {ex}：{len({i["pp"] for i in L})} 回 {len(L)} 題，答案 A–D＝',[collections.Counter(i['a'] for i in L)[a] for a in range(4)],'題型',dict(collections.Counter(i['sec'] for i in L)))
print('  全部答案 A–D＝',[dist[a] for a in range(4)])
if len(set(dist.values()))!=1:err.append('A–D 沒有完全均分')
if err:print('\n'.join(err));sys.exit(1)
(R/'exam/mock/data.json').write_text(json.dumps({'v':1,'papers':papers,'items':items,'pas':pas},ensure_ascii=False,separators=(',',':')),'utf8')
print('OK：已寫入 exam/mock/data.json')
