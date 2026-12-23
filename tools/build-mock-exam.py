#!/usr/bin/env python3
"""exam/mock/src/*.txt → exam/mock/*.json（英文模擬試題庫：統測、學測、多益、雅思）。用法：python3 tools/build-mock-exam.py
格式和 exam/data.json 相同（v/papers/items/pas），每題多 zh（翻譯）、why（詳解），文章多 zh（全文翻譯）。
原始檔一行一筆，用 | 分隔；正確答案永遠寫第一個，選項順序由這支程式固定打散；文字裡的 \\n 代表換行。
  #回數
  V|題目|正確|錯1|錯2|錯3|翻譯|詳解     字彙（G = 文法，D = 對話，格式相同）
  C|文章（空格寫 {1} {2}…）|文章翻譯      綜合測驗／克漏字，後面接 c|正確|錯1|錯2|錯3|翻譯|詳解
  T|文章（空格寫 {1} {2}…）|文章翻譯      篇章結構，後面接 t|該格正確句子|翻譯|詳解（各格句子就是共用選項）
  P|文章|文章翻譯                        閱讀測驗，後面接 R|題目|正確|錯1|錯2|錯3|翻譯|詳解"""
import json,pathlib,random,re,sys,collections
R=pathlib.Path(__file__).resolve().parent.parent/'exam/mock'
EX={'tongce':('mtc','統測'),'xuece':('mgs','學測'),'toeic':('mto','多益'),'ielts':('mie','雅思')}
SEC={'V':'vocab','G':'vocab','D':'dialog','R':'reading'}
def balanced(n,seed):
    """正解位置平均分到 A～D，避免固定猜同一個選項也能拿高分"""
    r=random.Random(seed);off=int(seed[-2:]) if n%4 else 0  # 題數不是 4 的倍數（如雅思每回 15 題）時，少的那個選項依回數輪替
    L=[(i+off)%4 for i in range(n)];r.shuffle(L);return L
for key,(pre,ex) in EX.items():
    papers,items,pas=[],[],[];pid=None;k=0;y=0;grp=[]
    lines=[l for l in (R/f'src/{key}.txt').read_text('utf8').splitlines() if l.strip()]
    def flush():
        """處理篇章結構：同一篇的句子互為選項"""
        global grp
        if not grp:return
        o=[g['_s'] for g in grp];random.Random(grp[0]['id']).shuffle(o)
        for g in grp:g['o']=list(o);g['a']=o.index(g.pop('_s'))
        grp=[]
    npos=collections.Counter();c=None
    for l in lines:
        if l[0]=='#':c=l
        elif l[0] in 'VGDRc':npos[c]+=1
    for l in lines:
        if l[0]=='#':
            flush();y+=1;assert l==f'#{y}',l;pp=f'{pre}-{y:02d}';papers.append({'id':pp,'ex':ex,'y':y,'n':0});k=0;npas=0;pid=None;pos=balanced(npos[l],pp);continue
        f=[t.replace('\\n','\n').strip() for t in l.split('|')];t=f[0]
        assert all(f),l
        if t in 'CTP':
            flush();assert len(f)==3,l;npas+=1;pid=f'{pp}-p{npas}'
            txt=re.sub(r'\{(\d+)\}',lambda m:f'【{k+int(m[1])}】',f[1])
            pas.append({'id':pid,'sec':{'C':'cloze','T':'struct','P':'reading'}[t],'text':txt,'zh':f[2]});continue
        k+=1;it={'id':f'{pp}-{k:02d}','ex':ex,'y':y,'sec':'','n':k,'q':'','o':[],'a':0,'pp':pp}
        if t=='t':
            assert len(f)==4,l;it.update(sec='struct',q=f'第 {k} 題空格',zh=f[2],why=f[3],p=pid,_s=f[1]);grp.append(it)
        else:
            if t=='c':f.insert(1,f'第 {k} 題空格')
            assert len(f)==8,(len(f),l)
            w=f[3:6];random.Random(it['id']).shuffle(w);a=pos.pop();w.insert(a,f[2])
            it.update(sec='cloze' if t=='c' else SEC[t],q=f[1],o=w,a=a,zh=f[6],why=f[7])
            if t in 'cR':it['p']=pid
            if t in 'VG' and ex in ('多益','雅思'):it['sub']={'V':'字彙','G':'文法'}[t]
        items.append(it);papers[-1]['n']=k
    flush()
    (R/f'{key}.json').write_text(json.dumps({'v':1,'mock':1,'papers':papers,'items':items,'pas':pas},ensure_ascii=False,separators=(',',':'))+'\n','utf8')
    print(ex,len(papers),'回',len(items),'題',len(pas),'篇')
