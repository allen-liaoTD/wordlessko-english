# 英文版・第一章第一幕完整分鏡劇本：王城遠征隊

> 範圍：序幕＋第 1～15 關＋章末彩蛋。這份是劇本，還沒接進遊戲。
> 日文版平行劇本：[jp-chapter1-script.md](jp-chapter1-script.md)｜短台詞配音表：[voice-lines-master.md](voice-lines-master.md)
>
> **2026-12-24 更新**：每一章固定在第 50 關完結，所以這份是第一章的**第一幕**，後面的關卡大綱在 [chapter-50-structure.md](chapter-50-structure.md)。

- [1. 怎麼讀這份劇本](#1-怎麼讀這份劇本)
- [2. 第一章在演什麼](#2-第一章在演什麼)
- [3. 雙服對照時間軸](#3-雙服對照時間軸)
- [4. 完整劇本](#4-完整劇本)
- [5. 接進遊戲時要注意](#5-接進遊戲時要注意)

---

## 1. 怎麼讀這份劇本

- **劇情代號**：`c1-6a`＝第 6 關開場，`c1-6b`＝第 6 關戰後。跟現有 `data/vn-scenes.json` 的編號方式相同。
- **角色代號**：`h1`＝正常、`h1!`＝黑化（紅眼，名牌自動加「墮落・」）、`h1?`＝剪影（名牌顯示「？？？」）。「旁白」不站人。
- **站位**：畫面只有左、右兩格。後來的人站到同一邊，就會換掉原本那個人。
- **動作**：`idle` 待機、`attack` 攻擊、`hurt` 受傷、`win` 開心、`lose` 難過；旁白的 `shake`＝畫面震動。
- **台詞**：每句最多 25 個字（含標點）。開頭的 ♪ 代表用唱的。
- **英文配音**：整格貼進 ElevenLabs，方括號是情緒標籤，不會被唸出來。建議檔名＝劇情代號＋編號，例如 `c1-6a-03.mp3`。

## 2. 第一章在演什麼

一句話：**梅拉以為自己在救亞瑟，其實從頭到尾，被霧纏上的是走在身邊的安娜。**

| 段落 | 關卡 | 玩家心裡的問題 | 揭曉 |
|---|---|---|---|
| 淪陷 | 序幕 | 亞瑟為什麼變成敵人？洛倫是壞人嗎？ | 第 4～5 關 |
| 追亞瑟 | 1～4 | 紙條的後半句是什麼？「第一個忘記名字的人」是誰？ | 第 5 關反轉：是安娜 |
| 第一次打醒 | **5 Boss** | 亞瑟醒了，但弓對準了梅拉 | 立刻接第 6 關 |
| 追安娜 | 6～9 | 第十個字是誰唱的？消失的箭飛去哪？ | 日文版第 5、7 關 |
| 第二次打醒 | **10 Boss** | 沒有櫻花樹，花瓣從哪來？ | 日文版第 10 關 |
| 海邊來的線索 | 11～14 | 幫我們唱歌的人，為什麼停了？ | 第 15 關的貝殼 |
| 影子回家 | **15 Boss** | 亞瑟已經醒了，這個亞瑟又是誰？ | 是霧影，它在走路回家 |

### 新設定：霧影

霧會偷走一個人的記憶，捏成影子。影子不是本人，也不是壞人，只是**迷路的記憶**。把影子身上的霧打散，它就會自己走回主人那裡。

這個設定解釋了三件遊戲裡已經有的事：第 5 關打過的亞瑟，為什麼第 15 關又出現；日文版的 Boss，為什麼也是亞瑟和安娜；同一個 Boss，為什麼可以重複挑戰。

## 3. 雙服對照時間軸

**這張表會爆雷，不要給玩家看。**

| 時間 | 英文版（王城、新手村） | 日文版（港灣城、櫻花山） | 對照起來的驚喜 |
|---|---|---|---|
| 第 0 夜 | 序幕：霧裡有個拿細劍的人說「來得太晚了」 | 序幕：一道劍光替逃難的小船開路 | 英文版像反派的洛倫，其實救了整座城的人 |
| 第 1 天正午 | 第 3 關：克洛說「一秒不差。梅拉，時間不多了。」 | 第 3 關：克洛對愛子說出同一句話，然後發現走錯邊 | 同一秒，同一句台詞 |
| 第 1 天傍晚 | 第 5 關：梅拉大喊，唸亮盾牌上的字 | 第 5 關：盾牌的字自己亮了九個，瑪莉亞唱出第十個 | 亞瑟是兩邊一起叫醒的 |
| 第 1 夜半夜 | 第 7 關：安娜的箭飛進霧裡，沒有落地聲 | 第 7 關：一支箭從霧裡飛來，上面寫著「梅拉」 | 箭飛到另一個版本去了 |
| 第 1 夜半夜 | 第 7 關：波波的廣播只有前半句 | 第 7 關：波波的廣播只有後半句 | 兩服玩家要湊起來才完整 |
| 第 2 天黎明 | 第 10 關：不知哪來的花瓣遮住安娜三秒 | 第 10 關：愛子用掉整座山的春天，換到三秒 | 三秒是有代價的 |
| 第 2 天中午 | 第 12 關：螃蟹帶著梳子來求救 | 第 9 關：瑪莉亞派螃蟹出發 | 日文版第 2 關偷梳子的就是牠 |
| 第 2 天下午 | 第 13 關：福德說燈塔不閃了 | 終章：芙蕾把自己和光一起凍住 | 接上英文版第二章的 Boss |
| 第 2 天下午 | 第 14 關：歌詞只剩「忘記也沒關係，」 | 序幕：瑪莉亞唱過完整的一句 | **英文版找不到的下一句，日文版玩家一開始就聽過** |
| 第 2 天傍晚 | 第 15 關：影子帶著貝殼走回來 | 第 5 關：瑪莉亞把貝殼送給影子 | 影子走了一天一夜 |

歌詞的完整版是「**忘記也沒關係，再記一次就好**」，也就是大結局萬詞殿牆上那行字。英文版第一章**絕對不要**讓後半句出現。

---

## 4. 完整劇本

### 序幕

#### 序幕　詞窮之霧　`op`

- **場景背景**：`castle` 王城夜晚｜**時間**：第 0 夜・深夜
- **站位**：左＝梅拉、洛倫（剪影）、安娜｜右＝亞歷山大、安娜、亞瑟、墮落・亞瑟
- **演出**：燈火一盞盞熄滅；霧從畫面下方漫上來。最後一句停 1 秒再淡出。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 深夜。王城的招牌、路標、書頁—— | Deep in the night. The signs, the streets, the pages of every book... |
| 02 | 旁白 | — | — | 所有的字，一個接一個消失了。 | One by one, every word disappeared. |
| 03 | 亞歷山大 `h8` | 右 | `idle` | 全員到齊。詞窮之霧，今晚越過城牆了。 | [serious] Everyone's here. The Wordless Fog crossed the walls tonight. |
| 04 | 亞歷山大 `h8` | 右 | `idle` | 碰到霧的人會先忘詞，再忘名，最後……忘了自己是誰。 | [grave] First you lose your words. Then names. Then yourself. |
| 05 | 梅拉 `h0` | 左 | `attack` | 那就用單字把霧劈開！看我的—— | [excited] Then we'll cut it open with words! Watch this-- |
| 06 | 梅拉 `h0` | 左 | `hurt` | ……咦？那個字……怎麼念來著？ | [confused] ...Huh? That word... how do you say it again? |
| 07 | 旁白 | — | — | 梅拉張著嘴，發不出聲音。 | Mera's mouth opened. No sound came out. |
| 08 | 旁白 | — | `shake` | 大門一震，灰霧湧了進來。 | The gates shook, and gray fog came pouring in. |
| 09 | 安娜 `h2` | 右 | `attack` | 梅拉，別停！我的箭射到哪裡，你就往哪裡跑！ | [shouting] Mera, don't stop! Wherever my arrows go, you run! |
| 10 | 亞瑟 `h1` | 右 | `hurt` | 站到我後面。……還有，鞋帶。 | [calm] Get behind me. ...And tie your shoes. |
| 11 | 梅拉 `h0` | 左 | `lose` | 亞瑟！你也快走啊！ | [desperate] Arthur! You have to run too! |
| 12 | 亞瑟 `h1` | 右 | `idle` | 盾牌總要有人拿。先走，新手村見。 | [gently] Someone has to hold the shield. Go. I'll see you in the village. |
| 13 | 旁白 | — | — | 城門關上的前一刻，霧裡多了一個拿細劍的人影。 | Just before the gates closed, a figure with a slender sword stood in the fog. |
| 14 | 洛倫（剪影） `h12?` | 左 | `idle` | ……來得太晚了。 | [whispers] ...Too late. |
| 15 | 安娜 `h2` | 左 | `lose` | 那把劍……是洛倫？失蹤三年的洛倫？ | [shocked] That sword... Loren? Loren, who vanished three years ago? |
| 16 | 墮落・亞瑟 `h1!` | 右 | `idle` | ……此路不通。 | [cold] ...None shall pass. |
| 17 | 梅拉 `h0` | 左 | `lose` | 亞瑟……你的眼睛，為什麼是紅色的？ | [scared] Arthur... why are your eyes red? |
| 18 | 旁白 | — | — | 失蹤的洛倫，與黑化的亞瑟——究竟藏著什麼秘密？ | The missing Loren. The fallen Arthur. What are they hiding? |

### 第 1 關（小怪：史萊姆）

#### 開場　招牌上沒有字　`c1-1a`

- **場景背景**：`c1` 新手村｜**時間**：第 1 天・清晨
- **站位**：左＝梅拉｜右＝安娜
- **演出**：麵包店招牌空白，梅拉對著麵包比手畫腳。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 梅拉 `h0` | 左 | `win` | 早安！我要一個……呃，那個圓圓的！ | [cheerful] Morning! I'll have one... uh... round thing! |
| 02 | 安娜 `h2` | 右 | `idle` | 那叫麵包。整個村子的字，昨晚都不見了。 | [deadpan] That's called bread. The whole village lost its words last night. |
| 03 | 梅拉 `h0` | 左 | `idle` | 太好了，不是我的問題！……等等，更糟吧？ | [relieved] Phew, it's not just me! ...Wait. Isn't that worse? |
| 04 | 安娜 `h2` | 右 | `idle` | 前面有東西在吃招牌。念對單字，字就會發光。 | [calm] Something's eating the signs. Say a word right, and it lights up. |
| 05 | 梅拉 `h0` | 左 | `attack` | 懂了！先衝再說！ | [excited] Got it! Charge first, talk later! |

#### 戰後　盾牌的刮痕　`c1-1b`

- **場景背景**：`c1` 新手村｜**時間**：第 1 天・清晨
- **站位**：左＝梅拉｜右＝安娜
- **演出**：招牌亮起，鏡頭推近背面三道刮痕。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 梅拉 `h0` | 左 | `win` | 亮了！「麵包」回來了！老闆，來十個！ | [excited] It's glowing! "Bread" is back! Ten, please! |
| 02 | 安娜 `h2` | 右 | `idle` | 等等。招牌背面有刮痕……是盾牌刮的。 | [suspicious] Wait. Scratches on the back... from a shield. |
| 03 | 梅拉 `h0` | 左 | `idle` | 亞瑟來過？那怎麼不等我們？ | [confused] Arthur was here? Then why didn't Arthur wait for us? |
| 04 | 安娜 `h2` | 右 | `idle` | 不只沒等。腳印是往森林最深處走的。 | [serious] Worse. The footprints lead into the deepest part of the forest. |

### 第 2 關（小怪：蝙蝠）

#### 開場　停下來的腳印　`c1-2a`

- **場景背景**：`c1` 新手村｜**時間**：第 1 天・上午
- **站位**：左＝梅拉｜右＝安娜
- **演出**：鏡頭跟著地上的腳印平移，每次停頓都轉向鏡頭。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle` | 你看地上。亞瑟的腳印，停下來十次。 | [calm] Look at the ground. Arthur stopped ten times. |
| 02 | 梅拉 `h0` | 左 | `idle` | 十次？是鞋帶掉了嗎？ | [confused] Ten times? Loose shoelaces? |
| 03 | 安娜 `h2` | 右 | `idle` | 每一次，都朝著我們的方向。像是想回頭，又不敢。 | [softly] Facing us, every time. Like Arthur wanted to turn back, but didn't dare. |
| 04 | 梅拉 `h0` | 左 | `attack` | ……前面的，別擋路！我趕時間！ | [determined] ...Hey, you! Out of the way! I'm in a hurry! |

#### 戰後　半張紙條　`c1-2b`

- **場景背景**：`c1` 新手村｜**時間**：第 1 天・上午
- **站位**：左＝梅拉｜右＝安娜
- **演出**：紙條飄落，後半張被霧吃出缺口。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 怪物散開，掉下一張紙條。字跡很工整，卻只剩半句。 | The monster scattered. A note fell. Neat handwriting, but only half a sentence. |
| 02 | 梅拉 `h0` | 左 | `lose` | 「別讓梅拉過來，因為——」後面被霧吃掉了。 | [sad] "Don't let Mera come, because--" The fog ate the rest. |
| 03 | 安娜 `h2` | 右 | `idle` | 是亞瑟的字。 | [quiet] That's Arthur's handwriting. |
| 04 | 梅拉 `h0` | 左 | `idle` | 因為什麼？我……做錯了什麼嗎？ | [hurt] Because of what? Did I... do something wrong? |
| 05 | 安娜 `h2` | 右 | `idle` | 別亂想。你哭起來很大聲，會嚇到我的箭。 | [deadpan] Don't overthink it. You cry so loud, you'll scare my arrows. |

### 第 3 關（小怪：小幽靈）

#### 開場　安娜迷路了　`c1-3a`

- **場景背景**：`c1` 新手村｜**時間**：第 1 天・中午
- **站位**：左＝梅拉｜右＝安娜
- **演出**：環境音全部抽掉。安娜伸手指路，手指停在半空。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 森林裡很安靜。連鳥，都忘了怎麼叫。 | The forest was silent. Even the birds had forgotten how to sing. |
| 02 | 安娜 `h2` | 右 | `idle` | 往左。……不對，往右。 | [hesitant] Left. ...No. Right. |
| 03 | 梅拉 `h0` | 左 | `win` | 安娜也會迷路？今天要下雨了吧！ | [teasing] You're lost, Anna? It's going to rain today! |
| 04 | 安娜 `h2` | 右 | `idle` | 霧太濃而已。走了，那個……誰。 | [flat] It's just the fog. Come on... um... you. |
| 05 | 梅拉 `h0` | 左 | `hurt` | 「那個誰」？我是梅拉啊！ | [offended] "Um, you"? It's Mera! |

#### 戰後　來自明天的警告　`c1-3b`

- **場景背景**：`c1` 新手村｜**時間**：第 1 天・正午
- **站位**：左＝梅拉｜右＝克洛
- **演出**：秒針聲漸大；克洛消失時全畫面停格 0.5 秒。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 克洛 `h10` | 右 | `idle` | 一秒不差。梅拉，時間不多了。 | [calm] Not a second off. Mera, there isn't much time. |
| 02 | 梅拉 `h0` | 左 | `hurt` | 克洛？你怎麼會在這裡？ | [surprised] Chronos? What are you doing here? |
| 03 | 克洛 `h10` | 右 | `idle` | 我看過今天的結局。第五個路口，有人擋著。 | [mysterious] I've seen how today ends. Someone is waiting at the fifth crossroads. |
| 04 | 克洛 `h10` | 右 | `idle` | 記住——那面盾，不是對著你們的。 | [serious] Remember. That shield is not raised against you. |
| 05 | 旁白 | — | — | 懷錶一響，克洛不見了。 | The pocket watch chimed, and Chronos was gone. |
| 06 | 旁白 | — | — | 安娜看著自己的箭，很久沒有說話。 | Anna looked down at the arrows and said nothing for a long time. |

### 第 4 關（小怪：毒菇）

#### 開場　沒有風的森林　`c1-4a`

- **場景背景**：`c1` 新手村｜**時間**：第 1 天・下午
- **站位**：左＝梅拉｜右＝安娜
- **演出**：樹葉全部靜止，只有箭歪著飛出去。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 梅拉 `h0` | 左 | `idle` | 「不是對著我們」是什麼意思？安娜，你覺得呢？ | [curious] "Not against us"? What does that mean? Anna, what do you think? |
| 02 | 安娜 `h2` | 右 | `lose` | …… | [sighs] |
| 03 | 梅拉 `h0` | 左 | `idle` | 安娜？ | [worried] Anna? |
| 04 | 安娜 `h2` | 右 | `attack` | 喔。有敵人，我來。……射偏了，風太大。 | [distracted] Oh. Enemy. I'll do it. ...Missed. Too windy. |
| 05 | 梅拉 `h0` | 左 | `lose` | 可是……今天，沒有風啊。 | [uneasy] But... there's no wind today. |

#### 戰後　第一個忘記名字的人　`c1-4b`

- **場景背景**：`c1` 新手村｜**時間**：第 1 天・下午
- **站位**：左＝梅拉｜右＝洛倫
- **演出**：洛倫背光登場；離開後鏡頭停在玫瑰花瓣。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 洛倫 `h12` | 右 | `idle` | 站住。再往前，你們會少一個人。 | [cold] Stop. Take one more step, and you'll lose someone. |
| 02 | 梅拉 `h0` | 左 | `attack` | 洛倫！你把亞瑟怎麼了！ | [angry] Loren! What did you do to Arthur? |
| 03 | 洛倫 `h12` | 右 | `idle` | 亞瑟是自己走進霧裡的，為了替你爭取時間。 | [calm] Arthur walked into the fog alone. To buy you time. |
| 04 | 洛倫 `h12` | 右 | `idle` | 而且，第一個忘記名字的……從來就不是亞瑟。 | [quiet] And the first one to forget a name... was never Arthur. |
| 05 | 梅拉 `h0` | 左 | `hurt` | 那是誰？喂！別走啊！ | [shouting] Then who? Hey! Don't just leave! |
| 06 | 旁白 | — | — | 一片玫瑰花瓣落在地上。洛倫已經不見了。 | A single rose petal lay on the ground. Loren was gone. |

### 第 5 關（Boss：墮落・亞瑟）

#### 開場　此路不通　`c1-5a`

- **場景背景**：`c1` 新手村｜**時間**：第 1 天・傍晚
- **站位**：左＝梅拉｜右＝墮落・亞瑟
- **演出**：盾牌先入鏡，再拉遠看到亞瑟。盾背十個粉筆字特寫。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 第五個路口。一面盾牌，立在霧的正中央。 | The fifth crossroads. A shield stood in the heart of the fog. |
| 02 | 墮落・亞瑟 `h1!` | 右 | `idle` | 此路……不通。 | [cold] None... shall pass. |
| 03 | 梅拉 `h0` | 左 | `win` | 亞瑟！是我！你的便當還在我背包裡！ | [hopeful] Arthur! It's me! Your lunch is still in my bag! |
| 04 | 墮落・亞瑟 `h1!` | 右 | `attack` | 不能……過來。再近一步，就來不及了…… | [strained] Don't... come closer. One more step, and it's too late... |
| 05 | 梅拉 `h0` | 左 | `lose` | 盾牌背面的字……是我最常忘記的那十個。 | [tearful] The words on your shield... they're the ten I always forget. |
| 06 | 梅拉 `h0` | 左 | `attack` | 好！我一個一個念給你聽，念到你醒！ | [determined] Fine! I'll read them to you, one by one, until you wake up! |

#### 戰後　盾牌擋住的東西　`c1-5b`

- **場景背景**：`c1` 新手村｜**時間**：第 1 天・傍晚
- **站位**：左＝梅拉｜右＝亞瑟、墮落・安娜
- **演出**：亞瑟眼睛由紅轉藍；鏡頭慢慢轉到梅拉身後。全章最大反轉，最後一句前靜音 1 秒。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `lose` | 好吵……這個音量，只會是梅拉。 | [weakly] So loud... That could only be Mera. |
| 02 | 梅拉 `h0` | 左 | `win` | 亞瑟！你醒了！ | [overjoyed] Arthur! You're awake! |
| 03 | 亞瑟 `h1` | 右 | `hurt` | 聽好。我擋的不是你，是跟在你後面的霧。 | [urgent] Listen. I wasn't blocking you. I was blocking the fog behind you. |
| 04 | 梅拉 `h0` | 左 | `idle` | 我後面？我後面只有安娜—— | [confused] Behind me? There's only Anna behind-- |
| 05 | 墮落・安娜 `h2!` | 右 | `idle` | 安娜……是誰？ | [cold] Anna... Who is that? |
| 06 | 旁白 | — | `shake` | 弓弦拉滿，對準了梅拉。安娜的眼睛，慢慢變成紅色。 | The bow was drawn, aimed at Mera. Slowly, Anna's eyes turned red. |

### 第 6 關（小怪：獨眼怪）

#### 開場　第十個字　`c1-6a`

- **場景背景**：`c1` 新手村｜**時間**：第 1 夜・入夜
- **站位**：左＝梅拉｜右＝亞瑟
- **演出**：夜色濾鏡。亞瑟翻過盾牌，九個字有打勾，第十個字自己亮著。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 安娜轉身跑進霧裡。地上只留下一支箭。 | Anna turned and ran into the fog. Only one arrow was left behind. |
| 02 | 梅拉 `h0` | 左 | `hurt` | 安娜！等等我！你跑太快了！ | [shouting] Anna! Wait for me! You're too fast! |
| 03 | 亞瑟 `h1` | 右 | `lose` | 梅拉，先停。有件事不對勁。 | [weakly] Mera, wait. Something isn't right. |
| 04 | 亞瑟 `h1` | 右 | `idle` | 盾上的十個字，你只念了九個。 | [serious] There are ten words on my shield. You only read nine. |
| 05 | 梅拉 `h0` | 左 | `idle` | 咦？可是你醒了啊。 | [confused] Huh? But you woke up. |
| 06 | 亞瑟 `h1` | 右 | `idle` | 第十個字，是有人「唱」出來的。 | [puzzled] The tenth word... somebody sang it. |
| 07 | 梅拉 `h0` | 左 | `win` | 那絕對不是我。我唱歌會嚇跑雞。 | [laughing] Definitely not me. My singing scares chickens. |
| 08 | 旁白 | — | `shake` | 草叢裡，一隻大眼睛睜開了。 | In the bushes, one giant eye opened. |
| 09 | 梅拉 `h0` | 左 | `attack` | 先別管歌了！讓路！ | [determined] Forget the song! Move it! |

#### 戰後　紙條的後半句　`c1-6b`

- **場景背景**：`c1` 新手村｜**時間**：第 1 夜・入夜
- **站位**：左＝梅拉｜右＝亞瑟
- **演出**：回憶用褪色濾鏡：王城那晚，霧纏上安娜拉弓的手。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle` | 王城那晚，霧先碰到的是安娜的手。 | [quiet] That night at the castle, the fog touched Anna's hand first. |
| 02 | 梅拉 `h0` | 左 | `lose` | 是安娜叫我別停的時候……？ | [shaken] When Anna told me not to stop...? |
| 03 | 亞瑟 `h1` | 右 | `idle` | 對。安娜替你擋下第一片霧，卻沒有說。 | [gently] Yes. Anna took the first of the fog for you, and never said a word. |
| 04 | 亞瑟 `h1` | 右 | `idle` | 紙條的後半句是：「因為安娜病了」。 | [sad] The rest of my note was, "because Anna is sick." |
| 05 | 梅拉 `h0` | 左 | `hurt` | 笨蛋。你們兩個，都是笨蛋！ | [crying] Idiots. Both of you are idiots! |
| 06 | 亞瑟 `h1` | 右 | `idle` | ……鞋帶。 | [softly] ...Shoelaces. |
| 07 | 梅拉 `h0` | 左 | `attack` | 現在不要管鞋帶啦！ | [exasperated] Forget the shoelaces! |

### 第 7 關（小怪：骷髏兵）

#### 開場　少了一支箭　`c1-7a`

- **場景背景**：`c1` 新手村｜**時間**：第 1 夜・半夜
- **站位**：左＝梅拉｜右＝亞瑟、墮落・安娜
- **演出**：三支箭依序釘上樹幹。第四支飛進霧裡後「沒有」落地聲，刻意留白。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 半夜。三支箭，釘在三棵樹上。 | Midnight. Three arrows, in three trees. |
| 02 | 亞瑟 `h1` | 右 | `idle` | 箭頭都朝外。安娜在趕我們回去。 | [thoughtful] They all point outward. Anna wants us to go back. |
| 03 | 梅拉 `h0` | 左 | `win` | 安娜從不射偏。所以是故意的！ | [hopeful] Anna never misses. So it's on purpose! |
| 04 | 墮落・安娜 `h2!` | 右 | `attack` | 再往前，就射你。……你是誰？ | [cold] One more step and I shoot. ...Who are you? |
| 05 | 梅拉 `h0` | 左 | `idle` | 我是梅拉！你最嫌吵的那個！ | [loud] I'm Mera! The one you always call noisy! |
| 06 | 墮落・安娜 `h2!` | 右 | `idle` | 不認識。……但是，真的很吵。 | [flat] Never heard of you. ...But you are noisy. |
| 07 | 旁白 | — | `shake` | 第四支箭飛進霧裡，沒有落地的聲音。 | A fourth arrow flew into the fog. It never landed. |
| 08 | 梅拉 `h0` | 左 | `attack` | 骨頭怪，別擋路！安娜要跑了！ | [shouting] Out of the way, bones! Anna's getting away! |

#### 戰後　半截廣播　`c1-7b`

- **場景背景**：`c1` 新手村｜**時間**：第 1 夜・半夜
- **站位**：左＝梅拉｜右＝波波、亞瑟
- **演出**：村口舊喇叭特寫；波波用剪影或雜訊濾鏡。斷訊處用真實雜訊音效。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 村口的舊喇叭，忽然沙沙作響。 | The old speaker at the village gate crackled to life. |
| 02 | 波波 `h7` | 右 | `idle` | 更正：這不是雜訊，是緊急通知。 | [monotone] Correction. This is not noise. This is an emergency notice. |
| 03 | 梅拉 `h0` | 左 | `win` | 波波！你從雷雲塔打來的？ | [excited] Bobo! Are you calling from Thundercloud Tower? |
| 04 | 波波 `h7` | 右 | `idle` | 霧會偷走記憶，再捏成「霧影」。 | [monotone] The fog steals memories and shapes them into fog shadows. |
| 05 | 波波 `h7` | 右 | `idle` | 霧影不是本人，請勿送花或擁抱。 | [deadpan] A shadow is not the real person. Please do not hug it. |
| 06 | 波波 `h7` | 右 | `idle` | 把霧影打散之後，那段記憶會—— | [monotone] Once a shadow is freed, that memory will-- |
| 07 | 旁白 | — | `shake` | 滋——。喇叭冒煙了。 | Bzzzt. The speaker started smoking. |
| 08 | 梅拉 `h0` | 左 | `hurt` | 會怎樣啦！你講完啊！ | [frustrated] Will what?! Finish the sentence! |
| 09 | 亞瑟 `h1` | 右 | `idle` | 後半段，也許別的地方聽得到。 | [thoughtful] Perhaps someone, somewhere else, heard the other half. |

### 第 8 關（小怪：石巨人）

#### 開場　回家橋　`c1-8a`

- **場景背景**：`c1` 新手村｜**時間**：第 1 夜・深夜
- **站位**：左＝梅拉｜右＝亞瑟
- **演出**：石橋一塊塊站起來變成巨人，胸口是「回家」的殘字。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 路斷了。石橋站起來，變成一個巨人。 | The road was gone. The stone bridge had stood up and become a giant. |
| 02 | 梅拉 `h0` | 左 | `idle` | 好大！胸口有字，「回……回什麼」？ | [amazed] It's huge! There's a word on its chest. "Home... Home-something"? |
| 03 | 亞瑟 `h1` | 右 | `idle` | 那是橋的名字，「回家橋」。 | [calm] The name of the bridge. Homeward Bridge. |
| 04 | 梅拉 `h0` | 左 | `lose` | 小時候我迷路，安娜都來這裡找我。 | [wistful] When I got lost as a kid, Anna always found me here. |
| 05 | 亞瑟 `h1` | 右 | `idle` | 你每次都迷路？ | [dry] You got lost every time? |
| 06 | 梅拉 `h0` | 左 | `win` | 每次！所以我很會等人！ | [proud] Every time! So I'm really good at waiting! |
| 07 | 梅拉 `h0` | 左 | `attack` | 石頭先生，把「家」字還來！ | [determined] Mister Stone, give us back our "home"! |

#### 戰後　欄杆上的字　`c1-8b`

- **場景背景**：`c1` 新手村｜**時間**：第 1 夜・深夜
- **站位**：左＝梅拉｜右＝亞瑟
- **演出**：月光掃過欄杆，兩行刻字依序亮起。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 橋拼回去了。欄杆上，有兩行小小的刻字。 | The bridge was whole again. Two tiny lines were carved into the rail. |
| 02 | 梅拉 `h0` | 左 | `idle` | 「梅拉在這裡等。」是我六歲刻的。 | [softly] "Mera is waiting here." I carved that when I was six. |
| 03 | 亞瑟 `h1` | 右 | `idle` | 下面那行是……「笨蛋，我找到了。」 | [gently] And below it... "Found you, dummy." |
| 04 | 梅拉 `h0` | 左 | `lose` | 安娜的字……原來一直都在。 | [tearful] Anna's handwriting... It was here all along. |
| 05 | 亞瑟 `h1` | 右 | `idle` | 霧吃得掉招牌，吃不掉刻進去的字。 | [calm] The fog can eat a sign. It can't eat what's carved in. |
| 06 | 梅拉 `h0` | 左 | `idle` | 對了，王城的大家呢？國王呢？ | [worried] Hey, what about everyone in the castle? And the king? |
| 07 | 亞瑟 `h1` | 右 | `idle` | 陛下帶大家走水門，往海邊去了。 | [serious] His Majesty led them out the water gate, toward the sea. |
| 08 | 亞瑟 `h1` | 右 | `idle` | 霧裡有人替他們開路。我只看到劍光。 | [puzzled] Someone cut a path for them. I only saw the flash of a sword. |

### 第 9 關（小怪：食人花）

#### 開場　安娜的小抄　`c1-9a`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・天亮前
- **站位**：左＝梅拉｜右＝亞瑟
- **演出**：紙條一張張特寫，字跡越來越歪。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 樹林裡，每支箭上都綁著一張紙。 | In the woods, a slip of paper was tied to every arrow. |
| 02 | 梅拉 `h0` | 左 | `idle` | 「梅拉。很吵。不能弄丟。」……這是？ | [reading] "Mera. Noisy. Do not lose." ...What is this? |
| 03 | 亞瑟 `h1` | 右 | `lose` | 安娜的小抄。安娜怕自己會忘記。 | [sad] Anna's notes. Anna was afraid of forgetting. |
| 04 | 梅拉 `h0` | 左 | `idle` | 「亞瑟。圍巾。假裝不知道。」 | [reading] "Arthur. The scarf. Pretend not to know." |
| 05 | 亞瑟 `h1` | 右 | `hurt` | ……這張，請當作沒看到。 | [embarrassed] ...Please pretend you never saw that one. |
| 06 | 梅拉 `h0` | 左 | `win` | 全村都知道啦！ | [laughing] The whole village knows! |
| 07 | 旁白 | — | `shake` | 最後一張紙，被一朵大花咬在嘴裡。 | The last note was stuck in the jaws of a giant flower. |
| 08 | 梅拉 `h0` | 左 | `attack` | 吐出來！那張是我的！ | [shouting] Spit it out! That one's mine! |

#### 戰後　送你的三秒　`c1-9b`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・天亮前
- **站位**：左＝梅拉｜右＝克洛
- **演出**：懷錶滴答聲；最後一句飄進第一片花瓣。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 最後一張紙上，只寫了一個字。 | There was only one word on the last note. |
| 02 | 梅拉 `h0` | 左 | `idle` | 「Focus」。安娜教我射箭時說的。 | [softly] "Focus." That's what Anna said when I learned to shoot. |
| 03 | 克洛 `h10` | 右 | `idle` | 天快亮了。安娜，只剩最後一支箭。 | [calm] It's almost dawn. Anna has one arrow left. |
| 04 | 梅拉 `h0` | 左 | `hurt` | 克洛！你又突然冒出來！ | [startled] Chronos! Stop popping out of nowhere! |
| 05 | 克洛 `h10` | 右 | `idle` | 等一下，會有三秒。別浪費。 | [serious] Soon, you will have three seconds. Don't waste them. |
| 06 | 梅拉 `h0` | 左 | `idle` | 三秒？什麼三秒？ | [confused] Three seconds? What three seconds? |
| 07 | 克洛 `h10` | 右 | `win` | 一個愛吃布丁的人，送你的三秒。 | [warmly] A gift, from someone who loves pudding. |
| 08 | 旁白 | — | — | 懷錶闔上。霧裡，飄來一點花的香味。 | The watch clicked shut. A faint scent of flowers drifted through the fog. |

### 第 10 關（Boss：闇黑・安娜）

#### 開場　最後一支箭　`c1-10a`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・黎明
- **站位**：左＝亞瑟、梅拉｜右＝墮落・安娜
- **演出**：安娜搭上那支歪掉的木箭。花瓣蓋住眼睛時轉慢動作，畫面角落倒數 3、2、1。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 天亮了。安娜站在空地中央，拉滿了弓。 | Dawn. Anna stood in the clearing, bow fully drawn. |
| 02 | 墮落・安娜 `h2!` | 右 | `idle` | 目標……確認。名字……沒有。 | [cold] Target... confirmed. Name... none. |
| 03 | 亞瑟 `h1` | 左 | `hurt` | 安娜。圍巾……快織好了。 | [nervous] Anna. The scarf... it's almost done. |
| 04 | 墮落・安娜 `h2!` | 右 | `idle` | 吵。下一個。 | [flat] Noisy. Next. |
| 05 | 梅拉 `h0` | 左 | `idle` | 那支箭是歪的！是我們六歲一起削的！ | [pleading] That arrow's crooked! We carved it together when we were six! |
| 06 | 墮落・安娜 `h2!` | 右 | `lose` | ……歪的。為什麼，我沒有丟？ | [wavering] ...Crooked. Why... didn't I throw it away? |
| 07 | 旁白 | — | `shake` | 花瓣蓋住安娜的眼睛。這裡，沒有櫻花樹。 | Petals covered Anna's eyes. There are no cherry trees here. |
| 08 | 梅拉 `h0` | 左 | `attack` | 三秒！就是現在！Focus！ | [shouting] Three seconds! Now! Focus! |

#### 戰後　沒有弄丟　`c1-10b`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・黎明
- **站位**：左＝梅拉、亞瑟｜右＝安娜
- **演出**：歪箭繞一大圈落回腳邊，喜劇節奏；安娜眼睛由紅轉綠。亞瑟蹲下時肩膀在抖。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 歪掉的箭飛出去，繞了一圈，掉回腳邊。 | The crooked arrow flew out, circled around, and dropped at their feet. |
| 02 | 安娜 `h2` | 右 | `lose` | ……果然是歪的。削得真爛。 | [weakly] ...Yep. Crooked. We were terrible at this. |
| 03 | 梅拉 `h0` | 左 | `win` | 安娜！我叫什麼名字！ | [hopeful] Anna! What's my name?! |
| 04 | 安娜 `h2` | 右 | `idle` | 梅拉。很吵。……沒有弄丟。 | [softly] Mera. Noisy. ...Not lost. |
| 05 | 梅拉 `h0` | 左 | `lose` | 嗚哇啊啊啊——！ | [crying] Waaaaaah! |
| 06 | 安娜 `h2` | 右 | `hurt` | 別哭，會嚇到我的箭。 | [gently] Don't cry. You'll scare my arrows. |
| 07 | 亞瑟 `h1` | 左 | `idle` | 歡迎回來。我……鞋帶鬆了，先蹲一下。 | [choked up] Welcome back. I... need to tie my shoelace. |
| 08 | 安娜 `h2` | 右 | `idle` | 夢裡一直有人唱歌，每次都停在同一句。 | [thoughtful] Someone kept singing in my dream. It always stopped at the same line. |
| 09 | 安娜 `h2` | 右 | `idle` | 還有，我少了一支箭。飛得很遠。 | [puzzled] And I'm missing an arrow. It flew somewhere far away. |

### 第 11 關（小怪：蜘蛛）

#### 開場　風裡的鹽味　`c1-11a`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・早晨
- **站位**：左＝梅拉｜右＝安娜
- **演出**：村莊恢復色彩；蜘蛛網上掛著海水水珠和海草。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 早晨。招牌的字，一個一個亮回來了。 | Morning. One by one, the signs lit up again. |
| 02 | 梅拉 `h0` | 左 | `win` | 麵包！菜包！肉包！全部回來了！ | [excited] Bread! Buns! Meat pies! They're all back! |
| 03 | 安娜 `h2` | 右 | `idle` | 你只認得吃的。 | [deadpan] You only know the food ones. |
| 04 | 安娜 `h2` | 右 | `idle` | 等等。風裡有鹽味。海離這裡要走一天。 | [alert] Wait. I smell salt. The sea is a whole day's walk away. |
| 05 | 梅拉 `h0` | 左 | `idle` | 會不會是誰在煮湯？ | [curious] Maybe someone's making soup? |
| 06 | 安娜 `h2` | 右 | `idle` | 蜘蛛網上全是海水。有東西從海邊來了。 | [serious] There's seawater all over that web. Something came from the coast. |
| 07 | 梅拉 `h0` | 左 | `attack` | 管它是湯還是海，先衝再說！ | [excited] Soup or sea, charge first, talk later! |

#### 戰後　綠色的毛線　`c1-11b`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・早晨
- **站位**：左＝安娜、梅拉｜右＝亞瑟
- **演出**：輕喜劇。亞瑟耳朵變紅，安娜嘴角上揚只給 0.5 秒。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 蜘蛛網裡，纏著一團毛線。 | A ball of yarn was tangled in the web. |
| 02 | 亞瑟 `h1` | 右 | `hurt` | 那、那是我的。不重要的東西。 | [flustered] Th-that's mine. It's nothing important. |
| 03 | 安娜 `h2` | 左 | `idle` | 半條圍巾。綠色的，跟我的斗篷一樣。 | [deadpan] Half a scarf. Green. Same as my cloak. |
| 04 | 亞瑟 `h1` | 右 | `lose` | 巧合。毛線店只剩綠色。 | [stiffly] Coincidence. The shop only had green. |
| 05 | 安娜 `h2` | 左 | `idle` | 喔。那織好了，借我看一下。 | [playful] I see. Well, show me when it's done. |
| 06 | 亞瑟 `h1` | 右 | `win` | ……快好了！真的快好了！ | [panicking] ...Almost done! It's really almost done! |
| 07 | 梅拉 `h0` | 左 | `win` | 你們兩個，臉比番茄還紅耶！ | [laughing] You're both redder than tomatoes! |

### 第 12 關（小怪：鐵螯蟹）

#### 開場　拿梳子的螃蟹　`c1-12a`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・中午
- **站位**：左＝梅拉｜右＝安娜
- **演出**：小螃蟹從右跑到左再跑回來；後方大鐵螯蟹的影子慢慢蓋住牠。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 森林小路上，一隻螃蟹舉著梳子狂奔。 | A tiny crab was racing down the forest path, waving a comb. |
| 02 | 梅拉 `h0` | 左 | `idle` | 螃蟹？這裡是森林耶？ | [confused] A crab? In a forest? |
| 03 | 安娜 `h2` | 右 | `idle` | 珍珠做的梳子。這是瑪莉亞的。 | [calm] A pearl comb. That belongs to Maria. |
| 04 | 梅拉 `h0` | 左 | `idle` | 港灣城的歌姬？牠偷了人家的梳子！ | [shocked] The singer from Harbor City? It stole her comb! |
| 05 | 安娜 `h2` | 右 | `idle` | 不像逃跑。牠是來找人的。 | [thoughtful] It's not running away. It's looking for someone. |
| 06 | 旁白 | — | `shake` | 後面的霧裡，爬出一隻好大的鐵螯蟹。 | Behind it, a massive iron-clawed crab crawled out of the fog. |
| 07 | 梅拉 `h0` | 左 | `attack` | 小的別怕！大的交給我！ | [brave] Don't worry, little one! I'll take the big one! |

#### 戰後　歌停了　`c1-12b`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・中午
- **站位**：左＝梅拉｜右＝安娜
- **演出**：小螃蟹比手畫腳當默劇演，音樂只留單音。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 小螃蟹放下梳子，用兩支鉗子比了一個叉。 | The little crab put down the comb and crossed its claws. |
| 02 | 梅拉 `h0` | 左 | `idle` | 叉叉？是叫我們不要去？ | [confused] An X? Does it mean "don't go"? |
| 03 | 安娜 `h2` | 右 | `idle` | 或是「停」。牠想說，歌停了。 | [serious] Or "stop." I think it means the song stopped. |
| 04 | 梅拉 `h0` | 左 | `lose` | 亞瑟盾上的第十個字，也是用唱的…… | [realizing] The tenth word on Arthur's shield was sung, too... |
| 05 | 安娜 `h2` | 右 | `idle` | 我夢裡的歌，也停在同一句。 | [quiet] And the song in my dream stopped at the same line. |
| 06 | 梅拉 `h0` | 左 | `idle` | 有人一直在幫我們。現在，換那個人停了？ | [worried] Someone's been helping us all along. And now they've stopped? |

### 第 13 關（小怪：殼蝸牛）

#### 開場　三個茶杯　`c1-13a`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・下午
- **站位**：左＝梅拉｜右＝福德
- **演出**：爐火暖光。殼蝸牛用極慢速爬上爐子，福德表情慢慢崩壞。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 路邊有爐火。白鬍子老人，正在倒茶。 | A fire by the road. An old man with a white beard was pouring tea. |
| 02 | 福德 `h11` | 右 | `win` | 想當年啊……喔，是那個太衝的！ | [jolly] Back in my day... Oh! It's my reckless one! |
| 03 | 梅拉 `h0` | 左 | `win` | 師父！你怎麼下山了？ | [excited] Master! What are you doing down here? |
| 04 | 福德 `h11` | 右 | `idle` | 門口的茶葉不見了。那個太悶的，還活著。 | [chuckles] The tea I left was gone. So my gloomy one's still alive. |
| 05 | 梅拉 `h0` | 左 | `lose` | 洛倫嗎？洛倫叫我別再往前走。 | [hurt] Loren? Loren told me not to go any further. |
| 06 | 福德 `h11` | 右 | `idle` | 那傢伙說「別來」，意思就是「快來」。 | [knowingly] When that one says "stay away," it means "hurry up." |
| 07 | 旁白 | — | `shake` | 一隻殼蝸牛，慢慢坐到了爐子上。 | A giant snail slowly sat down on the stove. |
| 08 | 福德 `h11` | 右 | `attack` | 老夫的爐子！太衝的，上！ | [outraged] My stove! Reckless one, get it! |

#### 戰後　涼掉的那一杯　`c1-13b`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・下午
- **站位**：左＝梅拉｜右＝福德
- **演出**：第三杯茶的熱氣慢慢消失，特寫。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 師父擺好三個茶杯。其中一杯，沒有人拿。 | Three cups of tea. No one reached for the third. |
| 02 | 梅拉 `h0` | 左 | `idle` | 師父，這杯是洛倫的？ | [softly] Master, is that one for Loren? |
| 03 | 福德 `h11` | 右 | `lose` | 每天倒，每天涼。習慣啦。 | [sighs] I pour it every day. It goes cold every day. I'm used to it. |
| 04 | 梅拉 `h0` | 左 | `attack` | 我會把洛倫拉回來！用拖的也行！ | [determined] I'll bring Loren back! Even if I have to drag Loren home! |
| 05 | 福德 `h11` | 右 | `win` | 哈！這才像老夫的徒弟！ | [laughs] Ha! Now that's my student! |
| 06 | 福德 `h11` | 右 | `idle` | 往海邊走吧。今天早上，燈塔不閃了。 | [serious] Head for the sea. The lighthouse stopped blinking this morning. |
| 07 | 梅拉 `h0` | 左 | `idle` | 壞掉了嗎？ | [curious] Is it broken? |
| 08 | 福德 `h11` | 右 | `idle` | 不，一直亮著。像有人不敢讓它熄。 | [quiet] No. It won't stop shining. As if someone's afraid to let it go out. |

### 第 14 關（小怪：咬人書）

#### 開場　少了下一句的歌　`c1-14a`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・下午
- **站位**：左＝梅拉｜右＝安娜
- **演出**：空教室。書自己翻頁，每翻一頁就少一塊。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 空教室裡，一本書正在咬自己的書頁。 | In an empty classroom, a book was chewing on its own pages. |
| 02 | 安娜 `h2` | 右 | `idle` | 是演唱會節目單。王城出事那晚的。 | [calm] It's a concert program. From the night the castle fell. |
| 03 | 梅拉 `h0` | 左 | `idle` | 「歌：瑪莉亞。和聲：芙蕾。」 | [reading] "Vocals, Maria. Harmony, Freya." |
| 04 | 梅拉 `h0` | 左 | `idle` | 「保留席：愛子、喵丸、布丁兩份。」 | [reading] "Reserved seats: Aiko, Nekomaru, and two puddings." |
| 05 | 梅拉 `h0` | 左 | `hurt` | 布丁！送我三秒的，就是這個人！ | [shocked] Pudding! That's who gave me the three seconds! |
| 06 | 安娜 `h2` | 右 | `idle` | 小聲點。書要咬過來了。 | [dry] Keep it down. The book's about to bite. |
| 07 | 梅拉 `h0` | 左 | `attack` | 把歌詞吐出來！ | [shouting] Spit out those lyrics! |

#### 戰後　另一個亞瑟　`c1-14b`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・黃昏
- **站位**：左＝梅拉、亞瑟｜右＝安娜、梅拉
- **演出**：樂譜特寫，只剩一行字。亞瑟的影子被夕陽拉長，接到下一關。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 最後一頁是樂譜。歌詞，只剩一句。 | The last page was sheet music. Only one line of lyrics was left. |
| 02 | 安娜 `h2` | 右 | `idle` | 「忘記也沒關係，——」後面沒有了。 | [reading] "It's okay to forget--" That's all there is. |
| 03 | 梅拉 `h0` | 左 | `idle` | 沒關係，然後呢？然後怎樣？ | [impatient] It's okay, and then? Then what? |
| 04 | 安娜 `h2` | 右 | `idle` | 被咬掉了。也可能，連寫的人都忘了。 | [sad] It got bitten off. Or maybe even the writer forgot. |
| 05 | 亞瑟 `h1` | 左 | `hurt` | 兩位。村口有個人……拿著我的盾。 | [uneasy] You two. There's someone at the gate... holding my shield. |
| 06 | 梅拉 `h0` | 右 | `idle` | 可是，盾在你手上啊？ | [confused] But you're holding your shield. |
| 07 | 亞瑟 `h1` | 左 | `lose` | 對。所以，那是另一個我。 | [quiet] Yes. So that must be another me. |

### 第 15 關（Boss：墮落・亞瑟＝霧影）

#### 開場　走了一天一夜的影子　`c1-15a`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・傍晚
- **站位**：左＝梅拉、安娜｜右＝墮落・亞瑟
- **演出**：逆光。影子腳下一路是沙的腳印。真正的亞瑟只用旁白帶過，不要同框（播放器同一角色不能同時站兩邊）。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 傍晚。一個拿盾的影子，站在村口。 | Dusk. A shadow with a shield stood at the village gate. |
| 02 | 墮落・亞瑟 `h1!` | 右 | `idle` | 此路……不通。……鞋帶。 | [hollow] None... shall pass. ...Shoelaces. |
| 03 | 梅拉 `h0` | 左 | `hurt` | 它叫我綁鞋帶！真的是亞瑟！ | [shocked] It told me to tie my shoes! It really is Arthur! |
| 04 | 安娜 `h2` | 左 | `idle` | 是霧影。腳上全是沙，還有鹽。 | [calm] It's a fog shadow. There's sand on its feet. And salt. |
| 05 | 安娜 `h2` | 左 | `idle` | 它從海邊，走了一天一夜才到這裡。 | [softly] It walked here from the sea. All day and all night. |
| 06 | 墮落・亞瑟 `h1!` | 右 | `attack` | 不能……停。要……歸隊。 | [strained] Can't... stop. Must... return. |
| 07 | 旁白 | — | — | 亞瑟走到影子面前，沒有舉盾。 | Arthur walked up to the shadow, shield lowered. |
| 08 | 梅拉 `h0` | 左 | `attack` | 懂了！先幫它把霧拍掉！ | [determined] Got it! Let's knock that fog right off it! |

#### 戰後　貝殼裡的歌　`c1-15b`

- **場景背景**：`c1` 新手村｜**時間**：第 2 天・傍晚
- **站位**：左＝瑪莉亞（剪影）、安娜｜右＝亞瑟、梅拉
- **演出**：影子敬禮後沉進亞瑟腳下。貝殼特寫時，瑪莉亞的歌聲加上海浪與殘響。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle` | 辛苦了。歸隊吧。 | [gently] Well done. Welcome back. |
| 02 | 旁白 | — | — | 影子敬了個禮，走進亞瑟腳下，不見了。 | The shadow saluted, stepped into Arthur's own, and was gone. |
| 03 | 旁白 | — | — | 地上留下一個貝殼。貼近耳邊，有歌聲。 | It left a seashell behind. Hold it to your ear, and someone is singing. |
| 04 | 瑪莉亞（剪影） `h9?` | 左 | `lose` | ♪忘記也沒關係……下一句，是什麼？ | [singing softly] It's okay to forget... [whispers] What comes next? |
| 05 | 安娜 `h2` | 左 | `idle` | 是夢裡的聲音。瑪莉亞在求救。 | [serious] That's the voice from my dream. Maria is calling for help. |
| 06 | 梅拉 `h0` | 右 | `attack` | 她替我們唱了那麼久，換我們去接她！ | [determined] She sang for us all this time. Now it's our turn! |
| 07 | 梅拉 `h0` | 右 | `win` | 下一站，港灣城！先衝再說！ | [excited] Next stop, Harbor City! Charge first, talk later! |
| 08 | 安娜 `h2` | 左 | `idle` | ……那是回森林的路。 | [deadpan] ...That's the way back to the forest. |

### 章末彩蛋

#### 章末彩蛋　沒有歌的港口　`c1-end`

- **場景背景**：`c2` 港灣城｜**時間**：第 2 天・同一個傍晚
- **站位**：左＝克洛｜右＝墮落・瑪莉亞
- **演出**：只有海浪聲。燈塔亮得不自然，完全不閃。最後一句後直接黑畫面。

| # | 角色 | 站位 | 動作 | 台詞 | 英文配音 |
|---|---|---|---|---|---|
| 01 | 旁白 | — | — | 同一個傍晚。海的那一邊。 | The same evening. On the far side of the sea. |
| 02 | 旁白 | — | — | 燈塔亮著，一次都沒有閃。 | The lighthouse was shining. It never blinked, not once. |
| 03 | 墮落・瑪莉亞 `h9!` | 右 | `idle` | 啦……啦……下一句，是什麼？ | [eerie singing] La... la... [whispers] What comes next? |
| 04 | 克洛 `h10` | 左 | `idle` | 撐住。很吵的人，已經上路了。 | [calm] Hold on. The noisy one is on the way. |
| 05 | 旁白 | — | — | 第一幕　完 | End of Act One. |

---

## 5. 接進遊戲時要注意

1. **序幕和第 1～5 關**：以分支 `claude/vn-story-bg-voice` 的 `data/vn-scenes.json` 為準，補上英文配音。中文只動了 4 句超過 25 字的旁白（拆成兩句或縮短）：序幕 3 句、第 3 關戰後 1 句。
2. **Boss 和小怪**：第 5、15 關亞瑟，第 10 關安娜，跟分支 `claude/vn-story-bg-voice` 的 `data/dungeon.json` 一致。**main 目前還是舊順序**（第 5、15 關安娜，第 10 關亞瑟），合併那個分支後才會對上。
3. **章末彩蛋 `c1-end`**：背景要換成港灣城，所以是獨立一段。現在的程式只認得 `a`（開場）和 `b`（戰後），接的時候要讓它接在 `c1-15b` 後面播。
4. **夜晚**：`c1` 背景只有白天。第 6～9 關是晚上，建議加一層深藍色濾鏡；不加也能播，只是氣氛差一點。
5. **黑化角色的動作**：目前黑化圖只有一個姿勢，表格裡的 `lose` 等動作先寫好，等有圖再用。
6. **第二章序幕**：`docs/story-and-dialogues.md` 第一章寫的打醒順序是「安娜 → 亞瑟」，現在定案是「亞瑟 → 安娜」，那份文件之後要跟著改。
7. **稱呼**：設定沒寫性別的角色，中文不用「他／她」，英文也不用 he／she。
