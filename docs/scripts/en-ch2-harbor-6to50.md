# 英文版第二章・港灣城 第 6～50 關：接下一句歌詞的人

> 接在[第 1～5 關](en-ch2-harbor-1to5.md)後面。共 55 段、304 句，中英對照。
> 遊戲用資料：[data/vn-scenes-en-c2.json](data/vn-scenes-en-c2.json)｜Boss 表：[data/boss-table-en.json](data/boss-table-en.json)｜設定筆記：[settings-for-a.md](settings-for-a.md)

- [1. 這一章在演什麼](#1-這一章在演什麼)
- [2. Boss 表](#2-boss-表)
- [3. 伏筆對照](#3-伏筆對照)
- [4. 完整劇本](#4-完整劇本)

---

## 1. 這一章在演什麼

**一句話**：瑪莉亞唱歌擋霧，唱到忘了自己。大家試了一百種下一句，答案卻是主角隨口的一句安慰。

| 關卡 | 段落 | 發生什麼 |
|---|---|---|
| 6～10 | 找方法 | 用信請福德來融冰；發現「還差一艘」是老漁夫的小貝殼號 |
| 11～20 | 救芙蕾 | 小螃蟹偷梳子是想讓瑪莉亞休息；爐火加三種口味的糖，融化燈塔 |
| 21～30 | 第一次叫醒 | 渡海找到瑪莉亞，但她睡一覺就又忘了 |
| 31～40 | 谷底 | 寫了一百種下一句都不對，大家說了「隨便」，歌停、燈塔熄滅 |
| 41～50 | 完結 | 全鎮當燈塔。瑪莉亞自己想不起來，主角安慰她的話剛好就是下一句 |

**節奏**：普通關只有開場 3～6 句，很快就能開打；每 5 關的 Boss 才有開場加戰後。第 50 關多一段章末動畫。

## 2. Boss 表

| 關 | 類型 | 名牌 | 英文名牌 |
|---|---|---|---|
| 5 | 👤 霧影 | 霧影・芙蕾 | Shadow of Freya |
| 10 | 👤 霧影 | 霧影・瑪莉亞 | Shadow of Maria |
| 15 | 🔥 不打不相識 | 鐵螯蟹媽媽 | Mama Crab |
| 20 | 🌑 黑化 | 墮落・芙蕾 | Fallen Freya |
| 25 | 👤 霧影 | 霧影・亞歷山大 | Shadow of Alexander |
| 30 | 🌑 黑化 | 墮落・瑪莉亞 | Fallen Maria |
| 35 | 🤝 切磋 | 切磋・芙蕾 | Sparring: Freya |
| 40 | 👹 新魔王 | 隨便大王 | King Whatever |
| 45 | 👤 霧影 | 霧影・瑪莉亞 | Shadow of Maria |
| 50 | 🌑 黑化 | 墮落・瑪莉亞 | Fallen Maria |

**遊戲裡還沒有的角色**

| 代號 | 名字 | 英文 | 外型 |
|---|---|---|---|
| `n7` | 鐵螯蟹媽媽 | Mama Crab | 比船大，紅色，圍裙 |
| `n8` | 隨便大王 | King Whatever | 紫色、沒有固定形狀 |

## 3. 伏筆對照

| 埋在 | 收在 | 內容 |
|---|---|---|
| 第 4 關「還差一艘」 | 第 8、46、50 關 | 小貝殼號被壓住錨，最後一個回港 |
| 第 10 關聽不到的那句話 | 第 50 關 | 老漁夫當年說的，就是下一句歌詞 |
| 第 14 關偷梳子的小螃蟹 | 第 15、26 關 | 螃蟹媽媽欠一次人情，載大家過海 |
| 第 12 關 Hello | 第 41 關 | 會說話的鎮民，變成新的燈塔 |
| 第 25 關國王的購物清單 | 第五章第 4、9、10 關 | 十二顆雞蛋 |
| 第 18 關福德第一次寫信 | 第五章第 19 關 | 福德給洛倫的字條 |

---

## 4. 完整劇本

### 第 6 關

#### 第 6 關・開場　冰裡的公主　`c2-6a`

- **場景**：`c2` 港灣城｜第 15 天・清晨
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：塔頂。冰裡的芙蕾抱著燈，表情很平靜。螃蟹把樓梯當成自己家。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 塔頂的冰裡，芙蕾閉著眼睛，雙手抱著燈。 | Inside the ice at the top, Freya had her eyes closed and her arms around the lamp. |  |
| 02 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 芙蕾！聽得到嗎？這裡有三種口味的糖喔！ | Freya! Can you hear me? We've got candy! Three flavors! |  |
| 03 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 敲不破。只能用熱的，慢慢融化。 | We can't break it. We have to melt it, slowly. |  |
| 04 | 旁白 | — | — | `平` | 紅色的鐵螯蟹堵住樓梯，舉起了大剪刀。 | A red crab blocked the stairs and raised its giant claws. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 借過！我們要去找很熱很熱的東西！ | Coming through! We need something really, really hot! |  |

### 第 7 關

#### 第 7 關・開場　蝸牛郵差　`c2-7a`

- **場景**：`c2` 港灣城｜第 15 天・上午
- **站位**：左＝{HERO}｜右＝亞瑟、安娜
- **演出**：英文把平信叫做 snail mail，這裡真的由蝸牛送信。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | 最熱的火，就是師父的爐子。寫信給福德吧。 | The hottest fire is your master's furnace. Let's write to Ford. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 寄信！那個背著郵包的，是郵差嗎？ | A letter! Is that the mailman, with the bag? |  |
| 03 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 是蝸牛。所以才叫「snail mail」。 | It's a snail. That's why they call it "snail mail." |  |
| 04 | 旁白 | — | — | `平` | 紅色的殼蝸牛聞到信紙的味道，一口就想吃掉。 | The red snail sniffed the letter and tried to eat it in one bite. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 那是信！不是點心！ | That's a letter, not a snack! |  |

### 第 8 關

#### 第 8 關・開場　還沒回家的船　`c2-8a`

- **場景**：`c2` 港灣城｜第 15 天・下午
- **站位**：左＝{HERO}｜右＝安娜、亞瑟
- **演出**：燈塔日誌：每一行都打了勾，只有最後一行是空的。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 燈塔的日誌。每艘船回來，都會打一個勾。 | The lighthouse log. Every ship that comes home gets a check mark. |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 只有一艘沒有打勾。「小貝殼號」？ | Only one has no check mark. The "Little Shell"? |  |
| 03 | 亞瑟 `h1` | 右 | `idle/sad` | `輕柔` | 瑪莉亞說的「還差一艘」，就是它。 | That's the "one more boat" Maria was talking about. |  |
| 04 | 旁白 | — | — | `平` | 紅色的書怪從日誌裡鑽出來，不讓人翻到下一頁。 | A red book monster crawled out of the log and wouldn't let them turn the page. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 借看一下！我會還的！大概！ | Just let me look! I'll give it back! Probably! |  |

### 第 9 關

#### 第 9 關・開場　只有一位觀眾　`c2-9a`

- **場景**：`c2` 港灣城｜第 15 天・黃昏
- **站位**：左＝{HERO}、亞瑟｜右＝安娜、{HERO}
- **演出**：雨中舊海報，角落用鉛筆寫著觀眾人數。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 牆上有舊海報！「瑪莉亞，第一次演唱會」！ | An old poster! "Maria's First Concert"! |  |
| 02 | 安娜 `h2` | 右 | `idle/confused` | `輕柔` | 角落寫著：觀眾，一位。 | In the corner it says: audience, one. |  |
| 03 | 亞瑟 `h1` | 左 | `idle/surprised` | `急促` | 只有一個人來聽？ | Only one person came? |  |
| 04 | 旁白 | — | — | `平` | 紅色的破傘飛過來，想把海報捲走。 | A red umbrella flew in and tried to roll the poster away. | `shake` |
| 05 | {HERO} `h0` | 右 | `attack/angry` | `急促` | 不准拿！那一個人很重要的！ | Hands off! That one person matters! |  |

### 第 10 關（Boss）

#### 第 10 關・開場　躲在後台的歌姬　`c2-10a`

- **場景**：`c2` 港灣城｜第 15 夜
- **站位**：左＝{HERO}、墮落・瑪莉亞｜右＝墮落・瑪莉亞、安娜、{HERO}
- **演出**：Boss：瑪莉亞的霧影，是年輕、緊張的她。先可愛，再心疼。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 舊舞台的布幕後面，有人蹲著發抖。 | Behind the curtain of the old stage, someone was crouching and shaking. |  |
| 02 | 墮落・瑪莉亞 `h9!` | 右 | `idle/hollow` | `低沉` | 怎麼辦……外面，好多人…… | What do I do...? There are so many people out there... |  |
| 03 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 外面？外面只有我們三個啊。 | Out there? It's just the three of us. |  |
| 04 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 是霧影。是她第一次上台前的記憶。 | It's a fog shadow. Her memory from just before her first show. |  |
| 05 | 墮落・瑪莉亞 `h9!` | 左 | `idle/corrupted` | `低沉` | 我會忘詞的。不要……拉開布幕！ | I'll forget the words. Don't... open the curtain! | `red` |
| 06 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 忘詞有什麼好怕的！我每天都在忘！ | Forgetting isn't scary! I do it every day! |  |

#### 第 10 關・戰後　那位觀眾說的話　`c2-10b`

- **場景**：`c2` 港灣城｜第 15 夜
- **站位**：左＝{HERO}、安娜｜右＝瑪莉亞
- **演出**：影子往海上看。那位觀眾的話只有嘴型，沒有聲音。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 瑪莉亞 `h9` | 右 | `idle/sad` | `輕柔` | 那天，我真的忘詞了。唱到一半，全忘了。 | That day, I really did forget. Halfway through, it was all gone. | `clear` |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 然後呢？ | And then? |  |
| 03 | 瑪莉亞 `h9` | 右 | `win/happy` | `清脆` | 唯一的觀眾，是個老漁夫。他跟我說了一句話。 | My only listener was an old fisherman. He said something to me. |  |
| 04 | 旁白 | — | — | `平` | 影子的嘴巴動了動。那句話，沒有聲音。 | The shadow's lips moved. But the words made no sound. | `dim` |
| 05 | 瑪莉亞 `h9` | 右 | `idle/shy` | `輕柔` | 後來，我把那句話，唱成了歌。 | Later, I turned his words into a song. |  |
| 06 | 安娜 `h2` | 左 | `idle/surprised` | `急促` | 老漁夫的船叫什麼名字？ | What was the name of his boat? |  |
| 07 | 瑪莉亞 `h9` | 右 | `idle/sad` | `輕柔` | ……小貝殼號。 | ...The Little Shell. | `white` |
| 08 | 旁白 | — | — | `平` | 影子走回海邊。遠方的歌聲，停在同一句。 | The shadow walked back to the sea. Far away, the song stopped at the same line. |  |

### 第 11 關

#### 第 11 關・開場　騙人的燈　`c2-11a`

- **場景**：`c2` 港灣城｜第 16 天・凌晨
- **站位**：左＝安娜｜右＝亞瑟、{HERO}
- **演出**：海上飄著假的漁火，和真正的燈塔剛好反方向。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/serious` | `低沉` | 海上有燈。……不對，那邊是礁石。 | Lights on the water. ...No, those are rocks over there. |  |
| 02 | 安娜 `h2` | 左 | `idle/serious` | `低沉` | 有東西在騙船。跟著它走，就會撞上去。 | Something is tricking the ships. Follow it and you'll crash. |  |
| 03 | 旁白 | — | — | `平` | 紅色的燈籠怪排成一排，假裝是港口。 | Red lantern monsters lined up, pretending to be a harbor. | `shake` |
| 04 | {HERO} `h0` | 右 | `attack/angry` | `急促` | 騙迷路的人最過分了！我可是專家！ | Tricking lost people is the worst! And I'm an expert at being lost! |  |

### 第 12 關

#### 第 12 關・開場　第一個「你好」　`c2-12a`

- **場景**：`c2` 港灣城｜第 16 天・上午
- **站位**：左＝{HERO}｜右＝亞瑟
- **演出**：魚販學第一個字，整條街跟著練習。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 老闆，跟我念。Hello！ | Mister, repeat after me. Hello! |  |
| 02 | 旁白 | — | — | `平` | 魚販滿臉通紅：「忘記也沒……He……Hello！」 | The fishmonger turned red. "It's okay to... He... Hello!" | `white` |
| 03 | 亞瑟 `h1` | 右 | `win/happy` | `清脆` | 他說出來了！歌詞以外的第一個字！ | He said it! His first word outside the song! |  |
| 04 | 旁白 | — | — | `平` | 整條街都在練習，吵醒了紅色的不倒翁。 | The whole street started practicing and woke up a red daruma. | `shake` |
| 05 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 你也要學嗎？排隊喔！ | Want to learn, too? Get in line! |  |

### 第 13 關

#### 第 13 關・開場　不會熱的火　`c2-13a`

- **場景**：`c2` 港灣城｜第 16 天・下午
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：用狐火融冰失敗，冰反而更厚。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 狐火！也是火！抓一團去融冰！ | Foxfire! It's fire, too! Let's grab one and melt the ice! |  |
| 02 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 狐火是冷的。你有沒有在聽？ | Foxfire is cold. Are you even listening? |  |
| 03 | 旁白 | — | — | `平` | 冰沒有融化，還多結了一層。 | The ice didn't melt. It got one layer thicker. |  |
| 04 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | ……福德師父，拜託快一點。 | ...Master Ford, please hurry. |  |
| 05 | 旁白 | — | — | `平` | 紅色的狐火覺得被嫌棄，生氣了。 | The red foxfire felt insulted and got angry. | `shake` |

### 第 14 關

#### 第 14 關・開場　拿梳子的小螃蟹　`c2-14a`

- **場景**：`c2` 港灣城｜第 16 天・黃昏
- **站位**：左＝{HERO}、安娜｜右＝亞瑟、{HERO}
- **演出**：小螃蟹舉著梳子跑過整個市場，後面跟著長蛇。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 小螃蟹！你手上拿的，是梳子？ | Little crab! Is that a comb? |  |
| 02 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | 瑪莉亞的梳子。每次都是牠搬走的。 | Maria's comb. That crab is always taking it. |  |
| 03 | 安娜 `h2` | 左 | `idle/confused` | `輕柔` | 奇怪，牠一直往海的方向跑。像在叫誰來追。 | Strange. It keeps running to the sea, as if it wants someone to chase it. |  |
| 04 | 旁白 | — | — | `平` | 紅色的長蛇擋在中間，把小螃蟹圍住了。 | A long red snake cut in and circled the little crab. | `shake` |
| 05 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 小的快跑！大的我來！ | Run, little one! I'll take the big one! |  |

### 第 15 關（Boss）

#### 第 15 關・開場　鐵螯蟹媽媽　`c2-15a`

- **場景**：`c2` 港灣城｜第 16 夜
- **站位**：左＝{HERO}、亞瑟｜右＝鐵螯蟹媽媽
- **演出**：Boss：鐵螯蟹媽媽，不黑化。氣勢很嚇人，其實是找小孩的媽媽。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 海浪分開，一隻比船還大的螃蟹走上岸。 | The waves split, and a crab bigger than a ship walked ashore. | `shake` |
| 02 | 鐵螯蟹媽媽 `n7` | 右 | `attack/angry` | `急促` | 是誰，追我家小孩！ | Who's been chasing my child?! |  |
| 03 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 不是我！我是在保護牠！ | Not me! I was protecting your kid! |  |
| 04 | 鐵螯蟹媽媽 `n7` | 右 | `idle/serious` | `低沉` | 每個大人都這樣說！ | That's what every grown-up says! |  |
| 05 | 亞瑟 `h1` | 左 | `attack/brave` | `急促` | {HERO}，先擋下來，再好好解釋！ | {HERO}, let's hold her off first and explain later! |  |

#### 第 15 關・戰後　來追我啊　`c2-15b`

- **場景**：`c2` 港灣城｜第 16 夜
- **站位**：左＝安娜、鐵螯蟹媽媽｜右＝鐵螯蟹媽媽、{HERO}
- **演出**：媽媽的大剪刀輕輕拍小螃蟹。燈塔的光照在梳子上。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 鐵螯蟹媽媽 `n7` | 右 | `idle/surprised` | `急促` | 梳子？你又去搬瑪莉亞的東西？ | A comb? Were you taking Maria's things again? | `clear` |
| 02 | 旁白 | — | — | `平` | 小螃蟹舉高梳子，指著燈塔，又指著自己。 | The little crab held up the comb. It pointed at the lighthouse, then at itself. |  |
| 03 | 鐵螯蟹媽媽 `n7` | 右 | `idle/sad` | `輕柔` | 牠說，瑪莉亞只有來追牠的時候，才會休息。 | It says Maria only rests when she comes to chase it. |  |
| 04 | 安娜 `h2` | 左 | `idle/surprised` | `急促` | 所以是故意偷的。想讓她離開舞台。 | So it stole the comb on purpose. To get her off the stage. |  |
| 05 | {HERO} `h0` | 右 | `lose/cry` | `顫抖` | 你怎麼這麼好！ | You're such a good crab! |  |
| 06 | 鐵螯蟹媽媽 `n7` | 左 | `idle/shy` | `輕柔` | ……要過海的時候，喊我一聲。 | ...If you need to cross the sea, just call me. |  |

### 第 16 關

#### 第 16 關・開場　三種口味　`c2-16a`

- **場景**：`c2` 港灣城｜第 17 天・清晨
- **站位**：左＝{HERO}、亞瑟｜右＝安娜、{HERO}
- **演出**：寶箱藏了一百顆糖，盒子上寫「研究用」。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 燈塔地下室有寶箱！寫著「研究用」！ | There's a chest in the lighthouse basement! It says "For Research"! |  |
| 02 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 草莓、牛奶、薄荷。整箱都是糖。 | Strawberry, milk, mint. It's all candy. |  |
| 03 | 亞瑟 `h1` | 左 | `win/happy` | `清脆` | 芙蕾的寶物。融化她的時候，會用到。 | Freya's treasure. It'll help when we thaw her out. |  |
| 04 | 旁白 | — | — | `平` | 紅色的寶箱站起來，抱著糖果就跑。 | The red chest stood up, hugged the candy and ran. | `shake` |
| 05 | {HERO} `h0` | 右 | `attack/angry` | `急促` | 站住！那是公主的研究！ | Stop! That's the princess's research! |  |

### 第 17 關

#### 第 17 關・開場　消失的布丁　`c2-17a`

- **場景**：`c2` 港灣城｜第 17 天・上午
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：梅拉心虛。凶手其實不只一個。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 廚房的布丁不見了！第三層空的！ | The pudding is gone! The third shelf is empty! |  |
| 02 | 安娜 `h2` | 右 | `idle/smug` | `清脆` | 某人前天說過「來不及了」。 | Someone said "too late" the other day. |  |
| 03 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | 我只吃了一個！剩下的真的不是我！ | I only ate one! The rest really wasn't me! |  |
| 04 | 旁白 | — | — | `平` | 藍色的史萊姆打了個嗝，是焦糖的味道。 | A blue slime burped. It smelled like caramel. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 聞到了！兇手就是你！ | I smell it! You're the culprit! |  |

### 第 18 關

#### 第 18 關・開場　福德的回信　`c2-18a`

- **場景**：`c2` 港灣城｜第 17 天・下午
- **站位**：左＝{HERO}｜右＝亞瑟、安娜
- **演出**：回信上有燒焦的洞。蝙蝠想搶信。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `win/happy` | `清脆` | 回信到了。紙的邊邊，有點燒焦。 | A reply came. The edges are a little burnt. |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 「出發了。把棉花糖準備好。」就這樣？ | "On my way. Get the marshmallows ready." That's all? |  |
| 03 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 背面還有。「膝蓋很痛，會晚一點。」 | There's more on the back. "My knees hurt. I'll be late." |  |
| 04 | 旁白 | — | — | `平` | 藍色的蝙蝠飛下來，叼走了信。 | A blue bat swooped down and snatched the letter. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 還來！那是師父第一次寫信給我！ | Give it back! That's the first letter Master ever wrote me! |  |

### 第 19 關

#### 第 19 關・開場　帶著爐子來的人　`c2-19a`

- **場景**：`c2` 港灣城｜第 17 天・黃昏
- **站位**：左＝{HERO}｜右＝福德
- **演出**：福德背著整座小爐子上坡，小幽靈圍上來吹火。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 福德 `h11` | 右 | `win/happy` | `清脆` | 想當年啊，老夫背著爐子，能跑著上山！ | Back in my day, I could run up a hill with this furnace! |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 師父！你把整個爐子都搬來了？ | Master! You brought the whole furnace? |  |
| 03 | 福德 `h11` | 右 | `idle/smug` | `清脆` | 哼。老友的朋友被凍住，當然要用好火。 | Hmph. A friend of a friend is frozen. She deserves good fire. |  |
| 04 | 旁白 | — | — | `平` | 藍色的小幽靈圍過來，想把爐火吹熄。 | Blue ghosts gathered around and tried to blow out the fire. | `shake` |
| 05 | 福德 `h11` | 右 | `attack/angry` | `急促` | 誰敢吹老夫的火！徒弟，上！ | Who dares blow on my fire? Apprentice, go! |  |

### 第 20 關（Boss）

#### 第 20 關・開場　不准融化我　`c2-20a`

- **場景**：`c2` 港灣城｜第 17 夜
- **站位**：左＝{HERO}、福德｜右＝墮落・芙蕾
- **演出**：Boss：黑化的芙蕾本人。冰從裡面裂開，芙蕾仍然緊抱著燈。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 爐火照著塔頂。冰裂開了，紅色的眼睛張開。 | The furnace lit up the tower. The ice cracked, and red eyes opened. | `shake` |
| 02 | 墮落・芙蕾 `h6!` | 右 | `idle/corrupted` | `低沉` | 是誰……把火帶進來的。 | Who... brought fire in here? | `red` |
| 03 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 芙蕾！你可以放手了！ | Freya! You can let go now! |  |
| 04 | 墮落・芙蕾 `h6!` | 右 | `idle/corrupted` | `低沉` | 放手，燈就會熄。船就會迷路。 | If I let go, the light goes out. The ships will be lost. |  |
| 05 | 福德 `h11` | 左 | `idle/serious` | `低沉` | 小姑娘，火不會跑掉。老夫替你顧著。 | Young lady, the fire isn't going anywhere. I'll watch it for you. |  |
| 06 | 墮落・芙蕾 `h6!` | 右 | `idle/corrupted` | `低沉` | 我不需要……溫暖。 | I don't need... warmth. | `fog` |
| 07 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 騙人！你口袋裡有三種口味的糖！ | Liar! You've got three flavors of candy in your pocket! |  |

#### 第 20 關・戰後　溫暖　`c2-20b`

- **場景**：`c2` 港灣城｜第 17 夜
- **站位**：左＝{HERO}、福德、亞瑟｜右＝芙蕾
- **演出**：喚醒詞 warmth。燈塔的光第一次轉動，但還沒有閃。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `attack/brave` | `急促` | Warmth！溫暖！你明明最喜歡了！ | Warmth! You know you love it! | `white` |
| 02 | 芙蕾 `h6` | 右 | `idle/surprised` | `急促` | ……好吵。冰都被你吵融了。 | ...So loud. You melted the ice with your voice. | `clear` |
| 03 | 福德 `h11` | 左 | `win/happy` | `清脆` | 來，棉花糖。烤兩串的。 | Here. Marshmallows. Two sticks. |  |
| 04 | 芙蕾 `h6` | 右 | `idle/shy` | `輕柔` | 才不是因為好吃。是、是手太冷了。 | It's not because it's good. My hands are just cold. |  |
| 05 | 亞瑟 `h1` | 左 | `idle/normal` | `輕柔` | 芙蕾，瑪莉亞唱的那首歌，下一句是什麼？ | Freya, what's the next line of Maria's song? |  |
| 06 | 芙蕾 `h6` | 右 | `idle/sad` | `輕柔` | ……我只負責和聲。那一句，她從來不讓我唱。 | ...I only sing harmony. She never let me sing that line. |  |
| 07 | 旁白 | — | — | `平` | 燈塔的光慢慢轉了起來。歌聲，還是停在那裡。 | The light began to turn. But the song still stopped at the same place. |  |

### 第 21 關

#### 第 21 關・開場　站了幾天的人　`c2-21a`

- **場景**：`c2` 港灣城｜第 18 天・清晨
- **站位**：左＝{HERO}｜右＝芙蕾
- **演出**：芙蕾一邊吃糖一邊講最難過的事。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 芙蕾 `h6` | 右 | `idle/serious` | `低沉` | 她在海中央的舞台，已經唱了十八天。 | She's been singing on the stage at sea for eighteen days. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 十八天！中間沒有睡覺？ | Eighteen days! Without any sleep? |  |
| 03 | 芙蕾 `h6` | 右 | `idle/sad` | `輕柔` | 歌一停，霧就會上岸。所以她不敢停。 | If the song stops, the fog comes ashore. So she can't stop. |  |
| 04 | 旁白 | — | — | `平` | 碼頭冒出藍色的毒菇，把霧越吐越濃。 | Blue mushrooms popped up on the dock, breathing out thick fog. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 那我們快點！去叫她下班！ | Then let's hurry and tell her she can go home! |  |

### 第 22 關

#### 第 22 關・開場　挑雞蛋的影子　`c2-22a`

- **場景**：`c2` 港灣城｜第 18 天・上午
- **站位**：左＝{HERO}、亞瑟｜右＝安娜
- **演出**：市場謠言：每天早上都有個戴王冠的人來挑雞蛋。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/confused` | `輕柔` | 魚販說，每天早上都有人來挑雞蛋。 | The fishmonger says someone comes every morning to choose eggs. |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 很正常啊？ | Sounds normal to me? |  |
| 03 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 戴著王冠。挑完又放回去，挑了十天。 | Wearing a crown. Picks them up, puts them back. For ten days. |  |
| 04 | 亞瑟 `h1` | 左 | `idle/surprised` | `急促` | 王冠……不會吧？ | A crown...? It can't be. |  |
| 05 | 旁白 | — | — | `平` | 藍色的獨眼怪從蛋籃裡瞪了出來。 | A blue eye glared out from the egg basket. | `shake` |

### 第 23 關

#### 第 23 關・開場　水手們的口令　`c2-23a`

- **場景**：`c2` 港灣城｜第 18 天・下午
- **站位**：左＝{HERO}｜右＝芙蕾
- **演出**：水手想起工作號子，骷髏兵也跟著划。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 水手們想起來了：「一、二，用力拉！」 | The sailors remembered. "One, two, heave!" | `white` |
| 02 | 芙蕾 `h6` | 右 | `idle/smug` | `清脆` | 吵死了。……不過，有精神就好。 | So noisy. ...But I'm glad they have energy. |  |
| 03 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 芙蕾，你剛剛是不是笑了？ | Freya, did you just smile? |  |
| 04 | 芙蕾 `h6` | 右 | `idle/shy` | `輕柔` | 才沒有。是海風，把臉吹歪了。 | I did not. The sea wind bent my face. |  |
| 05 | 旁白 | — | — | `平` | 藍色的骷髏水手也想划船，拿起了槳。 | Blue skeleton sailors wanted to row, too, and grabbed the oars. | `shake` |

### 第 24 關

#### 第 24 關・開場　往舞台的路　`c2-24a`

- **場景**：`c2` 港灣城｜第 18 天・黃昏
- **站位**：左＝{HERO}｜右＝亞瑟、安娜
- **演出**：堤防盡頭可以看到海中央的小舞台，亮著一點藍光。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | 看到了。海中央，有一座小舞台。 | There it is. A small stage in the middle of the sea. |  |
| 02 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 瑪莉亞！我們來了！聽得到嗎！ | Maria! We're here! Can you hear us? |  |
| 03 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 隔著一片海。再大聲也沒用。 | There's a whole sea in between. Yelling won't help. |  |
| 04 | 旁白 | — | — | `平` | 藍色的石巨人從海裡站起來，擋住了去路。 | A blue stone giant rose from the sea and blocked the way. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 誰說沒用的！至少叫醒了一個！ | Who says it won't help? I woke somebody up! |  |

### 第 25 關（Boss）

#### 第 25 關・開場　國王的購物清單　`c2-25a`

- **場景**：`c2` 港灣城｜第 19 天・清晨
- **站位**：左＝{HERO}、墮落・亞歷山大｜右＝墮落・亞歷山大、亞瑟、安娜
- **演出**：Boss：亞歷山大的霧影。氣勢威嚴，手上拿著雞蛋。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・亞歷山大 `h8!` | 右 | `idle/hollow` | `低沉` | 這顆……太小。這顆……有裂縫。 | This one... too small. This one... cracked. | `fog` |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 國王陛下？你在買菜？ | Your Majesty? Are you grocery shopping? |  |
| 03 | 亞瑟 `h1` | 右 | `idle/serious` | `低沉` | 是影子。陛下的本人，應該在別的地方。 | It's a shadow. The real king must be somewhere else. |  |
| 04 | 墮落・亞歷山大 `h8!` | 左 | `idle/corrupted` | `低沉` | 朕的雞蛋……誰都不准碰！ | My eggs... Nobody touches them! | `red` |
| 05 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 好嚴肅的表情。好不嚴肅的台詞。 | Such a serious face. Such an unserious line. |  |
| 06 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 陛下，對不起！雞蛋先借放旁邊！ | Sorry, Your Majesty! Let's put the eggs down first! |  |

#### 第 25 關・戰後　十二顆，不要破　`c2-25b`

- **場景**：`c2` 港灣城｜第 19 天・清晨
- **站位**：左＝安娜、亞瑟｜右＝亞歷山大
- **演出**：清單最後一行是王后的字。接日文版第三章的國王。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞歷山大 `h8` | 右 | `idle/surprised` | `急促` | ……朕，剛剛在做什麼？ | ...What was I just doing? | `clear` |
| 02 | 安娜 `h2` | 左 | `idle/normal` | `輕柔` | 挑雞蛋。挑了十天。 | Choosing eggs. For ten days. |  |
| 03 | 亞歷山大 `h8` | 右 | `idle/shy` | `輕柔` | 咳。王后交代，要十二顆，一顆都不能破。 | Ahem. The queen asked for twelve. Not one may be broken. |  |
| 04 | 亞瑟 `h1` | 左 | `idle/confused` | `輕柔` | 陛下，您的本人在哪裡？ | Your Majesty, where is the real you? |  |
| 05 | 亞歷山大 `h8` | 右 | `idle/serious` | `低沉` | 往下走了。王國的字掉在下面，朕得撿回來。 | Going down. My kingdom's words fell below. I must pick them up. |  |
| 06 | 亞歷山大 `h8` | 右 | `idle/sad` | `輕柔` | 走之前，本來想先把雞蛋買好的。 | I just wanted to buy the eggs before I left. |  |
| 07 | 旁白 | — | — | `平` | 影子把清單折好，向著地底的方向走遠了。 | The shadow folded the list and walked away, toward the deep. | `white` |

### 第 26 關

#### 第 26 關・開場　過海的約定　`c2-26a`

- **場景**：`c2` 港灣城｜第 19 天・上午
- **站位**：左＝{HERO}、芙蕾｜右＝鐵螯蟹媽媽
- **演出**：大家大喊，螃蟹媽媽從海裡浮上來當渡船。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 螃蟹媽媽！我們要過海！ | Mama Crab! We need to cross the sea! |  |
| 02 | 鐵螯蟹媽媽 `n7` | 右 | `win/happy` | `清脆` | 坐穩了。不准在我背上吃東西。 | Hold tight. No eating on my back. |  |
| 03 | 芙蕾 `h6` | 左 | `idle/shy` | `輕柔` | ……糖果也不行？ | ...Not even candy? |  |
| 04 | 鐵螯蟹媽媽 `n7` | 右 | `idle/tired` | `低沉` | 糖果可以。 | Candy is fine. |  |
| 05 | 旁白 | — | — | `平` | 藍色的海花張開大嘴，從浪裡跳了出來。 | Blue sea flowers opened their mouths and leapt from the waves. | `shake` |

### 第 27 關

#### 第 27 關・開場　破掉的樂譜　`c2-27a`

- **場景**：`c2` 港灣城｜第 19 天・下午
- **站位**：左＝芙蕾｜右＝安娜、{HERO}
- **演出**：五線譜變成蜘蛛網，音符黏在上面。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | 前面有蜘蛛網。五條線……是樂譜？ | There's a web ahead. Five lines... Is that sheet music? |  |
| 02 | 芙蕾 `h6` | 左 | `idle/serious` | `低沉` | 是她寫的歌。只有最後一行，是空白的。 | It's her song. Only the last line is blank. |  |
| 03 | {HERO} `h0` | 右 | `idle/confused` | `輕柔` | 被霧吃掉了？ | Did the fog eat it? |  |
| 04 | 芙蕾 `h6` | 左 | `idle/confused` | `輕柔` | 不。是從一開始，就沒有寫上去。 | No. It was never written down in the first place. |  |
| 05 | 旁白 | — | — | `平` | 藍色的蜘蛛撥動琴弦，把音符全彈向大家。 | The blue spider plucked its strings and shot the notes at everyone. | `shake` |

### 第 28 關

#### 第 28 關・開場　螃蟹的家族會議　`c2-28a`

- **場景**：`c2` 港灣城｜第 19 天・黃昏
- **站位**：左＝{HERO}、亞瑟｜右＝鐵螯蟹媽媽
- **演出**：一群藍色親戚擋路，螃蟹媽媽一臉尷尬。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 鐵螯蟹媽媽 `n7` | 右 | `idle/shy` | `輕柔` | 前面那群，是我先生那邊的親戚。 | Those ones up ahead are from my husband's side. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 那太好了！請他們讓路？ | Great! Can you ask them to move? |  |
| 03 | 鐵螯蟹媽媽 `n7` | 右 | `idle/tired` | `低沉` | 三年沒說話了。你們自己打吧。 | We haven't spoken in three years. You'd better fight them. |  |
| 04 | 旁白 | — | — | `平` | 藍色的鐵螯蟹一起舉手，沒有一隻肯讓路。 | The blue crabs all raised their claws. Not one would move. | `shake` |
| 05 | 亞瑟 `h1` | 左 | `idle/confused` | `輕柔` | 過年，一定很辛苦吧…… | New Year must be hard for you... |  |

### 第 29 關

#### 第 29 關・開場　不敢去見她　`c2-29a`

- **場景**：`c2` 港灣城｜第 19 夜
- **站位**：左＝安娜、{HERO}｜右＝芙蕾
- **演出**：舞台前一晚。芙蕾第一次說出害怕。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 芙蕾 `h6` | 右 | `idle/sad` | `輕柔` | 我昨天練了和聲。一百次。 | I practiced the harmony yesterday. A hundred times. |  |
| 02 | 安娜 `h2` | 左 | `idle/confused` | `輕柔` | 你在怕什麼？ | What are you afraid of? |  |
| 03 | 芙蕾 `h6` | 右 | `idle/shy` | `輕柔` | 怕她看著我，問：「你是誰？」 | That she'll look at me and ask, "Who are you?" |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 那就再介紹一次！我每天都在自我介紹！ | Then introduce yourself again! I do it every day! |  |
| 05 | 旁白 | — | — | `平` | 藍色的殼蝸牛慢慢爬上舞台，想搶先占位子。 | A blue snail crept onto the stage to grab the best spot. | `shake` |

### 第 30 關（Boss）

#### 第 30 關・開場　沒有觀眾的舞台　`c2-30a`

- **場景**：`c2` 港灣城｜第 20 夜
- **站位**：左＝芙蕾｜右＝墮落・瑪莉亞、{HERO}
- **演出**：Boss：黑化的瑪莉亞。歌聲很美，眼睛沒有焦點。舞台上只有一支貝殼麥克風。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・瑪莉亞 `h9!` | 右 | `idle/hollow` | `低沉` | ♪忘記也沒關係……忘記也沒關係…… | It's okay to forget... It's okay to forget... | `fog` |
| 02 | 芙蕾 `h6` | 左 | `attack/brave` | `急促` | 瑪莉亞！我來唱和聲了！ | Maria! I'm here to sing harmony! |  |
| 03 | 墮落・瑪莉亞 `h9!` | 右 | `idle/hollow` | `低沉` | 你是……誰？ | Who... are you? |  |
| 04 | 芙蕾 `h6` | 左 | `idle/sad` | `無聲` | ………… | ...... |  |
| 05 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 芙蕾，再介紹一次！ | Freya, tell her again! |  |
| 06 | 芙蕾 `h6` | 左 | `attack/brave` | `急促` | 我是芙蕾！每年過年，都被你抓去唱歌的芙蕾！ | I'm Freya! The one you drag into singing every New Year! |  |
| 07 | 墮落・瑪莉亞 `h9!` | 右 | `idle/corrupted` | `低沉` | 不要停下來……不能停下來！ | Don't stop... I can't stop! | `red` |

#### 第 30 關・戰後　只醒一個晚上　`c2-30b`

- **場景**：`c2` 港灣城｜第 20 夜到隔天
- **站位**：左＝{HERO}、芙蕾｜右＝瑪莉亞
- **演出**：先溫暖，再重重落下。最後一句是整章最痛的地方。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `attack/brave` | `急促` | Melody！旋律！你的歌，大家都還記得！ | Melody! Everyone still remembers your song! | `white` |
| 02 | 瑪莉亞 `h9` | 右 | `idle/surprised` | `急促` | ……芙蕾？你怎麼哭了？ | ...Freya? Why are you crying? | `clear` |
| 03 | 芙蕾 `h6` | 左 | `lose/cry` | `顫抖` | 我才沒有哭。是海水。 | I'm not crying. It's seawater. |  |
| 04 | 瑪莉亞 `h9` | 右 | `idle/sad` | `輕柔` | 對不起。我一睡著，就會再忘記。 | I'm sorry. Once I fall asleep, I'll forget again. |  |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 睡吧！我們明天再叫醒你一次！ | Go to sleep! We'll wake you up again tomorrow! |  |
| 06 | 旁白 | — | — | `平` | 那天晚上，歌聲第一次停了。大家都睡得很好。 | That night, the song stopped for the first time. Everyone slept well. | `dim` |
| 07 | 旁白 | — | — | `平` | 早上，瑪莉亞張開眼睛。 | In the morning, Maria opened her eyes. |  |
| 08 | 瑪莉亞 `h9` | 右 | `idle/confused` | `輕柔` | 請問……你們是誰？ | Excuse me... Who are you? |  |

### 第 31 關

#### 第 31 關・開場　一百種下一句　`c2-31a`

- **場景**：`c2` 港灣城｜第 21 天・上午
- **站位**：左＝{HERO}｜右＝安娜、芙蕾
- **演出**：大家坐成一圈寫歌詞，越寫越離譜。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 歌沒有唱完，她就醒不久。把下一句找出來。 | She won't stay awake until the song is finished. We need the next line. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 第一種！「忘記也沒關係，冰箱有布丁」！ | Number one! "It's okay to forget, there's pudding in the fridge"! |  |
| 03 | 芙蕾 `h6` | 右 | `idle/tired` | `低沉` | 已經沒有了。你吃的。 | There isn't any. You ate it. |  |
| 04 | 旁白 | — | — | `平` | 藍色的書怪聽到有人寫字，搶著要吃。 | A blue book heard writing and rushed over to eat it. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 先寫九十九句給你選！不要搶！ | We'll write ninety-nine more! Don't grab! |  |

### 第 32 關

#### 第 32 關・開場　第二十三種　`c2-32a`

- **場景**：`c2` 港灣城｜第 21 天・下午
- **站位**：左＝安娜｜右＝亞瑟
- **演出**：亞瑟寫得很認真，安娜邊聽邊臉紅。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/shy` | `輕柔` | 忘記也沒關係，我會幫你記住。 | It's okay to forget, I'll remember for you. |  |
| 02 | 安娜 `h2` | 左 | `idle/surprised` | `急促` | ……這句，不錯。你在對誰說？ | ...Not bad. Who are you saying that to? |  |
| 03 | 亞瑟 `h1` | 右 | `hurt/scared` | `顫抖` | 歌、歌詞！是歌詞！ | L-lyrics! They're just lyrics! |  |
| 04 | 旁白 | — | — | `平` | 瑪莉亞搖搖頭。還差一點點，不是這句。 | Maria shook her head. So close, but not that one. |  |
| 05 | 旁白 | — | — | `平` | 藍色的破傘開開關關，像是在笑他們。 | A blue umbrella opened and closed, as if it were laughing at them. | `shake` |

### 第 33 關

#### 第 33 關・開場　寫給明天的自己　`c2-33a`

- **場景**：`c2` 港灣城｜第 21 夜
- **站位**：左＝{HERO}、芙蕾｜右＝瑪莉亞
- **演出**：瑪莉亞睡前在手心寫字，隔天看不懂。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 瑪莉亞 `h9` | 右 | `idle/normal` | `輕柔` | 我睡前，把今天的事寫在手上了。 | I wrote down today on my hand before bed. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 「大聲的那個人，是朋友。」是在說我！ | "The loud one is a friend." That's me! |  |
| 03 | 瑪莉亞 `h9` | 右 | `win/happy` | `清脆` | 「冷冷的那個人，是家人。」 | "The cold one is family." |  |
| 04 | 芙蕾 `h6` | 左 | `idle/shy` | `輕柔` | ……誰准你寫的。字還那麼醜。 | ...Who said you could write that? In such messy handwriting. |  |
| 05 | 旁白 | — | — | `平` | 藍色的燈籠飄過來，想把手上的字照到褪色。 | A blue lantern floated over, trying to fade the words on her hand. | `shake` |

### 第 34 關

#### 第 34 關・開場　唱和聲的訣竅　`c2-34a`

- **場景**：`c2` 港灣城｜第 22 天・上午
- **站位**：左＝{HERO}｜右＝芙蕾
- **演出**：主角學和聲，不倒翁被震倒又站起來。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 芙蕾 `h6` | 右 | `idle/serious` | `低沉` | 和聲，不是比誰大聲。是讓對方不孤單。 | Harmony isn't about being loud. It's about not leaving her alone. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 懂了！啊——————！ | Got it! Aaaaaaaah! |  |
| 03 | 芙蕾 `h6` | 右 | `idle/tired` | `低沉` | 你沒有懂。 | You did not get it. |  |
| 04 | 旁白 | — | — | `平` | 藍色的不倒翁被震倒，又氣呼呼地站起來。 | The sound knocked over a blue daruma. It stood back up, furious. | `shake` |
| 05 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | 它有站起來耶。所以算是好聽吧？ | It stood back up. So that means I'm good, right? |  |

### 第 35 關（Boss）

#### 第 35 關・開場　和聲特訓　`c2-35a`

- **場景**：`c2` 港灣城｜第 22 天・黃昏
- **站位**：左＝{HERO}｜右＝芙蕾
- **演出**：Boss：清醒的芙蕾，友誼切磋。沒有黑化，全程輕鬆。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 芙蕾 `h6` | 右 | `idle/smug` | `清脆` | 拿起劍。唱錯一個音，我就凍一根頭髮。 | Take your sword. For every wrong note, I freeze one hair. |  |
| 02 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 那我會禿頭的！ | I'll go bald! |  |
| 03 | 芙蕾 `h6` | 右 | `idle/serious` | `低沉` | 她明天又會忘記我。我得唱得更好才行。 | She'll forget me again tomorrow. I have to sing better. |  |
| 04 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 好！那我陪你練到最後一根！ | Okay! Then I'll practice with you down to my last hair! |  |

#### 第 35 關・戰後　走音也沒關係　`c2-35b`

- **場景**：`c2` 港灣城｜第 22 天・黃昏
- **站位**：左＝{HERO}｜右＝芙蕾
- **演出**：芙蕾真的笑出聲。這是她整章第一次大笑。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 啦～啦～啦——咳！ | La~ la~ laaa--ack! |  |
| 02 | 芙蕾 `h6` | 右 | `win/happy` | `清脆` | 噗……哈哈哈！哪有人和聲會咳嗽！ | Pfft... Ahaha! Who coughs in the middle of harmony? |  |
| 03 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 你笑了！這次不是海風！ | You laughed! That wasn't the wind this time! |  |
| 04 | 芙蕾 `h6` | 右 | `idle/shy` | `輕柔` | ……走音也沒關係。你在旁邊，就很吵。 | ...It's fine if you're off-key. At least it's never quiet with you around. |  |
| 05 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 這是稱讚嗎？ | Is that a compliment? |  |
| 06 | 芙蕾 `h6` | 右 | `idle/smug` | `清脆` | 自己想。 | Figure it out yourself. |  |

### 第 36 關

#### 第 36 關・開場　第五十七種　`c2-36a`

- **場景**：`c2` 港灣城｜第 23 天・上午
- **站位**：左＝亞瑟｜右＝安娜、{HERO}
- **演出**：大家開始累了，句子越來越短。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 第五十七種。「忘記也沒關係，隨便」。不對。 | Number fifty-seven. "It's okay to forget, whatever." No. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/tired` | `低沉` | 瑪莉亞今天，又忘了三次。 | Maria forgot us three more times today. |  |
| 03 | {HERO} `h0` | 右 | `idle/sad` | `輕柔` | 她每次問「你是誰」，我都有點想哭。 | Every time she asks "Who are you?" I kind of want to cry. |  |
| 04 | 旁白 | — | — | `平` | 藍色的狐火圍過來，把寫好的紙燒掉一半。 | Blue foxfire closed in and burned half of their papers. | `shake` |

### 第 37 關

#### 第 37 關・開場　排隊的人　`c2-37a`

- **場景**：`c2` 港灣城｜第 23 天・下午
- **站位**：左＝{HERO}｜右＝亞瑟、安娜
- **演出**：居民每個人都送來一句歌詞，隊伍跟長蛇一樣長。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `win/happy` | `清脆` | 鎮上的人都來了。每個人都寫了一句。 | The whole town came. Everyone wrote a line. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 隊伍好長！最後面那個……身體也好長！ | The line is so long! And the last one... is so long, too! |  |
| 03 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 那是蛇。 | That's a snake. |  |
| 04 | 旁白 | — | — | `平` | 藍色的長蛇吐出舌頭。它也想插隊。 | The blue snake stuck out its tongue. It wanted to cut in line. | `shake` |

### 第 38 關

#### 第 38 關・開場　第九十九種　`c2-38a`

- **場景**：`c2` 港灣城｜第 23 天・黃昏
- **站位**：左＝{HERO}｜右＝芙蕾
- **演出**：寶箱裡有張紙，寫著「隨便寫」。第一次聽到大王的聲音。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/tired` | `低沉` | 第九十九種……寶箱裡，會不會有答案？ | Number ninety-nine... Maybe the answer's in this chest? |  |
| 02 | 旁白 | — | — | `平` | 裡面只有一張紙：「隨便寫就好啦。」 | Inside was one note. "Just write whatever." | `fog` |
| 03 | 芙蕾 `h6` | 右 | `idle/serious` | `低沉` | 這不是我們寫的。是誰放的？ | None of us wrote that. Who put it there? |  |
| 04 | 旁白 | — | — | `平` | 藍色的寶箱張開嘴，發出懶洋洋的笑聲。 | The blue chest opened its mouth and gave a lazy laugh. | `shake` |

### 第 39 關

#### 第 39 關・開場　第一百種　`c2-39a`

- **場景**：`c2` 港灣城｜第 24 夜
- **站位**：左＝芙蕾、{HERO}｜右＝安娜、亞瑟
- **演出**：最累的一晚。主角說出「隨便」。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 第一百種，也不對。 | Number one hundred. Wrong, too. |  |
| 02 | 芙蕾 `h6` | 左 | `idle/tired` | `低沉` | 晚餐要吃什麼？ | What do you want for dinner? |  |
| 03 | 亞瑟 `h1` | 右 | `idle/tired` | `低沉` | 都可以。 | Anything. |  |
| 04 | {HERO} `h0` | 左 | `idle/tired` | `低沉` | 隨便…… | Whatever... | `fog` |
| 05 | 旁白 | — | — | `平` | 霧從每個人的嘴邊冒出來，變成紫色的史萊姆。 | Fog slipped from everyone's lips and turned into purple slime. | `shake` |
| 06 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 糟糕！我們剛剛，說了什麼？ | Oh no! What did we just say? |  |

### 第 40 關（Boss）

#### 第 40 關・開場　隨便大王　`c2-40a`

- **場景**：`c2` 港灣城｜第 24 夜
- **站位**：左＝{HERO}、芙蕾｜右＝隨便大王
- **演出**：Boss：新魔王「隨便」。像一團沒有形狀的史萊姆，每句話換一個樣子。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 隨便大王 `n8` | 右 | `idle/smug` | `清脆` | 吃什麼？隨便。唱什麼？隨便。 | What to eat? Whatever. What to sing? Whatever. | `fog` |
| 02 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 你就是在寶箱裡塞紙條的人！ | You're the one who put that note in the chest! |  |
| 03 | 隨便大王 `n8` | 右 | `win/happy` | `清脆` | 下一句是什麼，根本沒差嘛。 | What's the difference what the next line is? |  |
| 04 | 芙蕾 `h6` | 左 | `attack/angry` | `急促` | 有差！那是她最重要的一句話！ | There is a difference! It's the most important line she has! |  |
| 05 | 隨便大王 `n8` | 右 | `idle/smug` | `清脆` | 那是哪一句？你也不知道嘛。隨便啦。 | So which line is it? You don't know either. Whatever. |  |
| 06 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 不隨便！我們一定會找到「那一句」！ | Not whatever! We're going to find *that* one! |  |

#### 第 40 關・戰後　歌停了　`c2-40b`

- **場景**：`c2` 港灣城｜第 24 夜
- **站位**：左＝墮落・瑪莉亞、亞瑟｜右＝隨便大王、芙蕾
- **演出**：打贏了，瑪莉亞卻唱不下去。燈塔熄滅，全黑三秒。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 隨便大王 `n8` | 右 | `idle/tired` | `低沉` | 輸了啊……隨便。反正，她也累了。 | I lost... Whatever. She's tired, too, anyway. |  |
| 02 | 墮落・瑪莉亞 `h9!` | 左 | `idle/hollow` | `低沉` | 忘記……也沒…… | It's okay... to... |  |
| 03 | 旁白 | — | — | `平` | 歌聲停了。這一次，連那一句也沒有了。 | The song stopped. This time, even that one line was gone. | `fog` |
| 04 | 芙蕾 `h6` | 右 | `hurt/scared` | `顫抖` | 瑪莉亞！不要睡！看著我！ | Maria! Don't sleep! Look at me! |  |
| 05 | 旁白 | — | — | `平` | 燈塔的光，熄了。 | The lighthouse went dark. | `lights` |
| 06 | 亞瑟 `h1` | 左 | `idle/serious` | `低沉` | 霧要上岸了。快把大家帶到高處！ | The fog is coming ashore. Get everyone to high ground! |  |

### 第 41 關

#### 第 41 關・開場　熄掉的燈塔　`c2-41a`

- **場景**：`c2` 港灣城｜第 25 天・凌晨
- **站位**：左＝{HERO}｜右＝亞瑟
- **演出**：全暗。居民一盞一盞點起自己的燈。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 什麼都看不見……我連手在哪都不知道。 | I can't see a thing... I don't even know where my hands are. |  |
| 02 | 旁白 | — | — | `平` | 一個窗戶亮了。然後是第二個，第三個。 | One window lit up. Then a second. Then a third. | `white` |
| 03 | 亞瑟 `h1` | 右 | `idle/surprised` | `急促` | 是鎮上的人。他們把家裡的燈都拿出來了。 | It's the townspeople. They've brought out every lamp they have. |  |
| 04 | 旁白 | — | — | `平` | 紫色的蝙蝠撲向燈火，想把它們一盞盞吹熄。 | Purple bats dove at the lights to blow them out one by one. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 大家替她唱！換我們當燈塔！ | Let's sing for her! It's our turn to be the lighthouse! |  |

### 第 42 關

#### 第 42 關・開場　海上的回答　`c2-42a`

- **場景**：`c2` 港灣城｜第 25 天・清晨
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：霧裡傳來微弱的聲音，跟岸上的歌對唱。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 岸上的人一起唱：「忘記也沒關係——」 | The whole shore sang together. "It's okay to forget..." |  |
| 02 | 旁白 | — | — | `平` | 海上，有個很老的聲音，輕輕跟著哼。 | Out at sea, a very old voice hummed along. |  |
| 03 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | 有人在回應！霧裡面有船！ | Someone's answering! There's a boat in the fog! |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 是小貝殼號！ | It's the Little Shell! |  |
| 05 | 旁白 | — | — | `平` | 紫色的小幽靈飄過來，用哭聲蓋過了歌聲。 | Purple ghosts drifted in and covered the song with their crying. | `shake` |

### 第 43 關

#### 第 43 關・開場　往海裡走的人　`c2-43a`

- **場景**：`c2` 港灣城｜第 25 天・上午
- **站位**：左＝安娜、{HERO}｜右＝芙蕾、亞瑟
- **演出**：瑪莉亞自己往海裡走，像在找船。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 芙蕾 `h6` | 右 | `hurt/scared` | `顫抖` | 瑪莉亞不見了！床是空的！ | Maria's gone! Her bed is empty! |  |
| 02 | 安娜 `h2` | 左 | `idle/serious` | `低沉` | 腳印往海邊去了。她在找那艘船。 | Her footprints lead to the sea. She's looking for that boat. |  |
| 03 | 亞瑟 `h1` | 右 | `idle/surprised` | `急促` | 什麼都忘了，還是記得要找它？ | She's forgotten everything, but she still remembers to look for it? |  |
| 04 | 旁白 | — | — | `平` | 沙灘上長滿紫色的毒菇，把腳印蓋住了。 | Purple mushrooms sprouted all over the beach and covered the footprints. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 讓開！那是她回家的路！ | Out of the way! Those are her way home! |  |

### 第 44 關

#### 第 44 關・開場　看著你的眼睛　`c2-44a`

- **場景**：`c2` 港灣城｜第 25 天・黃昏
- **站位**：左＝{HERO}｜右＝芙蕾
- **演出**：獨眼怪一直盯著舞台，它其實是歌迷。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 這隻獨眼怪，一直盯著舞台。 | This eye keeps staring at the stage. |  |
| 02 | 芙蕾 `h6` | 右 | `idle/normal` | `輕柔` | 牠每天都來。從第一天，就坐在那裡。 | It comes every day. It's been sitting there since day one. |  |
| 03 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 是歌迷！ | It's a fan! |  |
| 04 | 旁白 | — | — | `平` | 紫色的獨眼怪流下眼淚，不准任何人上台。 | The purple eye shed a tear and wouldn't let anyone on stage. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 我們不是要搶！是要讓她再唱一次！ | We're not taking her away! We want her to sing again! |  |

### 第 45 關（Boss）

#### 第 45 關・開場　守夜的人　`c2-45a`

- **場景**：`c2` 港灣城｜第 25 夜
- **站位**：左＝{HERO}、芙蕾｜右＝墮落・瑪莉亞
- **演出**：Boss：瑪莉亞的霧影，每晚一個人守夜的記憶。安靜、不兇。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・瑪莉亞 `h9!` | 右 | `idle/hollow` | `低沉` | 第一天，忘了歌名。第二天，忘了朋友。 | The first day, I forgot the title. The second day, my friends. | `fog` |
| 02 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 你……一直都知道自己會忘記？ | You knew... all along that you'd forget? |  |
| 03 | 墮落・瑪莉亞 `h9!` | 右 | `idle/hollow` | `低沉` | 知道。但是船還沒有全部回來。 | I knew. But the boats weren't all home yet. |  |
| 04 | 芙蕾 `h6` | 左 | `lose/cry` | `顫抖` | 為什麼不叫我們！ | Why didn't you call us?! |  |
| 05 | 墮落・瑪莉亞 `h9!` | 右 | `idle/corrupted` | `低沉` | 我一個人……就好。 | I can do it... alone. | `red` |
| 06 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 大家都愛講這句！我聽膩了！ | Everybody loves that line! I'm sick of it! |  |

#### 第 45 關・戰後　沒有寫下來的那一句　`c2-45b`

- **場景**：`c2` 港灣城｜第 25 夜
- **站位**：左＝芙蕾、{HERO}｜右＝瑪莉亞
- **演出**：解釋樂譜為什麼空白。貝殼麥克風特寫。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 瑪莉亞 `h9` | 右 | `idle/sad` | `輕柔` | 最後一句，我故意沒有寫下來。 | I left the last line blank on purpose. | `clear` |
| 02 | 芙蕾 `h6` | 左 | `idle/surprised` | `急促` | 為什麼？ | Why? |  |
| 03 | 瑪莉亞 `h9` | 右 | `idle/shy` | `輕柔` | 那是老漁夫說的話。不是我的。 | Those are the old fisherman's words. They're not mine. |  |
| 04 | 瑪莉亞 `h9` | 右 | `idle/sad` | `輕柔` | 我想等他回來，再問他一次，能不能唱。 | I wanted to wait for him and ask him if I could sing them. |  |
| 05 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 所以你在等的，不只是船。 | So you weren't only waiting for the boat. |  |
| 06 | 旁白 | — | — | `平` | 影子把貝殼放在{HERO}手上，走向海中央。 | The shadow placed a shell in {HERO}'s hand and walked out to sea. | `white` |

### 第 46 關

#### 第 46 關・開場　骷髏水手歸隊　`c2-46a`

- **場景**：`c2` 港灣城｜第 26 天・清晨
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：先嚇一跳，再發現骷髏只是打工的。喜劇。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | 骷髏水手的帽子上，寫著「小貝殼號」！ | The hat on that skeleton sailor says "Little Shell"! |  |
| 02 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 該不會……老漁夫已經…… | Don't tell me... the old fisherman is... |  |
| 03 | 旁白 | — | — | `平` | 骷髏搖搖頭，拿出名片：「打工的。」 | The skeleton shook its head and held out a card. "Part-timer." |  |
| 04 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 嚇死我了！ | You scared me to death! |  |
| 05 | 旁白 | — | — | `平` | 紫色的骷髏兵聳聳肩。上班時間，還是要打一場。 | The purple skeleton shrugged. It was still on the clock, so they had to fight. | `shake` |

### 第 47 關

#### 第 47 關・開場　沉在海底的錨　`c2-47a`

- **場景**：`c2` 港灣城｜第 26 天・上午
- **站位**：左＝安娜｜右＝亞瑟、{HERO}
- **演出**：小貝殼號的錨被石巨人壓住，所以回不來。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/serious` | `低沉` | 找到原因了。船的錨，被石巨人壓著。 | Found the reason. A stone giant is sitting on the anchor. |  |
| 02 | 安娜 `h2` | 左 | `idle/normal` | `輕柔` | 所以十幾天來，它只能停在霧裡。 | So it's been stuck in the fog all this time. |  |
| 03 | {HERO} `h0` | 右 | `idle/sad` | `輕柔` | 他一直聽得到歌。只是回不來。 | He could hear the song all along. He just couldn't get back. |  |
| 04 | 旁白 | — | — | `平` | 紫色的石巨人打了個呵欠，不想起來。 | The purple stone giant yawned. It didn't want to get up. | `shake` |
| 05 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 起床！有人在等你屁股下面的東西！ | Get up! Somebody's waiting for what's under your butt! |  |

### 第 48 關

#### 第 48 關・開場　獻給歌姬的花　`c2-48a`

- **場景**：`c2` 港灣城｜第 26 天・下午
- **站位**：左＝{HERO}｜右＝亞瑟、安娜
- **演出**：送花籃變成食人花，喜劇。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `win/happy` | `清脆` | 鎮上的人送了花籃，祝演出成功。 | The townspeople sent flowers for the show. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 好香！這朵還會動耶！ | They smell great! And this one's moving! |  |
| 03 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 退後。那朵在流口水。 | Step back. That one's drooling. |  |
| 04 | 旁白 | — | — | `平` | 紫色的食人花張開嘴，把整個花籃吃掉了。 | The purple flower opened its mouth and swallowed the whole basket. | `shake` |
| 05 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 花吃花！ | A flower-eating flower! |  |

### 第 49 關

#### 第 49 關・開場　開演前一晚　`c2-49a`

- **場景**：`c2` 港灣城｜第 26 夜
- **站位**：左＝{HERO}｜右＝安娜、芙蕾
- **演出**：全鎮彩排。主角承認沒準備好歌詞。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 明天，全鎮一起唱。下一句呢？ | Tomorrow, the whole town sings. What about the next line? |  |
| 02 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | 還沒想到。 | Haven't got one. |  |
| 03 | 芙蕾 `h6` | 右 | `idle/tired` | `低沉` | 什麼？ | What? |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 可是我想通了！不用我想，問她就好！ | But I figured it out! I don't have to think of it. We just ask her! |  |
| 05 | 旁白 | — | — | `平` | 紫色的蜘蛛爬過樂譜。最後一行，還是空的。 | A purple spider crawled over the score. The last line was still blank. | `shake` |

### 第 50 關（Boss）

#### 第 50 關・開場　合唱決戰　`c2-50a`

- **場景**：`c2` 港灣城｜第 27 天・黃昏
- **站位**：左＝芙蕾、墮落・瑪莉亞｜右＝墮落・瑪莉亞、亞瑟、{HERO}
- **演出**：完結 Boss：瑪莉亞。全鎮的燈排在岸上，像一片觀眾席。配樂從無聲開始，一個一個聲部加進來。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 海中央的舞台。岸上，全鎮的燈都亮著。 | The stage at sea. On the shore, every lamp in town was lit. |  |
| 02 | 墮落・瑪莉亞 `h9!` | 右 | `idle/hollow` | `低沉` | 好安靜。……為什麼，我站在這裡？ | So quiet. ...Why am I standing here? |  |
| 03 | 芙蕾 `h6` | 左 | `attack/brave` | `急促` | 因為你在等人！我是芙蕾，你的家人！ | Because you're waiting for someone! I'm Freya. Your family! |  |
| 04 | 亞瑟 `h1` | 右 | `attack/brave` | `急促` | 我是亞瑟！我的影子，聽你唱了十幾天！ | I'm Arthur! My shadow listened to you for days and days! |  |
| 05 | 墮落・瑪莉亞 `h9!` | 左 | `idle/corrupted` | `低沉` | 不要過來……我會忘記你們的！ | Stay back... I'll forget you all! | `red` |
| 06 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 那就忘啊！我們會一直自我介紹！ | Then forget! We'll just keep introducing ourselves! |  |
| 07 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 大家，一起唱！預備——！ | Everybody, sing! Ready--! | `petal` |

#### 第 50 關・戰後　下一句　`c2-50b`

- **場景**：`c2` 港灣城｜第 27 天・黃昏
- **站位**：左＝{HERO}｜右＝墮落・瑪莉亞、瑪莉亞
- **演出**：整章答案。主角說出那句話時，海浪聲全部停下來。瑪莉亞先愣住，再笑，再唱。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・瑪莉亞 `h9!` | 右 | `idle/hollow` | `低沉` | ♪忘記也沒關係……忘記也…… | It's okay to forget... It's okay... | `fog` |
| 02 | 瑪莉亞 `h9` | 右 | `lose/cry` | `顫抖` | ……對不起。我還是，想不起來。 | ...I'm sorry. I still can't remember. | `clear` |
| 03 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 忘記也沒關係啊。再記一次就好了！ | It's okay to forget. Just learn it one more time! |  |
| 04 | 旁白 | — | — | `平` | 海浪停了。所有人都轉過頭來。 | The waves stopped. Everyone turned around. | `white` |
| 05 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 咦？我說錯什麼了嗎？ | Huh? Did I say something wrong? |  |
| 06 | 瑪莉亞 `h9` | 右 | `idle/surprised` | `急促` | ……就是這一句。 | ...That's it. That's the line. |  |
| 07 | 旁白 | — | — | `平` | 海上，很老的聲音笑了：「丫頭，終於想起來啦。」 | From the sea came an old man's laugh. "There you go, lass. You remembered." |  |
| 08 | 瑪莉亞 `h9` | 右 | `win/happy` | `清脆` | ♪忘記也沒關係，再記一次就好—— | It's okay to forget, just learn it one more time-- | `petal` |
| 09 | 旁白 | — | — | `平` | 全鎮一起唱。燈塔閃了一下。又閃了一下。 | The whole town sang. The lighthouse blinked. Then it blinked again. | `lights` |

#### 第 50 關・章末動畫　第二章完結　`c2-50c`

- **場景**：`c2` 港灣城｜第 28 天・早晨
- **站位**：左＝芙蕾、瑪莉亞、{HERO}｜右＝瑪莉亞、亞瑟、芙蕾
- **演出**：船隊回港，日誌打上最後一個勾。結尾接櫻花山。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 小貝殼號靠岸了。日誌上，打了最後一個勾。 | The Little Shell came home. The log got its last check mark. |  |
| 02 | 瑪莉亞 `h9` | 右 | `idle/shy` | `輕柔` | 爺爺，這一句，可以讓我唱嗎？ | Grandpa, may I sing your line? |  |
| 03 | 旁白 | — | — | `平` | 老漁夫說：「早就是你的了。我第一次就聽哭啦。」 | The old fisherman said, "It's been yours all along. I cried the first time." |  |
| 04 | 瑪莉亞 `h9` | 右 | `win/happy` | `清脆` | 這句話，好適合寫成歌。 | That would make a lovely song. |  |
| 05 | 芙蕾 `h6` | 左 | `idle/shy` | `輕柔` | ……這次的和聲，我要唱大聲一點。 | ...This time, I'm singing my harmony louder. |  |
| 06 | 亞瑟 `h1` | 右 | `idle/surprised` | `急促` | 風裡有花瓣。可是，停在半空不動了。 | There are petals in the wind. But they've stopped in midair. |  |
| 07 | 瑪莉亞 `h9` | 左 | `idle/serious` | `低沉` | 是櫻花山。愛子和喵丸，很久沒有消息了。 | From Mt. Sakura. We haven't heard from Aiko and Nekomaru in ages. |  |
| 08 | 芙蕾 `h6` | 右 | `idle/serious` | `低沉` | 山上的點心鋪也沒消息。立刻出發。 | Nor from the sweet shop up there. We leave at once. |  |
| 09 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 先衝再說！……啊，螃蟹借我騎一下！ | Charge first, talk later! ...Oh, Mama Crab, can we get a ride? |  |
| 10 | 旁白 | — | — | `平` | 第二章　完 | End of Chapter Two. | `dim` |
