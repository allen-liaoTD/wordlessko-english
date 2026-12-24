# 新手引導・英文版定稿：撞到頭的梅拉

> **語言切換（已定案）**：預設中文 → 按一下切英文 → 再按一下切雙語 → 再按一下回到中文，並記住玩家的選擇。
> **主角名字（已定案）**：`{HERO}` 顯示玩家取的名字；沒取名，或是 `Player1234` 這種自動名字，就顯示「梅拉」。
> 共用規則：[onboarding-story.md](onboarding-story.md)｜日文版：[onboarding-jp-arthur.md](onboarding-jp-arthur.md)

- [1. 這一版在演什麼](#1-這一版在演什麼)
- [2. 完整劇本](#2-完整劇本)
- [3. 可以直接換上的資料](#3-可以直接換上的資料)

---

## 1. 這一版在演什麼

**主角就是玩家。** 出發當天，主角全速撞上一扇門，忘了自己的名字，也忘了所有單字。夥伴問「你叫什麼？」，玩家取名；單字忘光了，所以從第一題開始學，也很合理。

**笑點主線**：到底撞到了什麼？節點 5 破案，門上寫著「Pull」，主角卻用衝的。整段沒有一句「學英文很重要」，但玩家會自己發現：看得懂一個字，就不會撞門。

**伏筆**：波波說「記憶只剩一個字找不到」。那個字是 again，第一章第 43 關才會找回來。訂正答錯時，安娜說的「再一次」就是答案，玩家不會發現。

| 角色 | 在這一版的工作 |
|---|---|
| `{HERO}` `h0` | 熱血、樂觀、亂衝。撞到頭還是很有精神 |
| 亞瑟 `h1` | 擔心的保母，順便說下一步按哪裡 |
| 安娜 `h2` | 吐槽，也負責講重點 |
| 波波 `h7` | 掃描腦袋、報數據、最後破案 |

---

## 2. 完整劇本

### 節點 1　歡迎＆取名字　`ob-1`

**《撞上去的是門》**　背景 `c1`

- **演出**：先黑畫面，只聽到腳步聲越跑越快。「砰」之後才亮。頭上轉三顆星星，節點 1 結束才消失。這一段主角的名牌顯示「？？？」。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 |
|---|---|---|---|---|---|---|
| 1 | 旁白 | — | `shake` | `平` | 「砰！」有人全速撞上訓練場的大門。 | Bang! Someone ran full speed into the training ground door. |
| 2 | {HERO} `h0` | 左 | `lose/confused` | `顫抖` | 好多星星……咦？我是誰？ | So many stars... Huh? Who am I? |
| 3 | 亞瑟 `h1` | 右 | `idle/scared` | `急促` | 糟了，撞到頭了。這是幾根手指？ | Oh no, a head bump. How many fingers am I holding up? |
| 4 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 三根麵包！ | Three loaves of bread! |
| 5 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 沒事，只是名字不見了。欸，你叫什麼？ | You're fine. Just missing a name. So, what is it? |

**玩家操作**

1. 名字欄先空著，灰字寫「例如：小明」，最多 12 個字
2. 按鈕：「就叫這個！」、「先跳過」
3. 取好名字的瞬間，名牌從「？？？」變成玩家的名字
4. 獎勵：新手任務「替自己取一個名字」💎30。跳過先顯示「梅拉」，之後取名再領

**操作時的小氣泡**

| 代號 | 什麼時候 | 誰 | 表情 | 滴滴聲 | 中文 | 英文 |
|---|---|---|---|---|---|---|
| `name` | 按「就叫這個！」 | 亞瑟 `h1` | `happy` | `清脆` | {HERO}，好名字。我寫在盾牌背面了。 | {HERO}. A good name. I wrote it on the back of my shield. |
| `noname` | 名字欄是空的 | {HERO} `h0` | `confused` | `輕柔` | 腦袋空空的……幫我想一個嘛！ | My head's empty... Help me think of one! |
| `skip` | 按「先跳過」 | 安娜 `h2` | `normal` | `輕柔` | 背包上縫著「梅拉」。先這樣叫你。 | Your backpack says "Mera." We'll go with that for now. |

### 節點 2　第一場實戰　`ob-2`

**《連魔法也忘光了》**　背景 `c1`

- **演出**：主角擺出超帥姿勢，劍尖只冒出一小團煙。史萊姆在旁邊打呵欠。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 |
|---|---|---|---|---|---|---|
| 1 | 波波 `h7` | 右 | `idle/normal` | `低沉` | 掃描完成。記憶裡的單字：零個。 | Scan complete. Words left in memory: zero. |
| 2 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 沒關係！看我的必殺技！……嘿？ | No problem! Behold, my ultimate move! ...Hey? |
| 3 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 沒有單字，魔法只會噴口水。 | No words, no magic. Just spit. |
| 4 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | 那就從簡單的撿回來！先撿好吃的！ | Then I'll get the easy ones back first! The tasty ones! |
| 5 | 波波 `h7` | 右 | `idle/smug` | `低沉` | 搜尋好吃的：「Rice」「Meat」「More」。 | Searching for tasty words: "rice," "meat," "more." |

**玩家操作**

1. 史萊姆 50 血，答對一題打 10 血，前 3 題不限時間
2. 第 1 題：四個選項上方出現跳動的小箭頭，不寫說明文字
3. 第 2 題：單字旁邊的 🔊 發亮一次，提示可以重播
4. 畫面不要寫「連對會加傷害」，一般角色沒有這個效果

**操作時的小氣泡**

| 代號 | 什麼時候 | 誰 | 表情 | 滴滴聲 | 中文 | 英文 |
|---|---|---|---|---|---|---|
| `q1` | 第 1 題出現 | 安娜 `h2` | `normal` | `輕柔` | 看清楚單字，點對的意思。 | Look at the word. Tap the right meaning. |
| `hit1` | 第一次答對 | {HERO} `h0` | `surprised` | `急促` | 哇！真的射出去了！ | Whoa! It really worked! |
| `q2` | 第 2 題出現 | 波波 `h7` | `normal` | `低沉` | 沒聽清楚？點一下單字，再唸一次。 | Missed it? Tap the word to hear it again. |
| `combo` | 連對 3 題 | {HERO} `h0` | `happy` | `清脆` | 三連擊！我來配音：砰砰砰！ | Triple hit! I'll do the sound: bang, bang, bang! |
| `slow` | 8 秒沒作答 | 亞瑟 `h1` | `normal` | `輕柔` | 不急。史萊姆還在打呵欠。 | No rush. The slime is still yawning. |

### 節點 3　受傷危機　`ob-3`

**《四瓶藥水的真相》**　背景 `c1`

- **演出**：史萊姆壓扁主角，頭髮翹起來。音樂維持輕快，不要變緊張。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 |
|---|---|---|---|---|---|---|
| 1 | 旁白 | — | `shake` | `平` | 史萊姆跳起來，一屁股坐在{HERO}頭上。 | The slime jumped up and sat right on {HERO}'s head. |
| 2 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 怎麼又是頭！血變少了！ | Not my head again! I'm losing HP! |
| 3 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | 冷靜。按「回血」，喝一瓶藥水。 | Stay calm. Press "Heal" and drink a potion. |
| 4 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 我的背包裡有四瓶耶。為什麼這麼多？ | There are four in my backpack. Why so many? |
| 5 | 安娜 `h2` | 右 | `idle/smug` | `清脆` | 因為你每天都會撞到東西。 | Because you bump into something every single day. |

**玩家操作**

1. 第 3 題後，史萊姆固定反擊一次，扣到剩 60 血
2. 教學戰不會死
3. 「＋回血 +20（4）」按鈕發亮，按了才繼續
4. 打倒史萊姆＝完成 1 場對戰，新手任務 🎟️ ×2

**操作時的小氣泡**

| 代號 | 什麼時候 | 誰 | 表情 | 滴滴聲 | 中文 | 英文 |
|---|---|---|---|---|---|---|
| `heal` | 回血按鈕發亮 | 亞瑟 `h1` | `normal` | `輕柔` | {HERO}，就是現在，按下去。 | Now, {HERO}. Press it. |
| `healed` | 喝完藥水 | {HERO} `h0` | `happy` | `清脆` | 活過來了！有一點草莓味！ | I'm alive! And it tastes like strawberry! |
| `cool` | 按鈕冷卻中 | 波波 `h7` | `smug` | `低沉` | 冷卻三秒。喝太快會打嗝。 | Three seconds to cool down. Drink too fast and you'll burp. |
| `win` | 打倒史萊姆 | 安娜 `h2` | `smug` | `輕柔` | 有些夥伴，喝藥水還會放出技能。 | For some heroes, a potion also sets off a skill. |

### 節點 4　答錯不慌　`ob-4`

**《沙漠裡沒有蛋糕》**　背景 `c1`

- **演出**：「錯題本」用一本貼滿便利貼的舊祕笈登場。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 |
|---|---|---|---|---|---|---|
| 1 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 我想起來了！「Dessert」，沙漠！ | I remember! "Dessert"! That's the place with all the sand! |
| 2 | 波波 `h7` | 右 | `idle/normal` | `低沉` | 更正：是甜點。沙漠少一個 s。 | Correction: it's a sweet treat. The sandy one has one less S. |
| 3 | {HERO} `h0` | 左 | `lose/sad` | `顫抖` | 難怪上次去沙漠，沒有吃到蛋糕…… | No wonder there was no cake in the desert... |
| 4 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 記進錯題本。忘掉的字，都撿得回來。 | Put it in the mistake book. Any word you forget, you can get back. |
| 5 | 亞瑟 `h1` | 右 | `idle/happy` | `清脆` | 連續答對兩次就克服。第一次有鑽石。 | Get it right twice in a row to beat it. The first fix earns gems. |

**玩家操作**

1. 打開錯題本，裡面固定放一題 dessert
2. 答對一次＝新手任務「在錯題本訂正 1 題」💎50
3. 同一題連續答對 2 次才算克服，可以留著以後再打

**操作時的小氣泡**

| 代號 | 什麼時候 | 誰 | 表情 | 滴滴聲 | 中文 | 英文 |
|---|---|---|---|---|---|---|
| `book` | 錯題本打開 | {HERO} `h0` | `shy` | `輕柔` | 這本……封面好像是我睡皺的。 | This book... I think I slept on the cover. |
| `fixed` | 訂正一次就對 | 波波 `h7` | `surprised` | `清脆` | 一次就對。記憶只剩一個字找不到。 | Right on the first try. Only one word is still missing. |
| `fixed2` | 訂正答錯後才對 | 波波 `h7` | `normal` | `低沉` | 修復完成。記憶只剩一個字找不到。 | Fixed. Only one word is still missing. |
| `again` | 訂正又答錯 | 安娜 `h2` | `normal` | `輕柔` | 沒關係，再一次。 | It's okay. Try again. |
| `gem` | 領到鑽石 | 亞瑟 `h1` | `happy` | `清脆` | 答錯不丟臉，還能賺鑽石。 | Mistakes are nothing to be ashamed of. They even earn gems. |

### 節點 5　領獎＆出發　`ob-5`

**《破案》**　背景 `c1`

- **演出**：跟節點 1 同一扇門、同一個角度。主角又推又撞，安娜伸出一根手指輕輕一拉，門就開了。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 |
|---|---|---|---|---|---|---|
| 1 | {HERO} `h0` | 左 | `attack/happy` | `急促` | 出發！先衝再說！……門推不開？ | Let's go! Charge first, talk later! ...The door won't budge? |
| 2 | 波波 `h7` | 右 | `idle/smug` | `低沉` | 破案。你剛剛撞的，就是這扇門。 | Case closed. This is the door you ran into. |
| 3 | 波波 `h7` | 右 | `idle/tired` | `低沉` | 門上寫著「Pull」。請用拉的。 | It says "Pull." Please pull. |
| 4 | {HERO} `h0` | 左 | `lose/surprised` | `無聲` | ……所以，我是輸給一個字？ | ...So I lost to a single word? |
| 5 | 安娜 `h2` | 右 | `idle/happy` | `輕柔` | 現在你看得懂了。走吧，{HERO}。 | You can read it now. Let's go, {HERO}. |

**玩家操作**

1. 一個畫面收下獎勵：取名 💎30＋打倒史萊姆 🎟️ ×2＋訂正 💎50＋教學完成 💎20
2. 轉盤單抽 1 次（用 1 張），再領新手任務「體驗 1 次抽獎」🎟️ ×3
3. 按「出發」→ 淡出 → 序幕《詞窮之霧》→ 第 1 關

**操作時的小氣泡**

| 代號 | 什麼時候 | 誰 | 表情 | 滴滴聲 | 中文 | 英文 |
|---|---|---|---|---|---|---|
| `spin` | 轉盤轉動中 | {HERO} `h0` | `scared` | `顫抖` | 拜託拜託！不要是洗碗券！ | Please, please! Not the dishwashing ticket! |
| `prize` | 轉到獎品 | 安娜 `h2` | `happy` | `清脆` | 運氣不錯。分我一點。 | Lucky you. Share some with me. |
| `go` | 按「出發」 | 亞瑟 `h1` | `normal` | `輕柔` | {HERO}，記得，鞋帶。 | {HERO}. Remember, your shoelaces. |

---

## 3. 可以直接換上的資料

格式跟 `data/onboarding.json` 的 `en` 一樣，氣泡代號也相同，可以整段換掉。多了一個 `mood`（每句的滴滴聲語氣），氣泡則是第 5 格；現在的程式會忽略它，不會出錯。

```json
{
 "scenes": {
  "ob-1": {"ch": "新手訓練", "title": "撞上去的是門", "bg": "c1",
   "lines": [
    ["", "「砰！」有人全速撞上訓練場的大門。", "shake"],
    ["h0", "好多星星……咦？我是誰？", "lose/confused", "l"],
    ["h1", "糟了，撞到頭了。這是幾根手指？", "idle/scared", "r"],
    ["h0", "三根麵包！", "win/happy", "l"],
    ["h2", "沒事，只是名字不見了。欸，你叫什麼？", "idle/tired", "r"]
   ],
   "en": [
    "Bang! Someone ran full speed into the training ground door.",
    "So many stars... Huh? Who am I?",
    "Oh no, a head bump. How many fingers am I holding up?",
    "Three loaves of bread!",
    "You're fine. Just missing a name. So, what is it?"
   ],
   "mood": ["", "shaky", "fast", "bright", "low"]},
  "ob-2": {"ch": "新手訓練", "title": "連魔法也忘光了", "bg": "c1",
   "lines": [
    ["h7", "掃描完成。記憶裡的單字：零個。", "idle/normal", "r"],
    ["h0", "沒關係！看我的必殺技！……嘿？", "attack/angry", "l"],
    ["h2", "沒有單字，魔法只會噴口水。", "idle/tired", "r"],
    ["h0", "那就從簡單的撿回來！先撿好吃的！", "idle/shy", "l"],
    ["h7", "搜尋好吃的：「Rice」「Meat」「More」。", "idle/smug", "r"]
   ],
   "en": [
    "Scan complete. Words left in memory: zero.",
    "No problem! Behold, my ultimate move! ...Hey?",
    "No words, no magic. Just spit.",
    "Then I'll get the easy ones back first! The tasty ones!",
    "Searching for tasty words: \"rice,\" \"meat,\" \"more.\""
   ],
   "mood": ["low", "fast", "low", "soft", "low"]},
  "ob-3": {"ch": "新手訓練", "title": "四瓶藥水的真相", "bg": "c1",
   "lines": [
    ["", "史萊姆跳起來，一屁股坐在{HERO}頭上。", "shake"],
    ["h0", "怎麼又是頭！血變少了！", "hurt/scared", "l"],
    ["h1", "冷靜。按「回血」，喝一瓶藥水。", "idle/normal", "r"],
    ["h0", "我的背包裡有四瓶耶。為什麼這麼多？", "idle/confused", "l"],
    ["h2", "因為你每天都會撞到東西。", "idle/smug", "r"]
   ],
   "en": [
    "The slime jumped up and sat right on {HERO}'s head.",
    "Not my head again! I'm losing HP!",
    "Stay calm. Press \"Heal\" and drink a potion.",
    "There are four in my backpack. Why so many?",
    "Because you bump into something every single day."
   ],
   "mood": ["", "shaky", "soft", "soft", "bright"]},
  "ob-4": {"ch": "新手訓練", "title": "沙漠裡沒有蛋糕", "bg": "c1",
   "lines": [
    ["h0", "我想起來了！「Dessert」，沙漠！", "win/happy", "l"],
    ["h7", "更正：是甜點。沙漠少一個 s。", "idle/normal", "r"],
    ["h0", "難怪上次去沙漠，沒有吃到蛋糕……", "lose/sad", "l"],
    ["h2", "記進錯題本。忘掉的字，都撿得回來。", "idle/normal", "r"],
    ["h1", "連續答對兩次就克服。第一次有鑽石。", "idle/happy", "r"]
   ],
   "en": [
    "I remember! \"Dessert\"! That's the place with all the sand!",
    "Correction: it's a sweet treat. The sandy one has one less S.",
    "No wonder there was no cake in the desert...",
    "Put it in the mistake book. Any word you forget, you can get back.",
    "Get it right twice in a row to beat it. The first fix earns gems."
   ],
   "mood": ["bright", "low", "shaky", "soft", "bright"]},
  "ob-5": {"ch": "新手訓練", "title": "破案", "bg": "c1",
   "lines": [
    ["h0", "出發！先衝再說！……門推不開？", "attack/happy", "l"],
    ["h7", "破案。你剛剛撞的，就是這扇門。", "idle/smug", "r"],
    ["h7", "門上寫著「Pull」。請用拉的。", "idle/tired", "r"],
    ["h0", "……所以，我是輸給一個字？", "lose/surprised", "l"],
    ["h2", "現在你看得懂了。走吧，{HERO}。", "idle/happy", "r"]
   ],
   "en": [
    "Let's go! Charge first, talk later! ...The door won't budge?",
    "Case closed. This is the door you ran into.",
    "It says \"Pull.\" Please pull.",
    "...So I lost to a single word?",
    "You can read it now. Let's go, {HERO}."
   ],
   "mood": ["fast", "low", "low", "mute", "soft"]}
 },
 "bubbles": {
  "name": ["h1", "happy", "{HERO}，好名字。我寫在盾牌背面了。", "{HERO}. A good name. I wrote it on the back of my shield.", "bright"],
  "noname": ["h0", "confused", "腦袋空空的……幫我想一個嘛！", "My head's empty... Help me think of one!", "soft"],
  "skip": ["h2", "normal", "背包上縫著「梅拉」。先這樣叫你。", "Your backpack says \"Mera.\" We'll go with that for now.", "soft"],
  "q1": ["h2", "normal", "看清楚單字，點對的意思。", "Look at the word. Tap the right meaning.", "soft"],
  "hit1": ["h0", "surprised", "哇！真的射出去了！", "Whoa! It really worked!", "fast"],
  "q2": ["h7", "normal", "沒聽清楚？點一下單字，再唸一次。", "Missed it? Tap the word to hear it again.", "low"],
  "combo": ["h0", "happy", "三連擊！我來配音：砰砰砰！", "Triple hit! I'll do the sound: bang, bang, bang!", "bright"],
  "slow": ["h1", "normal", "不急。史萊姆還在打呵欠。", "No rush. The slime is still yawning.", "soft"],
  "heal": ["h1", "normal", "{HERO}，就是現在，按下去。", "Now, {HERO}. Press it.", "soft"],
  "healed": ["h0", "happy", "活過來了！有一點草莓味！", "I'm alive! And it tastes like strawberry!", "bright"],
  "cool": ["h7", "smug", "冷卻三秒。喝太快會打嗝。", "Three seconds to cool down. Drink too fast and you'll burp.", "low"],
  "win": ["h2", "smug", "有些夥伴，喝藥水還會放出技能。", "For some heroes, a potion also sets off a skill.", "soft"],
  "book": ["h0", "shy", "這本……封面好像是我睡皺的。", "This book... I think I slept on the cover.", "soft"],
  "fixed": ["h7", "surprised", "一次就對。記憶只剩一個字找不到。", "Right on the first try. Only one word is still missing.", "bright"],
  "fixed2": ["h7", "normal", "修復完成。記憶只剩一個字找不到。", "Fixed. Only one word is still missing.", "low"],
  "again": ["h2", "normal", "沒關係，再一次。", "It's okay. Try again.", "soft"],
  "gem": ["h1", "happy", "答錯不丟臉，還能賺鑽石。", "Mistakes are nothing to be ashamed of. They even earn gems.", "bright"],
  "spin": ["h0", "scared", "拜託拜託！不要是洗碗券！", "Please, please! Not the dishwashing ticket!", "shaky"],
  "prize": ["h2", "happy", "運氣不錯。分我一點。", "Lucky you. Share some with me.", "bright"],
  "go": ["h1", "normal", "{HERO}，記得，鞋帶。", "{HERO}. Remember, your shoelaces.", "soft"]
 },
 "quiz": [["rice", "米飯", ["石頭", "米飯", "雨傘", "眼鏡"]], ["meat", "肉", ["肉", "月亮", "信", "鞋子"]], ["more", "更多", ["昨天", "左邊", "更多", "便宜"]], ["water", "水", ["窗戶", "火", "水", "朋友"]], ["help", "幫助", ["幫助", "睡覺", "唱歌", "等待"]]],
 "fix": ["dessert", "甜點", ["沙漠", "甜點", "蛋糕店", "天氣"]]
}
```
