#!/usr/bin/env python3
"""從 docs/story-and-dialogues.md 產生 data/story.json（區域序幕、E01～E44 彩蛋、單字梗小卡）。
改劇情請改 md，再執行：python3 tools/build-story.py"""
import json, re, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
T = open(os.path.join(R, 'docs/story-and-dialogues.md'), encoding='utf-8').read()
ID = dict(zip('梅拉 亞瑟 安娜 依娜 喵丸 愛子 芙蕾 波波 亞歷山大 瑪莉亞 克洛 福德 洛倫'.split(), ['h%d' % i for i in range(13)]))
ID.update({'詞窮之霧': 'fog', '任何角色': '*', '出戰角色': '*'})
line = re.compile(r'\*\*(?:黑化)?([^*]+)\*\*：「(.*?)」(?=<br>|\s*$|\s*\|)')
s4 = T[T.index('## 4. 區域序幕'):T.index('## 5. 關卡彩蛋對話')]; s5 = T[T.index('## 5. 關卡彩蛋對話'):T.index('## 6. 接進遊戲')]
zones = []
for b in re.split(r'\n### ', s4)[1:]:
    head, body = b.split('\n', 1); ch, rest = head.split('　', 1); name, title = rest.split('：', 1)
    zones.append({'ch': ch, 'name': name.strip(), 'title': title.strip(), 'intro': ' '.join(x[1:].strip() for x in body.split('\n') if x.startswith('>')),
                  'lines': [[ID[m[1]], m[2]] for m in re.finditer(r'^- \*\*([^*]+)\*\*：「(.*)」\s*$', body, re.M)]})
cards = {m[1]: m[3].strip() for m in re.finditer(r'^\| (E\d\d) \| ([^|]+) \| ([^|]*[a-z][^|]*) \|$', s5, re.M)}
eggs = []
for row in re.findall(r'^\| (E\d\d) \| ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$', s5, re.M):
    n, h, b, o, w = [x.strip() for x in row]; O = [[ID[a], t] for a, t in line.findall(o)]; W = line.findall(w)
    assert len(O) == 2 and len(W) == 1, row
    e = {'id': n, 'h': ID[h], 'b': ID[b], 'open': [O[0][1], O[1][1]], 'win': W[0][1]}
    assert O[0][0] == e['b'] and O[1][0] == e['h'] and ID[W[0][0]] == e['b'], row
    if n in cards: e['card'] = cards[n]
    eggs.append(e)
assert len(zones) == 5 and [e['id'] for e in eggs] == ['E%02d' % i for i in range(1, 45)] and len(cards) == 5, (len(zones), len(eggs), cards)
long = [(e['id'], t) for e in eggs for t in e['open'] + [e['win']] if len(t) > 20]; assert not long, long
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(', ', ': '))
with open(os.path.join(R, 'data/story.json'), 'w', encoding='utf-8') as f:
    f.write('{\n "v": 1,\n "note": "由 tools/build-story.py 從 docs/story-and-dialogues.md 產生，請改 md 再重跑",\n "zones": [\n  ' + ',\n  '.join(map(J, zones)) + '\n ],\n "eggs": [\n  ' + ',\n  '.join(map(J, eggs)) + '\n ]\n}\n')
print('序幕', [len(z['lines']) for z in zones], '彩蛋', len(eggs), '小卡', cards)
