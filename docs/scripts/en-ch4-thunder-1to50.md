# 英文版第四章・雷雲塔 第 1～50 關：第一百次的今天

> 接在遊戲裡的第四章序幕（`c4`）後面。共 61 段、318 句，中英對照。
> 遊戲用資料：[data/vn-scenes-en-c4.json](data/vn-scenes-en-c4.json)｜Boss 表：[data/boss-table-en.json](data/boss-table-en.json)｜設定筆記：[settings-for-a.md](settings-for-a.md)

- [1. 這一章在演什麼](#1-這一章在演什麼)
- [2. Boss 表](#2-boss-表)
- [3. 伏筆對照](#3-伏筆對照)
- [4. 完整劇本](#4-完整劇本)

---

## 1. 這一章在演什麼

**一句話**：整章只有一天，從早上六點到半夜十二點。這一天已經重來九十九次，只有錯題本會留下來。

| 關卡 | 段落 | 發生什麼 |
|---|---|---|
| 1～10 | 06:00～11:00 | 錯題本裡有自己沒寫過的筆記。修好波波 |
| 11～20 | 11:30～16:00 | 時鐘被人綁住；懷錶裡是一張很醜的合照 |
| 21～30 | 16:30～21:00 | 波波第一次贏紙箱；用一百零九段錄音叫醒依娜 |
| 31～40 | 22:00～23:30 | 解藥的答案是無解。第九十九次的筆記寫著：主角沒有回來 |
| 41～50 | 23:35～00:00 | 一起寫下第一百頁：不准一個人走。跟克洛一起放手，等十二點 |

**節奏**：普通關只有開場 3～6 句，很快就能開打；每 5 關的 Boss 才有開場加戰後。第 50 關多一段章末動畫。

## 2. Boss 表

| 關 | 類型 | 名牌 | 英文名牌 |
|---|---|---|---|
| 5 | 🔥 不打不相識 | 前六號波波 | The First Six |
| 10 | 🌑 黑化 | 墮落・波波 | Fallen B-07 |
| 15 | 👤 霧影 | 霧影・克洛 | Shadow of Chronos |
| 20 | 👤 霧影 | 霧影・依娜 | Shadow of Ena |
| 25 | 🤝 切磋 | 切磋・喵丸 | Sparring: Nekomaru |
| 30 | 🌑 黑化 | 墮落・依娜 | Fallen Ena |
| 35 | 🤝 切磋 | 切磋・波波 | Sparring: B-07 |
| 40 | 👹 新魔王 | 我不行大王 | King I Can't |
| 45 | 🤝 切磋 | 切磋・依娜 | Sparring: Ena |
| 50 | 🤝 切磋 | 切磋・克洛 | Sparring: Chronos |

**遊戲裡還沒有的角色**

| 代號 | 名字 | 英文 | 外型 |
|---|---|---|---|
| `n10` | 前六號波波 | The First Six | 六個小機器人拼在一起，胸口有名字貼紙 |
| `n11` | 我不行大王 | King I Can't | 像一張不及格的考卷 |

## 3. 伏筆對照

| 埋在 | 收在 | 內容 |
|---|---|---|
| 第 2 關沒寫過的筆記 | 第 38 關 | 最後一頁是亞瑟的字：「沒有回來」 |
| 第 5 關「不准傷害七號」 | 第 10 關 | 喚醒詞 friend 是哥哥姊姊教的 |
| 第 26 關一百零八段錄音 | 第 30 關 | 第一百零九段是波波自己錄的 |
| 第 34 關「無用雜訊」 | 第五章第 40 關 | 用主角說過的話，把主角叫回來 |
| 第 42 關不准一個人走 | 第五章第 38～40 關 | 主角犯規，其他人沒有 |
| 第 40 關「還」不行 | 第五章第 45 關 | 依娜用同一招說破魔王 |

---

## 4. 完整劇本

### 第 1 關

#### 第 1 關・開場　很久以前的燈　`c4-1a`

- **場景**：`c4` 雷雲塔｜06:00
- **站位**：左＝喵丸、{HERO}｜右＝愛子、克洛
- **演出**：塔的入口。時鐘的指針一格一格走得很慢。整章只有一天：第一百次的今天。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `idle/normal` | `輕柔` | 芙蕾和瑪莉亞留在山上，幫忙顧點心鋪。 | Freya and Maria stayed on the mountain to mind the sweet shop. |  |
| 02 | 喵丸 `h4` | 左 | `idle/smug` | `清脆` | 是芙蕾自己說要留的，喵。 | Freya insisted on staying, meow. |  |
| 03 | 克洛 `h10` | 右 | `idle/tired` | `低沉` | 早安。塔頂在上面，樓梯在左邊，陷阱在右邊。 | Good morning. The top is up, the stairs are left, the traps are right. |  |
| 04 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 你怎麼知道我要問什麼？ | How did you know what I'd ask? |  |
| 05 | 克洛 `h10` | 右 | `idle/normal` | `輕柔` | 你每次都問。……右邊，紫色狐火要來了。 | You ask every time. ...On your right. Purple foxfire, now. |  |

### 第 2 關

#### 第 2 關・開場　自己寫的字　`c4-2a`

- **場景**：`c4` 雷雲塔｜06:30
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：錯題本裡出現主角沒有印象的筆記，是自己的筆跡。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 咦？我的錯題本，多了好幾頁。 | Huh? There are extra pages in my notebook. |  |
| 02 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | 「二樓有蛇，先左腳。」是你的字。 | "Snake on the second floor. Left foot first." That's your handwriting. |  |
| 03 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 可是，我沒有寫過啊！ | But I never wrote that! |  |
| 04 | 旁白 | — | — | `平` | 話才說完，紫色的長蛇從右腳邊竄了出來。 | Right then, a purple snake shot out by {HERO}'s right foot. | `shake` |
| 05 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 先左腳！真的耶！ | Left foot first! It's true! |  |

### 第 3 關

#### 第 3 關・開場　貼滿便條的牆　`c4-3a`

- **場景**：`c4` 雷雲塔｜07:00
- **站位**：左＝亞瑟、{HERO}｜右＝愛子
- **演出**：依娜的便條：「再五分鐘」貼滿整面牆。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `idle/sad` | `輕柔` | 牆上全是依娜的便條。「再五分鐘就好。」 | The wall is covered in Ena's notes. "Just five more minutes." |  |
| 02 | 亞瑟 `h1` | 左 | `idle/surprised` | `急促` | 有一百多張。 | There are over a hundred. |  |
| 03 | 愛子 `h5` | 右 | `hurt/scared` | `顫抖` | 飯糰的盤子，也堆了好高…… | And the rice ball plates are piled so high... |  |
| 04 | 旁白 | — | — | `平` | 紫色的寶箱怪從盤子堆裡鑽出來，嘴邊有飯粒。 | A purple chest crawled out of the plates with rice on its lips. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 你吃的那顆，是人家的宵夜！ | That was somebody's midnight snack! |  |

### 第 4 關

#### 第 4 關・開場　湯裡的星塵　`c4-4a`

- **場景**：`c4` 雷雲塔｜07:30
- **站位**：左＝{HERO}｜右＝安娜、亞瑟
- **演出**：依娜把鹽巴當星塵加進湯裡，史萊姆喝了變成金色。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 走廊上有一鍋湯！還是熱的！ | There's a pot of soup in the hall! It's still hot! |  |
| 02 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 不要喝。她常把鹽巴當成星塵。 | Don't. She mixes up salt and stardust. |  |
| 03 | {HERO} `h0` | 左 | `lose/cry` | `顫抖` | 好鹹——！ | So saltyyyy! |  |
| 04 | 亞瑟 `h1` | 右 | `idle/tired` | `低沉` | 每次都來不及阻止。 | I'm never fast enough. |  |
| 05 | 旁白 | — | — | `平` | 鍋子裡，喝太多湯的史萊姆，變成了金色。 | Inside the pot, a slime had drunk so much it turned gold. | `shake` |

### 第 5 關（Boss）

#### 第 5 關・開場　前面的六個　`c4-5a`

- **場景**：`c4` 雷雲塔｜08:00
- **站位**：左＝{HERO}、前六號波波｜右＝前六號波波、喵丸、{HERO}
- **演出**：Boss：前六號波波合體。六個零件拼在一起，每個都有名字貼紙。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 舊零件堆動了起來。六個小機器人，拼成一個。 | A pile of old parts began to move. Six little robots became one. | `shake` |
| 02 | 前六號波波 `n10` | 右 | `idle/hollow` | `低沉` | 未完成。未完成。……我們，未完成。 | Incomplete. Incomplete. ...We are incomplete. |  |
| 03 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 胸口有貼紙！「小一」「小二」……有名字！ | They have stickers! "Uno," "Dos"... They've got names! |  |
| 04 | 喵丸 `h4` | 右 | `idle/normal` | `輕柔` | 是波波的哥哥姊姊。爆炸過的那六個，喵。 | B-07's big brothers and sisters. The six that exploded, meow. |  |
| 05 | 前六號波波 `n10` | 左 | `attack/angry` | `急促` | 第七號，在上面。……不准，傷害七號！ | Number Seven is upstairs. ...Do not hurt Seven! |  |
| 06 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 不會的！我們是波波的朋友！ | We won't! We're friends! |  |

#### 第 5 關・戰後　第七個　`c4-5b`

- **場景**：`c4` 雷雲塔｜08:00
- **站位**：左＝愛子、{HERO}｜右＝前六號波波
- **演出**：小六把備用電池交給大家。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 前六號波波 `n10` | 右 | `idle/surprised` | `急促` | 朋友……資料裡，沒有這個字。 | Friends... That word is not in our data. | `clear` |
| 02 | 愛子 `h5` | 左 | `win/happy` | `清脆` | 就是會一起吃飯糰的人喔。 | It means someone you share rice balls with. |  |
| 03 | 前六號波波 `n10` | 右 | `idle/sad` | `輕柔` | 七號忘了。請你們，教七號。 | Seven forgot. Please teach him. |  |
| 04 | 旁白 | — | — | `平` | 最小的一個，拿出舊電池，放進{HERO}手裡。 | The smallest one took out an old battery and placed it in {HERO}'s hand. | `white` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 包在我身上！ | You can count on me! |  |

### 第 6 關

#### 第 6 關・開場　電費帳單　`c4-6a`

- **場景**：`c4` 雷雲塔｜08:30
- **站位**：左＝亞瑟｜右＝安娜、{HERO}
- **演出**：整座塔只有一扇窗亮著，電費驚人。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | 這是電費帳單。燈，亮了七天七夜。 | An electric bill. The light's been on for seven days and nights. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/sad` | `輕柔` | 那她也七天沒有睡了。 | Then she hasn't slept for seven days. |  |
| 03 | {HERO} `h0` | 右 | `hurt/scared` | `顫抖` | 不對。時鐘說，今天是第一百次…… | Wait. The clock says today is the hundredth time... |  |
| 04 | 旁白 | — | — | `平` | 金色的蝙蝠掛滿電線，翅膀劈啪放電。 | Golden bats hung all over the wires, wings crackling. | `shake` |
| 05 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 先不要算！算了頭會痛！ | Don't do the math! It makes my head hurt! |  |

### 第 7 關

#### 第 7 關・開場　第三十七次的提醒　`c4-7a`

- **場景**：`c4` 雷雲塔｜09:00
- **站位**：左＝{HERO}、安娜｜右＝安娜、喵丸
- **演出**：錯題本提醒：紅色按鈕不要按。主角忍得很痛苦。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 「第三十七次。紅色按鈕，不要按。」 | "Thirty-seventh time. Do not press the red button." |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 第三十七次？什麼的第三十七次？ | Thirty-seventh time of what? |  |
| 03 | 喵丸 `h4` | 右 | `idle/confused` | `輕柔` | 紅色按鈕，是這個嗎，喵？ | This red button, meow? |  |
| 04 | 安娜 `h2` | 左 | `hurt/scared` | `顫抖` | 不要碰！ | Don't touch it! |  |
| 05 | 旁白 | — | — | `平` | 喀。金色的小幽靈，從牆壁裡全跑了出來。 | Click. Golden ghosts poured out of the walls. | `shake` |

### 第 8 關

#### 第 8 關・開場　三十八次都按了　`c4-8a`

- **場景**：`c4` 雷雲塔｜09:30
- **站位**：左＝{HERO}、亞瑟｜右＝安娜、{HERO}
- **演出**：錯題本的下一頁：「第三十八次，還是按了。」

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | 下一頁寫，「第三十八次，還是按了。」 | The next page says, "Thirty-eighth time. Pressed it anyway." |  |
| 02 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 果然是你的筆記本。 | It's definitely your notebook. |  |
| 03 | 亞瑟 `h1` | 左 | `idle/serious` | `低沉` | 所以我們……真的來過這裡很多次？ | So we really have been here... many times? |  |
| 04 | 旁白 | — | — | `平` | 金色的毒菇在樓梯上長成一排，像在排隊歡迎。 | Golden mushrooms lined the stairs like a welcome party. | `shake` |
| 05 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 那這次一定更厲害！因為有寫筆記！ | Then we'll do even better this time! We've got notes! |  |

### 第 9 關

#### 第 9 關・開場　監視器的另一邊　`c4-9a`

- **場景**：`c4` 雷雲塔｜10:00
- **站位**：左＝{HERO}、墮落・波波｜右＝喵丸
- **演出**：波波的監視畫面，每一格都停在主角。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 整面牆的螢幕，畫面上全是{HERO}。 | A whole wall of screens, and every one showed {HERO}. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 為什麼都在拍我！ | Why are they all filming me?! |  |
| 03 | 喵丸 `h4` | 右 | `idle/smug` | `清脆` | 有一個檔案鎖住了。檔名「無用雜訊」，喵。 | There's one locked file. It's called "Useless Noise," meow. |  |
| 04 | 墮落・波波 `h7!` | 左 | `attack/angry` | `急促` | 警告。禁止開啟。禁止。絕對禁止。 | Warning. Do not open. Do not. Absolutely do not. | `red` |
| 05 | 旁白 | — | — | `平` | 金色的獨眼怪轉過來，擋在螢幕前面。 | A golden eye turned around and blocked the screens. | `shake` |

### 第 10 關（Boss）

#### 第 10 關・開場　查無此人　`c4-10a`

- **場景**：`c4` 雷雲塔｜11:00
- **站位**：左＝{HERO}、安娜｜右＝墮落・波波
- **演出**：Boss：黑化的波波本人。語氣平板，查詢時間越來越長。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・波波 `h7!` | 右 | `idle/hollow` | `低沉` | 入侵者五名。分類：雜訊。處理：刪除。 | Five intruders. Class: noise. Action: delete. | `red` |
| 02 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 波波！是我！{HERO}！ | B-07! It's me! {HERO}! |  |
| 03 | 墮落・波波 `h7!` | 右 | `idle/hollow` | `低沉` | 查詢中……查詢中……查詢中…… | Searching... searching... searching... |  |
| 04 | 安娜 `h2` | 左 | `idle/smug` | `清脆` | 查好久。 | That's a long search. |  |
| 05 | 墮落・波波 `h7!` | 右 | `idle/corrupted` | `低沉` | 結果：查無此人。胸口……過熱。原因不明。 | Result: no such person. Chest... overheating. Cause unknown. |  |
| 06 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 那不是故障！那是你認識我！ | That's not a malfunction! That's you knowing me! |  |

#### 第 10 關・戰後　朋友　`c4-10b`

- **場景**：`c4` 雷雲塔｜11:00
- **站位**：左＝{HERO}、波波｜右＝波波、喵丸
- **演出**：喚醒詞 friend。無用雜訊差點被打開，波波全力阻止。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `attack/brave` | `急促` | Friend！朋友！你的哥哥姊姊教我說的！ | Friend! Your brothers and sisters told me to say it! | `white` |
| 02 | 波波 `h7` | 右 | `idle/surprised` | `急促` | ……更正。查有此人。危險度：很吵。 | ...Correction. Person found. Threat level: very loud. | `clear` |
| 03 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 波波——！ | B-07! |  |
| 04 | 喵丸 `h4` | 右 | `idle/smug` | `清脆` | 這個「無用雜訊」，我點開囉，喵？ | I'm opening "Useless Noise," okay, meow? |  |
| 05 | 波波 `h7` | 左 | `hurt/scared` | `顫抖` | 不准！那是、那是測試用的噪音！ | Do not! That is, that is test noise! |  |
| 06 | 波波 `h7` | 左 | `idle/sad` | `輕柔` | 製造者在樓上。本機……叫不醒她。 | My maker is upstairs. I... could not wake her. |  |

### 第 11 關

#### 第 11 關・開場　七十二小時的紀錄　`c4-11a`

- **場景**：`c4` 雷雲塔｜11:30
- **站位**：左＝愛子、{HERO}｜右＝波波
- **演出**：波波列出依娜的生活紀錄，越列越擔心。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `idle/serious` | `低沉` | 製造者紀錄。睡眠：零。襪子：不同雙。 | Maker's log. Sleep: zero. Socks: mismatched. |  |
| 02 | 愛子 `h5` | 左 | `idle/sad` | `輕柔` | 飯糰呢？ | And rice balls? |  |
| 03 | 波波 `h7` | 右 | `idle/sad` | `輕柔` | 第三天起，沒有再打開過。 | Unopened since day three. |  |
| 04 | 旁白 | — | — | `平` | 金色的骷髏兵走過來，手上抱著一疊考卷。 | A golden skeleton walked up carrying a stack of tests. | `shake` |
| 05 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 是考試！這個比怪物可怕！ | It's a test! That's scarier than monsters! |  |

### 第 12 關

#### 第 12 關・開場　會走路的門　`c4-12a`

- **場景**：`c4` 雷雲塔｜12:00
- **站位**：左＝{HERO}、亞瑟｜右＝波波
- **演出**：門需要密碼，波波說是生日，石巨人不接受。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `idle/smug` | `清脆` | 門的密碼，是製造者的生日。強度：極低。 | The door's password is my maker's birthday. Strength: very low. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 太好了，那就輸入！ | Great, then type it in! |  |
| 03 | 波波 `h7` | 右 | `idle/normal` | `輕柔` | 問題。製造者忘了自己的生日，改過密碼。 | Problem. She forgot her own birthday and changed it. |  |
| 04 | 旁白 | — | — | `平` | 門嘆了一口氣，站起來，變成金色的石巨人。 | The door sighed, stood up and became a golden stone giant. | `shake` |
| 05 | 亞瑟 `h1` | 左 | `attack/brave` | `急促` | 那就只好敲門了！ | Then we'll have to knock! |  |

### 第 13 關

#### 第 13 關・開場　溫室裡的午餐　`c4-13a`

- **場景**：`c4` 雷雲塔｜12:30
- **站位**：左＝波波｜右＝愛子、{HERO}
- **演出**：時間在這層特別慢，花長得很快。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `idle/surprised` | `急促` | 這裡的花，一直開，一直謝，又一直開。 | These flowers bloom, fade, and bloom again. Over and over. |  |
| 02 | 波波 `h7` | 左 | `idle/normal` | `輕柔` | 分析：時間不穩定。來源：塔頂。 | Analysis: time is unstable. Source: top of the tower. |  |
| 03 | {HERO} `h0` | 右 | `idle/confused` | `輕柔` | 塔頂不是克洛嗎？早上才跟我們說早安。 | Isn't Chronos up there? We just said good morning. |  |
| 04 | 旁白 | — | — | `平` | 金色的食人花開了又謝，每開一次就更餓。 | A golden flower bloomed and faded, hungrier each time. | `shake` |

### 第 14 關

#### 第 14 關・開場　時鐘裡的蜘蛛　`c4-14a`

- **場景**：`c4` 雷雲塔｜13:00
- **站位**：左＝亞瑟、喵丸｜右＝安娜、{HERO}
- **演出**：大鐘內部。有人把指針綁住了。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 時鐘的指針，被人用線綁住了。 | Someone tied down the hands of the clock. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/confused` | `輕柔` | 不想讓時間往前走？ | They don't want time to move forward? |  |
| 03 | {HERO} `h0` | 右 | `idle/surprised` | `急促` | 是誰會做這種事？ | Who would do that? |  |
| 04 | 喵丸 `h4` | 左 | `idle/serious` | `低沉` | 結打得很漂亮。是個很會等的人，喵。 | Neat knots. Someone very good at waiting, meow. |  |
| 05 | 旁白 | — | — | `平` | 金色的蜘蛛守在齒輪上。它是被拜託來看守的。 | A golden spider guarded the gears. Someone had asked it to. | `shake` |

### 第 15 關（Boss）

#### 第 15 關・開場　第一個朋友　`c4-15a`

- **場景**：`c4` 雷雲塔｜13:30
- **站位**：左＝愛子、墮落・克洛｜右＝墮落・克洛、安娜、{HERO}
- **演出**：Boss：克洛的霧影。懷錶停住的那一刻。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・克洛 `h10!` | 右 | `idle/hollow` | `低沉` | 不要走。再一分鐘。……再一分鐘就好。 | Don't go. One more minute. ...Just one more minute. | `fog` |
| 02 | 愛子 `h5` | 左 | `idle/sad` | `輕柔` | 一直抱著懷錶，是在等誰？ | Chronos is hugging that watch. Waiting for whom? |  |
| 03 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 是記憶。懷錶停住的那一天。 | It's a memory. The day the watch stopped. |  |
| 04 | 墮落・克洛 `h10!` | 左 | `idle/corrupted` | `低沉` | 只要倒回去……就不用說再見！ | If I turn it back... I never have to say goodbye! | `red` |
| 05 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 可是，不說再見，就不能說「明天見」啊！ | But if you never say goodbye, you can't say "see you tomorrow"! |  |

#### 第 15 關・戰後　懷錶裡的照片　`c4-15b`

- **場景**：`c4` 雷雲塔｜13:30
- **站位**：左＝{HERO}、安娜｜右＝克洛
- **演出**：懷錶打開，裡面是一張畫得很醜的合照。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 克洛 `h10` | 右 | `idle/surprised` | `急促` | ……明天見？ | ...See you tomorrow? | `clear` |
| 02 | 旁白 | — | — | `平` | 懷錶打開了。裡面，是一張畫得很醜的合照。 | The watch opened. Inside was a badly drawn group picture. | `white` |
| 03 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 是我畫的！我認得這個鼻子！ | I drew that! I'd know that nose anywhere! |  |
| 04 | 克洛 `h10` | 右 | `idle/sad` | `輕柔` | 那是我第一次，有朋友。 | That was the first time I had friends. |  |
| 05 | 安娜 `h2` | 左 | `idle/serious` | `低沉` | 克洛。你到底，倒回去了幾次？ | Chronos. How many times have you gone back? |  |
| 06 | 旁白 | — | — | `平` | 影子沒有回答，走上了塔頂。 | The shadow didn't answer. It walked up to the top of the tower. |  |

### 第 16 關

#### 第 16 關・開場　實驗室的門牌　`c4-16a`

- **場景**：`c4` 雷雲塔｜14:00
- **站位**：左＝{HERO}、愛子｜右＝亞瑟
- **演出**：門牌：「天才施工中，請勿餵食」。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 到了！依娜的實驗室！ | We made it! Ena's lab! |  |
| 02 | 亞瑟 `h1` | 右 | `idle/confused` | `輕柔` | 門牌寫著，「天才工作中，請勿餵食」。 | The sign says, "Genius at work. Do not feed." |  |
| 03 | 愛子 `h5` | 左 | `attack/brave` | `急促` | 我要餵。 | I'm going to feed her. |  |
| 04 | 旁白 | — | — | `平` | 金色的鐵螯蟹夾著考卷跑出來。每張都是一百分。 | A golden crab ran out holding tests. Every one was a perfect score. | `shake` |

### 第 17 關

#### 第 17 關・開場　寄不出去的信　`c4-17a`

- **場景**：`c4` 雷雲塔｜14:30
- **站位**：左＝愛子｜右＝安娜、{HERO}
- **演出**：依娜寫給大家的信，全都沒寄。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 桌上有很多信，都沒有寄出去。 | There are lots of letters on the desk. None were sent. |  |
| 02 | 愛子 `h5` | 左 | `idle/sad` | `輕柔` | 「愛子，我快要算出來了。等我。」 | "Aiko, I've almost solved it. Wait for me." |  |
| 03 | {HERO} `h0` | 右 | `idle/sad` | `輕柔` | 每一封，都寫「快要算出來了」。 | Every single one says "I've almost solved it." |  |
| 04 | 旁白 | — | — | `平` | 金色的蝸牛郵差等了七天，等到在信箱裡睡著。 | A golden mail snail had waited seven days and fallen asleep in the mailbox. | `shake` |

### 第 18 關

#### 第 18 關・開場　寫滿的黑板　`c4-18a`

- **場景**：`c4` 雷雲塔｜15:00
- **站位**：左＝{HERO}｜右＝波波、安娜
- **演出**：黑板上是解藥算式，最後一行被用力擦掉。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `idle/serious` | `低沉` | 這是霧的解藥算式。計算時間：七天。 | This is the formula for a cure for the fog. Work time: seven days. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 好長！最後的答案呢？ | It's so long! What's the answer? |  |
| 03 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 被擦掉了。擦得很用力。 | Erased. She rubbed hard. |  |
| 04 | 旁白 | — | — | `平` | 金色的咬人書吃了太多算式，吐出一串數字。 | A golden book had eaten too many formulas and spat out numbers. | `shake` |
| 05 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 是數學！快躲開！ | It's math! Take cover! |  |

### 第 19 關

#### 第 19 關・開場　屋頂的雨　`c4-19a`

- **場景**：`c4` 雷雲塔｜15:30
- **站位**：左＝波波｜右＝愛子
- **演出**：雷雨裡有人光著一隻腳走過。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 窗外打雷。走廊上，有人慢慢走過去。 | Thunder rolled. Someone walked slowly down the hall. |  |
| 02 | 愛子 `h5` | 右 | `idle/surprised` | `急促` | 依娜？襪子，只穿了一隻！ | Ena? She's only wearing one sock! |  |
| 03 | 波波 `h7` | 左 | `idle/normal` | `輕柔` | 更正：那不是製造者。沒有體溫。 | Correction: that is not my maker. No body heat. |  |
| 04 | 旁白 | — | — | `平` | 金色的破傘擋住視線。人影，走進了廚房。 | A golden umbrella blocked the view. The figure went into the kitchen. | `shake` |

### 第 20 關（Boss）

#### 第 20 關・開場　夢遊的廚師　`c4-20a`

- **場景**：`c4` 雷雲塔｜16:00
- **站位**：左＝{HERO}、墮落・依娜｜右＝墮落・依娜、波波、愛子
- **演出**：Boss：依娜的霧影，邊夢遊邊煮湯。輕鬆的小高潮。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・依娜 `h3!` | 右 | `idle/hollow` | `低沉` | 加一點星塵……再加一點星塵…… | A pinch of stardust... another pinch of stardust... | `fog` |
| 02 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 那是鹽巴！我早上喝過！ | That's salt! I drank it this morning! |  |
| 03 | 波波 `h7` | 右 | `idle/serious` | `低沉` | 鈉含量：足夠醃製一頭大象。 | Sodium level: enough to pickle an elephant. |  |
| 04 | 墮落・依娜 `h3!` | 左 | `idle/hollow` | `低沉` | 喝了……就不會想睡……大家都不用睡…… | Drink it... and you won't be sleepy... Nobody has to sleep... |  |
| 05 | 愛子 `h5` | 右 | `attack/brave` | `急促` | 不行！要睡覺！睡覺才會長高！ | No! You have to sleep! That's how you grow! |  |
| 06 | 墮落・依娜 `h3!` | 左 | `idle/corrupted` | `低沉` | 不能睡……還沒有，算出來！ | Can't sleep... Haven't solved it... yet! | `red` |

#### 第 20 關・戰後　藏在帽子裡的糖　`c4-20b`

- **場景**：`c4` 雷雲塔｜16:00
- **站位**：左＝愛子、波波｜右＝依娜
- **演出**：影子的帽子裡掉出一顆糖。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/tired` | `低沉` | 啊……鍋子好重。我可以，放下來嗎？ | Ah... This pot's so heavy. Can I put it down? | `clear` |
| 02 | 愛子 `h5` | 左 | `win/happy` | `清脆` | 可以喔。我幫你拿。 | You can. I'll hold it for you. |  |
| 03 | 旁白 | — | — | `平` | 尖帽子掉下來。裡面有螺絲、彈簧，還有一顆糖。 | The pointed hat fell off. Inside were screws, springs, and a piece of candy. |  |
| 04 | 依娜 `h3` | 右 | `idle/shy` | `輕柔` | 這是要給波波的。生日禮物。 | That's for B-07. A birthday present. |  |
| 05 | 波波 `h7` | 左 | `idle/surprised` | `急促` | 本機……不能吃糖。 | I... cannot eat candy. |  |
| 06 | 依娜 `h3` | 右 | `win/happy` | `清脆` | 我知道。可是，看起來很開心吧？ | I know. But it looks happy, doesn't it? |  |
| 07 | 波波 `h7` | 左 | `idle/shy` | `輕柔` | ……已存檔。 | ...Saved. | `white` |

### 第 21 關

#### 第 21 關・開場　分頭去找　`c4-21a`

- **場景**：`c4` 雷雲塔｜16:30
- **站位**：左＝波波｜右＝亞瑟、安娜
- **演出**：本人不在實驗室，躲在塔裡某處。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/serious` | `低沉` | 影子回去了。本人，應該就在上面。 | The shadow went back. The real Ena should be just above. |  |
| 02 | 波波 `h7` | 左 | `idle/smug` | `清脆` | 本機有製造者的定位。她裝在襪子裡。 | I have a tracker on her. It's in her sock. |  |
| 03 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 她只穿了一隻。 | She's only wearing one. |  |
| 04 | 波波 `h7` | 左 | `idle/surprised` | `急促` | ……更正：定位，在洗衣籃裡。 | ...Correction: the tracker is in the laundry basket. |  |
| 05 | 旁白 | — | — | `平` | 金色的燈籠怪照亮洗衣間，不准人翻襪子。 | A golden lantern lit the laundry room and guarded the socks. | `shake` |

### 第 22 關

#### 第 22 關・開場　洗衣籃大冒險　`c4-22a`

- **場景**：`c4` 雷雲塔｜17:00
- **站位**：左＝{HERO}、喵丸｜右＝愛子
- **演出**：一整籃不成對的襪子，不倒翁埋在裡面。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 全部的襪子，都找不到另一隻！ | Not one of these socks has a match! |  |
| 02 | 愛子 `h5` | 右 | `win/happy` | `清脆` | 那就讓它們，跟新朋友一雙！ | Then let's pair them with new friends! |  |
| 03 | 喵丸 `h4` | 左 | `win/happy` | `清脆` | 這個洗衣籃，大小剛好，喵。 | This basket is the perfect size, meow. |  |
| 04 | 旁白 | — | — | `平` | 金色的不倒翁從襪子堆裡彈出來，頭上套著一隻。 | A golden daruma popped out of the socks with one on its head. | `shake` |

### 第 23 關

#### 第 23 關・開場　紙箱的主人　`c4-23a`

- **場景**：`c4` 雷雲塔｜17:30
- **站位**：左＝喵丸、{HERO}｜右＝波波、喵丸
- **演出**：波波的包裝箱，被喵丸佔了很久。戰火點燃。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `attack/angry` | `急促` | 那個紙箱，是本機的包裝。請歸還。 | That box is my packaging. Please return it. |  |
| 02 | 喵丸 `h4` | 左 | `idle/smug` | `清脆` | 貓坐過的紙箱，就是貓的，喵。 | A box a cat has sat in belongs to the cat, meow. |  |
| 03 | 波波 `h7` | 右 | `idle/serious` | `低沉` | 紀錄：零勝，四十六敗。 | Record: zero wins, forty-six losses. |  |
| 04 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 你們打過四十六次？ | You've fought forty-six times? |  |
| 05 | 旁白 | — | — | `平` | 金色的狐火飄過來，差點把紙箱燒掉。 | Golden foxfire drifted by and almost burned the box. | `shake` |
| 06 | 喵丸 `h4` | 右 | `hurt/scared` | `顫抖` | 停戰！先救紙箱，喵！ | Truce! Save the box first, meow! |  |

### 第 24 關

#### 第 24 關・開場　很長的走廊　`c4-24a`

- **場景**：`c4` 雷雲塔｜18:00
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：走廊無限長，走一走又回到原點，錯題本提示要倒著走。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 這條走廊，走不完耶。 | This hallway never ends. |  |
| 02 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 筆記說：「第六十四次。倒著走。」 | The notes say, "Sixty-fourth time. Walk backwards." |  |
| 03 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 原來我這麼聰明！ | I'm so smart! |  |
| 04 | 安娜 `h2` | 右 | `idle/smug` | `清脆` | 前面六十三次呢？ | What about the other sixty-three times? |  |
| 05 | 旁白 | — | — | `平` | 倒著走，一屁股坐在金色長蛇的身上。 | Walking backwards, {HERO} sat right down on a golden snake. | `shake` |

### 第 25 關（Boss）

#### 第 25 關・開場　紙箱戰爭　`c4-25a`

- **場景**：`c4` 雷雲塔｜18:30
- **站位**：左＝{HERO}、喵丸｜右＝波波、愛子
- **演出**：Boss：喵丸，切磋。波波請主角當代打。紙箱放在正中央。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `idle/serious` | `低沉` | 第四十七次決戰。本機指定代打。 | Battle forty-seven. I am naming a substitute. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 我嗎？ | Me? |  |
| 03 | 波波 `h7` | 右 | `idle/shy` | `輕柔` | 理由：你的勝率……統計上，令人期待。 | Reason: your win rate is... statistically promising. |  |
| 04 | 喵丸 `h4` | 左 | `idle/smug` | `清脆` | 誰來都一樣，喵。紙箱是我的城堡。 | It doesn't matter who comes, meow. This box is my castle. |  |
| 05 | 愛子 `h5` | 右 | `win/happy` | `清脆` | 兩邊都加油！輸的人，有布丁！ | Go, both of you! The loser gets pudding! |  |
| 06 | 喵丸 `h4` | 左 | `idle/confused` | `輕柔` | ……輸的人有布丁？ | ...The loser gets pudding? |  |

#### 第 25 關・戰後　第一勝　`c4-25b`

- **場景**：`c4` 雷雲塔｜18:30
- **站位**：左＝{HERO}、波波｜右＝波波、喵丸
- **演出**：喵丸到底有沒有放水，沒有人知道。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `idle/surprised` | `急促` | 勝利。一勝，四十六敗。……計算正確嗎？ | Victory. One win, forty-six losses. ...Is that correct? |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 正確！波波贏了！ | Correct! B-07 wins! |  |
| 03 | 喵丸 `h4` | 右 | `idle/smug` | `清脆` | 我只是剛好想吃布丁，喵。 | I just happened to want pudding, meow. |  |
| 04 | 波波 `h7` | 左 | `idle/shy` | `輕柔` | 提案。紙箱，一人一半。 | Proposal. We each get half the box. |  |
| 05 | 喵丸 `h4` | 右 | `idle/shy` | `輕柔` | ……冬天的時候，可以擠一擠，喵。 | ...We can squeeze in together in winter, meow. |  |
| 06 | 旁白 | — | — | `平` | 樓上，傳來東西倒下的聲音。 | Upstairs, something fell with a crash. | `shake` `dim` |

### 第 26 關

#### 第 26 關・開場　最後的五分鐘　`c4-26a`

- **場景**：`c4` 雷雲塔｜19:00
- **站位**：左＝愛子、{HERO}｜右＝波波
- **演出**：寶箱裡錄音機：依娜的聲音「再五分鐘」。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 錄音機裡，是依娜的聲音：「再五分鐘就好。」 | It was a recording of Ena's voice. "Just five more minutes." |  |
| 02 | 波波 `h7` | 右 | `idle/sad` | `輕柔` | 本機錄的。一共錄了一百零八次。 | I recorded it. One hundred and eight times. |  |
| 03 | 愛子 `h5` | 左 | `lose/cry` | `顫抖` | 你每一次，都在旁邊陪她。 | You were by her side every single time. |  |
| 04 | 波波 `h7` | 右 | `idle/sad` | `輕柔` | 陪伴，沒有治療效果。數據顯示。 | Company has no healing effect. The data says so. |  |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 數據錯了！ | The data's wrong! |  |
| 06 | 旁白 | — | — | `平` | 金色的寶箱怪咬住錄音機，不肯還。 | A golden chest bit the recorder and wouldn't give it back. | `shake` |

### 第 27 關

#### 第 27 關・開場　黑色的墨水　`c4-27a`

- **場景**：`c4` 雷雲塔｜19:30
- **站位**：左＝亞瑟｜右＝安娜、{HERO}
- **演出**：從這裡開始敵人變成黑色，配樂變沉。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 樓上滴下來的……是墨水。黑色的。 | What's dripping from upstairs... is ink. Black ink. |  |
| 02 | 亞瑟 `h1` | 左 | `hurt/scared` | `顫抖` | 牆壁上寫滿了「錯」。 | The walls are covered in the word "wrong." |  |
| 03 | {HERO} `h0` | 右 | `idle/sad` | `輕柔` | 全部，都是她自己批改的？ | Did she mark all of it herself? |  |
| 04 | 旁白 | — | — | `平` | 墨水聚在一起，變成黑色的史萊姆。 | The ink gathered together and became black slime. | `shake` `fog` |

### 第 28 關

#### 第 28 關・開場　雷聲裡的名字　`c4-28a`

- **場景**：`c4` 雷雲塔｜20:00
- **站位**：左＝—｜右＝愛子
- **演出**：依娜把自己鎖起來。只有愛子敲門。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `attack/brave` | `急促` | 依娜！我帶飯糰來了！ | Ena! I brought rice balls! |  |
| 02 | 旁白 | — | — | `平` | 門裡面說：「不要進來。我還沒有算出來。」 | From behind the door came a voice. "Don't come in. I haven't solved it yet." |  |
| 03 | 愛子 `h5` | 右 | `idle/sad` | `輕柔` | 沒有算出來，也可以吃飯啊。 | You can still eat, even if you haven't solved it. |  |
| 04 | 旁白 | — | — | `平` | 黑色的蝙蝠從門縫湧出，像撕碎的考卷。 | Black bats burst from under the door like torn-up tests. | `shake` |

### 第 29 關

#### 第 29 關・開場　波波的請求　`c4-29a`

- **場景**：`c4` 雷雲塔｜20:30
- **站位**：左＝{HERO}、喵丸｜右＝波波
- **演出**：波波第一次說「拜託」。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `idle/serious` | `低沉` | 請求。喚醒製造者時，由本機說話。 | Request. When we wake my maker, let me do the talking. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 你要說什麼？ | What will you say? |  |
| 03 | 波波 `h7` | 右 | `idle/shy` | `輕柔` | 不合邏輯的話。 | Something illogical. |  |
| 04 | 喵丸 `h4` | 左 | `idle/normal` | `輕柔` | 難得，喵。 | That's rare, meow. |  |
| 05 | 旁白 | — | — | `平` | 黑色的小幽靈繞著門飄，一直重複：「不夠好。」 | Black ghosts circled the door, repeating, "Not good enough." | `shake` |
| 06 | 波波 `h7` | 右 | `attack/brave` | `急促` | ……拜託你們了。 | ...I'm counting on you. |  |

### 第 30 關（Boss）

#### 第 30 關・開場　第七號失敗品　`c4-30a`

- **場景**：`c4` 雷雲塔｜21:00
- **站位**：左＝波波、墮落・依娜｜右＝墮落・依娜、{HERO}
- **演出**：Boss：黑化的依娜本人。全章最難的牆。房間裡全是撕碎的紙。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・依娜 `h3!` | 右 | `idle/hollow` | `低沉` | 吵死了。……死線，要到了。 | Too loud. ...The deadline is almost here. | `fog` |
| 02 | 波波 `h7` | 左 | `idle/sad` | `輕柔` | 製造者。已經七天了。請睡覺。 | Maker. It has been seven days. Please sleep. |  |
| 03 | 墮落・依娜 `h3!` | 右 | `idle/corrupted` | `低沉` | 你只是第七號……失敗品！ | You're just number seven... another failure! | `red` |
| 04 | 波波 `h7` | 左 | `idle/hollow` | `無聲` | ………… | ...... |  |
| 05 | {HERO} `h0` | 右 | `attack/angry` | `急促` | 依娜！那句話，你自己不會信的！ | Ena! You don't even believe that yourself! |  |
| 06 | 墮落・依娜 `h3!` | 左 | `idle/corrupted` | `低沉` | 答案……就差一點！誰都不准吵我！ | The answer... I'm so close! Nobody bother me! |  |

#### 第 30 關・戰後　再五分鐘　`c4-30b`

- **場景**：`c4` 雷雲塔｜21:00
- **站位**：左＝{HERO}、波波｜右＝波波、依娜、愛子
- **演出**：喚醒詞 curiosity。波波播放錄音，依娜聽到自己的聲音。第一百零九段錄音是波波自己的。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `idle/serious` | `低沉` | 更正。我不是失敗品。你為我熬了七晚。 | Correction. I am not a failure. You stayed up seven nights for me. |  |
| 02 | 旁白 | — | — | `平` | 波波按下播放：「再五分鐘就好。」「再五分鐘……」 | B-07 pressed play. "Just five more minutes." "Five more minutes..." |  |
| 03 | 波波 `h7` | 右 | `attack/brave` | `急促` | 第一百零九段是我錄的。「這次，再陪你五分鐘。」 | Number one hundred nine is mine. "This time, I will stay five more minutes with you." |  |
| 04 | {HERO} `h0` | 左 | `attack/brave` | `急促` | Curiosity！好奇心！你不是為了考試才算的！ | Curiosity! You never did this for a grade! | `white` |
| 05 | 依娜 `h3` | 右 | `lose/cry` | `顫抖` | ……波波。你的 7，刻歪了，對不起。 | ...B-07. I carved your 7 crooked. I'm sorry. | `clear` |
| 06 | 波波 `h7` | 左 | `idle/shy` | `輕柔` | 拒絕更換。 | Replacement refused. |  |
| 07 | 愛子 `h5` | 右 | `win/happy` | `清脆` | 先吃飯糰。然後，睡覺！ | Rice balls first. Then sleep! |  |

### 第 31 關

#### 第 31 關・開場　答案是無解　`c4-31a`

- **場景**：`c4` 雷雲塔｜22:00
- **站位**：左＝{HERO}｜右＝依娜
- **演出**：依娜睡了一小時就起來，說出答案。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/sad` | `輕柔` | 其實三天前，我就算出來了。 | The truth is, I solved it three days ago. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 真的？答案是什麼？ | Really? What's the answer? |  |
| 03 | 依娜 `h3` | 右 | `idle/hollow` | `低沉` | 無解。霧，沒有辦法消滅。 | No solution. The fog can't be destroyed. |  |
| 04 | 旁白 | — | — | `平` | 房間安靜下來。只有黑色的毒菇，噗噗地冒出來。 | The room went silent. Only the black mushrooms kept popping up. | `shake` |

### 第 32 關

#### 第 32 關・開場　考第一名的人　`c4-32a`

- **場景**：`c4` 雷雲塔｜22:10
- **站位**：左＝{HERO}、安娜｜右＝依娜
- **演出**：依娜說害怕讓大家失望。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/sad` | `輕柔` | 大家都在等我。我是第一名，不能說不會。 | Everyone was waiting for me. I'm the top student. I can't say I don't know. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 可以啊！我每天都在說！ | Sure you can! I say it every day! |  |
| 03 | 依娜 `h3` | 右 | `idle/surprised` | `急促` | ……不會丟臉嗎？ | ...Isn't it embarrassing? |  |
| 04 | 安娜 `h2` | 左 | `idle/smug` | `清脆` | 這個人，臉皮特別厚。 | This one has very thick skin. |  |
| 05 | 旁白 | — | — | `平` | 黑色的獨眼怪盯著依娜，像在打分數。 | A black eye stared at Ena as if it were grading her. | `shake` |

### 第 33 關

#### 第 33 關・開場　換一個問題　`c4-33a`

- **場景**：`c4` 雷雲塔｜22:20
- **站位**：左＝{HERO}｜右＝依娜
- **演出**：好奇心回來：如果不是要消滅呢？

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 霧不能消滅，那可以做別的嗎？ | If we can't destroy the fog, can we do something else with it? |  |
| 02 | 依娜 `h3` | 右 | `idle/surprised` | `急促` | ……別的？ | ...Something else? |  |
| 03 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 像是，跟它講話？ | Like talk to it? |  |
| 04 | 依娜 `h3` | 右 | `idle/confused` | `輕柔` | 這種問題，考試從來沒有考過…… | That's never been on any test... |  |
| 05 | 旁白 | — | — | `平` | 黑色的骷髏兵敲敲黑板，要大家回座位坐好。 | A black skeleton tapped the board and told everyone to sit down. | `shake` |

### 第 34 關

#### 第 34 關・開場　無用雜訊　`c4-34a`

- **場景**：`c4` 雷雲塔｜22:30
- **站位**：左＝依娜｜右＝波波
- **演出**：波波打開加密檔案，霧碰到聲音就變薄。重大線索。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `idle/serious` | `低沉` | 本機有一份數據。名稱：無用雜訊。 | I have some data. File name: Useless Noise. |  |
| 02 | 波波 `h7` | 右 | `idle/shy` | `輕柔` | 內容：{HERO}說過的，每一句話。 | Contents: every word {HERO} has ever said. |  |
| 03 | 旁白 | — | — | `平` | 「先衝再說！」聲音一響，窗邊的霧就變薄了。 | "Charge first, talk later!" At the sound, the fog by the window thinned. | `white` |
| 04 | 依娜 `h3` | 左 | `idle/surprised` | `急促` | 霧……怕說出口的話？不，它是在聽！ | The fog... fears spoken words? No. It's listening! |  |
| 05 | 旁白 | — | — | `平` | 黑色的石巨人撞破牆壁，想搶走那個檔案。 | A black stone giant smashed the wall to steal the file. | `shake` |

### 第 35 關（Boss）

#### 第 35 關・開場　二十三項失誤　`c4-35a`

- **場景**：`c4` 雷雲塔｜22:40
- **站位**：左＝{HERO}、亞瑟、波波｜右＝波波、{HERO}
- **演出**：Boss：波波，切磋。考前總複習。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `idle/smug` | `清脆` | 前往塔頂之前，進行失誤總複習。共二十三項。 | Before we go up, a full review of your mistakes. Twenty-three items. |  |
| 02 | {HERO} `h0` | 左 | `idle/tired` | `低沉` | 現在？時間快到了耶！ | Now? We're almost out of time! |  |
| 03 | 波波 `h7` | 右 | `idle/normal` | `輕柔` | 第一項：鞋帶。第二項：鞋帶。 | Item one: shoelaces. Item two: shoelaces. |  |
| 04 | 亞瑟 `h1` | 左 | `win/happy` | `清脆` | 我可以幫忙出題。 | I'd be glad to help with the questions. |  |
| 05 | {HERO} `h0` | 右 | `attack/angry` | `急促` | 你們什麼時候變成同一國的！ | Since when are you two on the same side?! |  |
| 06 | 波波 `h7` | 左 | `attack/brave` | `急促` | 開始計時。請全力攻擊。 | Starting the timer. Please attack at full power. |  |

#### 第 35 關・戰後　只剩三項　`c4-35b`

- **場景**：`c4` 雷雲塔｜22:40
- **站位**：左＝{HERO}、安娜｜右＝波波
- **演出**：波波的評語。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `idle/surprised` | `急促` | 結果：剩餘失誤，三項。 | Result: three mistakes remaining. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 少了二十個！ | Twenty fewer! |  |
| 03 | 波波 `h7` | 右 | `idle/normal` | `輕柔` | 剩下的是，鞋帶、迷路、太大聲。 | Remaining: shoelaces, getting lost, being too loud. |  |
| 04 | 安娜 `h2` | 左 | `idle/smug` | `清脆` | 那三個治不好的。 | Those three are incurable. |  |
| 05 | 波波 `h7` | 右 | `idle/shy` | `輕柔` | 建議：不必修正。 | Recommendation: leave them as they are. |  |
| 06 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 波波，你剛剛說什麼？ | B-07, what did you just say? |  |
| 07 | 波波 `h7` | 右 | `idle/shy` | `輕柔` | 雜訊。 | Noise. |  |

### 第 36 關

#### 第 36 關・開場　倒著長的花　`c4-36a`

- **場景**：`c4` 雷雲塔｜22:50
- **站位**：左＝亞瑟｜右＝依娜、{HERO}
- **演出**：塔頂走廊，時間開始倒流。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/serious` | `低沉` | 時間正在倒流。花從大花，變回種子了。 | Time is running backwards. The flowers are turning back into seeds. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/surprised` | `急促` | 克洛又要，倒回今天早上？ | Is Chronos taking us back to this morning again? |  |
| 03 | {HERO} `h0` | 右 | `hurt/scared` | `顫抖` | 那剛剛的事，大家都會忘記？ | Then everyone will forget all this? |  |
| 04 | 旁白 | — | — | `平` | 黑色的食人花越變越小，卻越咬越兇。 | The black flower kept shrinking but bit harder and harder. | `shake` |

### 第 37 關

#### 第 37 關・開場　綁住時間的線　`c4-37a`

- **場景**：`c4` 雷雲塔｜23:00
- **站位**：左＝喵丸｜右＝依娜
- **演出**：蜘蛛絲綁住大鐘。依娜看懂了克洛的心意。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/sad` | `輕柔` | 教授每次都多給我五分鐘。我以為是疼我。 | The professor always gave me five more minutes. I thought it was kindness. |  |
| 02 | 依娜 `h3` | 右 | `idle/serious` | `低沉` | 不是。是不想讓十二點到。 | It wasn't. Chronos doesn't want midnight to come. |  |
| 03 | 喵丸 `h4` | 左 | `idle/serious` | `低沉` | 剪斷線，明天就會來，喵。 | Cut the threads and tomorrow will come, meow. |  |
| 04 | 旁白 | — | — | `平` | 黑色的蜘蛛爬滿鐘面，把線越拉越緊。 | Black spiders swarmed the clock and pulled the threads tight. | `shake` |

### 第 38 關

#### 第 38 關・開場　最後一頁　`c4-38a`

- **場景**：`c4` 雷雲塔｜23:10
- **站位**：左＝{HERO}、安娜｜右＝亞瑟、{HERO}
- **演出**：錯題本最後一頁：第九十九次。只有一句話，字跡是亞瑟的。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 最後一頁，不是我的字。 | The last page isn't my handwriting. |  |
| 02 | 亞瑟 `h1` | 右 | `idle/surprised` | `急促` | ……是我的。「第九十九次。{HERO}沒有回來。」 | ...It's mine. "Ninety-ninth time. {HERO} didn't come back." | `dim` |
| 03 | 安娜 `h2` | 左 | `hurt/scared` | `顫抖` | 沒有回來，是什麼意思？ | What do you mean, didn't come back? |  |
| 04 | {HERO} `h0` | 右 | `hurt/scared` | `無聲` | ………… | ...... |  |
| 05 | 旁白 | — | — | `平` | 黑色的鐵螯蟹夾住那一頁，想把它撕掉。 | A black crab grabbed the page to tear it out. | `shake` |

### 第 39 關

#### 第 39 關・開場　我不行　`c4-39a`

- **場景**：`c4` 雷雲塔｜23:20
- **站位**：左＝依娜｜右＝亞瑟、波波
- **演出**：大家都怕了。依娜小聲說出那句話，被霧聽到。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/sad` | `輕柔` | 如果往前走，會失去{HERO}…… | If going forward means losing {HERO}... |  |
| 02 | 依娜 `h3` | 左 | `hurt/scared` | `顫抖` | 我算不出來……怎麼救……我不行…… | I can't work out... how to save... I can't... | `fog` |
| 03 | 旁白 | — | — | `平` | 黑色的霧從依娜的影子裡，慢慢站了起來。 | Black fog slowly rose out of Ena's shadow. | `shake` |
| 04 | 波波 `h7` | 右 | `attack/brave` | `急促` | 製造者，退後！ | Maker, get back! |  |
| 05 | 旁白 | — | — | `平` | 黑色的殼蝸牛縮成一團，擋住了退路。 | A black snail curled into a ball and blocked the way back. |  |

### 第 40 關（Boss）

#### 第 40 關・開場　專挑第一名的怪物　`c4-40a`

- **場景**：`c4` 雷雲塔｜23:30
- **站位**：左＝依娜、{HERO}｜右＝我不行大王
- **演出**：Boss：新魔王「我不行」。長得像一張永遠不及格的考卷，對誰都很溫柔地打擊。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 我不行大王 `n11` | 右 | `idle/smug` | `清脆` | 你不行的。你自己也知道吧？ | You can't do it. You know that, don't you? | `fog` |
| 02 | 依娜 `h3` | 左 | `idle/hollow` | `低沉` | ……嗯。 | ...Yeah. |  |
| 03 | 我不行大王 `n11` | 右 | `win/happy` | `清脆` | 第一名最好吃了。最怕輸，所以最早放棄。 | Top students taste the best. They fear losing the most, so they quit the fastest. |  |
| 04 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 那你咬我啊！我每次都最後一名！ | Then bite me! I always come in last! |  |
| 05 | 我不行大王 `n11` | 右 | `idle/confused` | `輕柔` | ……你，沒有「怕輸」可以吃？ | ...You don't have any "fear of losing" for me to eat? |  |
| 06 | {HERO} `h0` | 左 | `idle/smug` | `清脆` | 輸過太多次，吃完了！ | I've lost so often, I used it all up! |  |

#### 第 40 關・戰後　還不行　`c4-40b`

- **場景**：`c4` 雷雲塔｜23:30
- **站位**：左＝依娜｜右＝我不行大王
- **演出**：打贏，但魔王留下一句刺。依娜自己多加一個字，反擊成功：還不行。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 我不行大王 `n11` | 右 | `idle/smug` | `清脆` | 就算贏我，十二點一到，還是會失去那個人。 | Even if you beat me, when midnight comes, you'll still lose that one. |  |
| 02 | 依娜 `h3` | 左 | `lose/cry` | `無聲` | ………… | ...... |  |
| 03 | 依娜 `h3` | 左 | `idle/serious` | `低沉` | ……我不行。 | ...I can't do it. |  |
| 04 | 我不行大王 `n11` | 右 | `win/happy` | `清脆` | 對嘛。 | There you go. |  |
| 05 | 依娜 `h3` | 左 | `attack/brave` | `急促` | 我「還」不行！ | I can't do it *yet*! | `white` |
| 06 | 旁白 | — | — | `平` | 魔王愣住，縮成一張小小的考卷。背面，是空白的。 | The King froze, then shrank to a little test paper. The back was blank. | `clear` |
| 07 | 依娜 `h3` | 左 | `win/happy` | `清脆` | 背面，可以重寫。 | We can use the back to try again. |  |

### 第 41 關

#### 第 41 關・開場　還沒寫的一頁　`c4-41a`

- **場景**：`c4` 雷雲塔｜23:35
- **站位**：左＝{HERO}、亞瑟｜右＝愛子
- **演出**：錯題本第一百頁是空白的。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 錯題本還有一頁！第一百頁，是空的！ | There's one more page! Page one hundred is blank! |  |
| 02 | 愛子 `h5` | 右 | `win/happy` | `清脆` | 空的，就是還沒有發生！ | Blank means it hasn't happened yet! |  |
| 03 | 亞瑟 `h1` | 左 | `attack/brave` | `急促` | 那這一頁，我們一起寫。 | Then let's write this page together. |  |
| 04 | 旁白 | — | — | `平` | 黑色的咬人書撲過來。它最愛吃空白頁。 | A black book lunged. Blank pages were its favorite. | `shake` |

### 第 42 關

#### 第 42 關・開場　一人說一句　`c4-42a`

- **場景**：`c4` 雷雲塔｜23:38
- **站位**：左＝亞瑟、{HERO}｜右＝安娜、喵丸
- **演出**：每個人對錯題本說一句話，約好不准一個人走。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 第一條。不准一個人走。 | Rule one. Nobody goes alone. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/serious` | `低沉` | 第二條。回頭的時候，一定有人在。 | Rule two. When you look back, someone will be there. |  |
| 03 | 喵丸 `h4` | 右 | `idle/normal` | `輕柔` | 第三條。要準時吃飯，喵。 | Rule three. Eat on time, meow. |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 這本變成大家的了！ | It's everybody's notebook now! |  |
| 05 | 旁白 | — | — | `平` | 黑色的破傘擋在樓梯口，把字淋得濕濕的。 | A black umbrella blocked the stairs and dripped all over the words. | `shake` |

### 第 43 關

#### 第 43 關・開場　熄燈時間　`c4-43a`

- **場景**：`c4` 雷雲塔｜23:41
- **站位**：左＝愛子｜右＝依娜
- **演出**：依娜關掉亮了七天的燈。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/normal` | `輕柔` | 這盞燈，亮了七天。我想把它關掉。 | This lamp's been on for seven days. I want to turn it off. |  |
| 02 | 愛子 `h5` | 左 | `idle/surprised` | `急促` | 可以嗎？ | Are you sure? |  |
| 03 | 依娜 `h3` | 右 | `win/happy` | `清脆` | 嗯。明天，再打開就好。 | Yeah. I can turn it back on tomorrow. |  |
| 04 | 旁白 | — | — | `平` | 燈熄了。黑色的燈籠怪，在黑暗裡睜開眼睛。 | The lamp went out. In the dark, a black lantern opened its eyes. | `shake` `dim` |

### 第 44 關

#### 第 44 關・開場　第一百次站起來　`c4-44a`

- **場景**：`c4` 雷雲塔｜23:44
- **站位**：左＝{HERO}｜右＝—
- **演出**：不倒翁第三次登場，數的是主角的次數。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 黑色的不倒翁擋在門口：「九十九次倒，幾次起？」 | A black daruma blocked the door. "Fall ninety-nine times, get up...?" |  |
| 02 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 一百次！ | One hundred! |  |
| 03 | 旁白 | — | — | `平` | 不倒翁點點頭。但是，它還是想打一場。 | The daruma nodded. But it still wanted a fight. | `shake` |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 我就知道你會這樣說！ | I knew you'd say that! |  |

### 第 45 關（Boss）

#### 第 45 關・開場　我出題，你答　`c4-45a`

- **場景**：`c4` 雷雲塔｜23:46
- **站位**：左＝{HERO}、依娜｜右＝依娜、波波
- **演出**：Boss：依娜，切磋。笑著打的考試。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/smug` | `清脆` | 塔頂之前，最後一次考試。我出題，你答。 | One last test before the top. I ask, you answer. |  |
| 02 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 答錯會怎樣？ | What if I get it wrong? |  |
| 03 | 依娜 `h3` | 右 | `win/happy` | `清脆` | 答錯，換我教你。再答一次。 | Then I'll teach you, and you try again. |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 這種考試，我喜歡！ | I like this kind of test! |  |
| 05 | 波波 `h7` | 右 | `idle/normal` | `輕柔` | 提醒：製造者的頭髮，還黏著飯粒。 | Reminder: my maker has rice in her hair. |  |
| 06 | 依娜 `h3` | 左 | `idle/shy` | `輕柔` | 開、開始！ | S-start! |  |

#### 第 45 關・戰後　一百分　`c4-45b`

- **場景**：`c4` 雷雲塔｜23:46
- **站位**：左＝{HERO}｜右＝依娜
- **演出**：考卷只寫一句評語。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | 我錯了好幾題…… | I missed a bunch... |  |
| 02 | 依娜 `h3` | 右 | `win/happy` | `清脆` | 錯的，你都再答了一次。所以……一百分。 | You tried every one of them again. So... perfect score. | `white` |
| 03 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 我人生第一個一百分！ | My first perfect score ever! |  |
| 04 | 依娜 `h3` | 右 | `idle/serious` | `低沉` | {HERO}，教授很怕。請你，好好跟教授說。 | {HERO}, the professor is scared. Please be gentle. |  |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 嗯！ | I will! |  |

### 第 46 關

#### 第 46 關・開場　往上的階梯　`c4-46a`

- **場景**：`c4` 雷雲塔｜23:48
- **站位**：左＝亞瑟｜右＝安娜
- **演出**：每一階都刻著日期，全是同一天。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | 每一階都刻著日期。全是今天。 | There's a date on every step. They're all today. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/sad` | `輕柔` | 九十九階。……克洛一個人，走了九十九次。 | Ninety-nine steps. ...Chronos climbed them alone, ninety-nine times. |  |
| 03 | 旁白 | — | — | `平` | 黑色的狐火照著階梯，一階一階往後退。 | Black foxfire lit the stairs as it backed away, step by step. | `shake` |

### 第 47 關

#### 第 47 關・開場　時間的尾巴　`c4-47a`

- **場景**：`c4` 雷雲塔｜23:50
- **站位**：左＝{HERO}｜右＝依娜、波波
- **演出**：長蛇首尾相接，像一個圓。要打斷它。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/serious` | `低沉` | 黑色的蛇，咬住自己的尾巴。這就是迴圈。 | A black snake biting its own tail. That's the loop. |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 它不餓嗎？ | Isn't it hungry? |  |
| 03 | 波波 `h7` | 右 | `idle/normal` | `輕柔` | 它已經吃了九十九次自己。 | It has eaten itself ninety-nine times. |  |
| 04 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 好可憐！快幫它鬆口！ | Poor thing! Let's make it let go! |  |

### 第 48 關

#### 第 48 關・開場　沒有送出去的禮物　`c4-48a`

- **場景**：`c4` 雷雲塔｜23:53
- **站位**：左＝喵丸｜右＝愛子
- **演出**：寶箱是克洛準備的「明天」：早餐約定、野餐墊。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `idle/surprised` | `急促` | 寶箱裡有野餐墊。還有好多張「明天的約定」。 | There's a picnic blanket in here. And lots of "plans for tomorrow." |  |
| 02 | 愛子 `h5` | 右 | `idle/sad` | `輕柔` | 「明天，跟大家吃早餐。」 | "Tomorrow, have breakfast with everyone." |  |
| 03 | 喵丸 `h4` | 左 | `idle/sad` | `輕柔` | 想要明天的，就是綁住明天的人，喵。 | The one who wants tomorrow most is the one tying it down, meow. |  |
| 04 | 旁白 | — | — | `平` | 黑色的寶箱闔上蓋子，不好意思讓人看到。 | The black chest snapped shut, too embarrassed to be seen. | `shake` |

### 第 49 關

#### 第 49 關・開場　塔頂的門　`c4-49a`

- **場景**：`c4` 雷雲塔｜23:56
- **站位**：左＝{HERO}｜右＝安娜、依娜
- **演出**：翠綠色的史萊姆，第一次出現的新顏色：明天的顏色。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | 這隻的顏色，沒看過。 | I've never seen one this color. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 筆記裡也沒有！是新的！ | It's not in my notes, either! It's new! |  |
| 03 | 依娜 `h3` | 右 | `win/happy` | `清脆` | 代表這裡，我們從來沒有走到過。 | That means we've never made it this far before. |  |
| 04 | 旁白 | — | — | `平` | 青綠色的史萊姆，開心地彈了起來。 | The teal slime bounced happily. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 第一百次，走吧！ | Attempt one hundred, let's go! |  |

### 第 50 關（Boss）

#### 第 50 關・開場　第一百次　`c4-50a`

- **場景**：`c4` 雷雲塔｜23:58
- **站位**：左＝{HERO}｜右＝克洛
- **演出**：完結 Boss：克洛，清醒，沒有黑化。塔頂星空，秒針聲。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 克洛 `h10` | 右 | `idle/normal` | `輕柔` | 你來了。……一秒不差。 | You're here. ...Right on the second. |  |
| 02 | {HERO} `h0` | 左 | `idle/serious` | `低沉` | 克洛。前面九十九次，我怎麼了？ | Chronos. What happened to me the other ninety-nine times? |  |
| 03 | 克洛 `h10` | 右 | `idle/sad` | `輕柔` | 你走到最深的地方，替大家擋下霧。然後，忘了我們。 | You went to the deepest place and took the fog for everyone. Then you forgot us. |  |
| 04 | 克洛 `h10` | 右 | `idle/sad` | `輕柔` | 所以，我把時間停在這裡。大家都在的最後一天。 | So I stopped time here. The last day we were all together. |  |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 可是這樣，永遠吃不到明天的早餐！ | But then we never get to eat tomorrow's breakfast! |  |
| 06 | 克洛 `h10` | 右 | `attack/brave` | `急促` | 那就贏過我。贏了，我就相信有明天。 | Then beat me. If you win, I'll believe in tomorrow. | `white` |

#### 第 50 關・戰後　十二點　`c4-50b`

- **場景**：`c4` 雷雲塔｜23:59
- **站位**：左＝{HERO}、克洛｜右＝克洛、亞瑟、{HERO}
- **演出**：秒針走到十二。靜音一拍，鐘聲，第一道陌生的日出。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 克洛 `h10` | 右 | `idle/tired` | `低沉` | ……輸了。這是，第一次。 | ...I lost. That's a first. | `clear` |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 這次不一樣喔。有筆記，還有大家！ | This time's different. We've got notes, and we've got everybody! |  |
| 03 | 亞瑟 `h1` | 右 | `attack/brave` | `急促` | 不准一個人走。寫在第一百頁了。 | Nobody goes alone. It's on page one hundred. |  |
| 04 | 克洛 `h10` | 左 | `hurt/scared` | `顫抖` | 還有十秒。我的手……不敢放開。 | Ten seconds left. My hand... won't let go. |  |
| 05 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 那一起放。三、二、一—— | Then let's do it together. Three, two, one-- |  |
| 06 | 旁白 | — | — | `平` | 時鐘，走過了十二點。 | The clock passed midnight. | `white` |
| 07 | 克洛 `h10` | 左 | `idle/surprised` | `急促` | ……遲到了。 | ...It's late. |  |
| 08 | 克洛 `h10` | 左 | `lose/cry` | `顫抖` | 真好。 | How wonderful. |  |

#### 第 50 關・章末動畫　第四章完結　`c4-50c`

- **場景**：`c4` 雷雲塔｜第 46 天・日出
- **站位**：左＝依娜、{HERO}、波波｜右＝克洛、依娜、{HERO}
- **演出**：整章第一次真正的早晨。野餐墊鋪在塔頂。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 塔頂鋪著野餐墊。太陽，第一次從這裡升起來。 | They spread the blanket on the tower top. For the first time, the sun rose there. |  |
| 02 | 克洛 `h10` | 右 | `win/happy` | `清脆` | 這個日出，我沒有看過。 | I've never seen this sunrise. |  |
| 03 | 依娜 `h3` | 左 | `win/happy` | `清脆` | 教授，早安。飯糰，鹹的跟更鹹的，選一個？ | Good morning, Professor. Rice balls. Salty or saltier? |  |
| 04 | 克洛 `h10` | 右 | `idle/surprised` | `急促` | 懷錶……動了。以後，我不能再倒回去了。 | My watch... it's ticking. I can't turn it back anymore. |  |
| 05 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 沒關係！那就一直往前！ | That's okay! Then we'll just keep going forward! |  |
| 06 | 依娜 `h3` | 右 | `idle/serious` | `低沉` | 霧會聽人說話。答案，一定在它的最深處。 | The fog listens to people. The answer must be at the very bottom of it. |  |
| 07 | 波波 `h7` | 左 | `idle/normal` | `輕柔` | 目的地：深淵殿。國王與洛倫的訊號，都在那裡。 | Destination: the Abyss Hall. The King's and Loren's signals are both there. |  |
| 08 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 先衝再說！……大家一起！ | Charge first, talk later! ...All together! |  |
| 09 | 旁白 | — | — | `平` | 第四章　完 | End of Chapter Four. | `dim` |
