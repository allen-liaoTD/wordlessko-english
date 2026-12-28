# 英文版第二章・港灣城 第 1～5 關：一直亮著的燈塔

> **語言切換**：中文 → 英文 → 雙語，並記住選擇。**主角**：`{HERO}`，沒取名顯示「梅拉」。
> 接在現在遊戲裡的第二章序幕《沒有歌的港口》（`c2`）後面。同一段時間的日文版：[jp-ch2-forest-1to5.md](jp-ch2-forest-1to5.md)
> 可以直接接進遊戲的資料：[data/vn-scenes-en-c2.json](data/vn-scenes-en-c2.json)

- [1. 這五關在演什麼](#1-這五關在演什麼)
- [2. 跟日文版的串聯](#2-跟日文版的串聯)
- [3. 完整劇本](#3-完整劇本)
- [4. 接進遊戲時要注意](#4-接進遊戲時要注意)

---

## 1. 這五關在演什麼

**一句話**：以為燈塔壞了，其實是有人用自己凍住光，不讓它暗下來。

| 關 | 發生什麼 | 解開或丟出的問題 |
|---|---|---|
| 1 | 整個港口只有一句歌詞在重播。藍色影子下班了 | 影子回到亞瑟腳下 |
| 2 | 居民只剩那句歌詞能說。主角亂接，霧變多 | 下一句不能亂接 |
| **3** | **反轉：冰是從裡面長出來的，有人在抱住光** | 那個人是誰？ |
| 4 | 小船被放開也不走。唱歌的人說「還差一艘」 | 最後一艘船是誰？（留到後面） |
| **5** 👤 芙蕾霧影 | 半夜在廚房偷吃布丁的影子 | 解開一半：芙蕾凍在塔頂，她會唱和聲 |

**直接從港灣城開始玩也看得懂**：這裡只提到「大家在找唱歌的人」，不說前一章的 Boss 是誰。

## 2. 跟日文版的串聯

| 這裡 | 日文版 |
|---|---|
| 第 1 關：愛子的紙條「藍色的騎士會來陪我」 | 迷霧森林整章，就是那一晚 |
| 第 4 關：亞瑟沒睡飽，頭盔上有花瓣 | 迷霧森林第 5 關最後，花瓣留在頭盔上 |
| 第 5 關：布丁在第三層 | 第一章第 11 關，芙蕾凍住之前交代的 |

亞瑟自己完全不記得，因為走過霧路的事會變得像夢。只有兩服都玩的人知道。

---

## 3. 完整劇本

### 第 1 關

#### 第 1 關・開場　不會閃的燈塔　`c2-1a`

- **場景**：`c2` 港灣城｜第 14 天・清晨
- **站位**：左＝瑪莉亞（剪影）、安娜、{HERO}｜右＝{HERO}、亞瑟
- **演出**：歌聲每唱完一句就跳回開頭，像壞掉的唱片。燈塔的光完全不轉、不閃。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 港口到了。燈塔亮著，一秒都沒有閃。 | They reached the harbor. The lighthouse shone without a single blink. |  |
| 02 | 瑪莉亞（剪影） `h9?` | 左 | `idle/sad` | `輕柔` | ♪忘記也沒關係……忘記也沒關係…… | It's okay to forget... It's okay to forget... |  |
| 03 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 有人在唱歌！……咦，怎麼一直重來？ | Someone's singing! ...Huh? Why does it keep starting over? |  |
| 04 | 安娜 `h2` | 左 | `idle/confused` | `低沉` | 同一句。剛剛是第四十次。 | The same line. That was the fortieth time. |  |
| 05 | 亞瑟 `h1` | 右 | `idle/sad` | `低沉` | 船都不敢靠岸。大家在等下一句。 | The ships are afraid to dock. Everyone's waiting for the next line. |  |
| 06 | 旁白 | — | — | `平` | 紅色的骷髏水手爬上碼頭，張開空空的嘴。 | Red skeleton sailors climbed onto the dock and opened their empty mouths. | `shake` |
| 07 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 不會唱就別擋路！我們要去找唱歌的人！ | If you can't sing, move! We're looking for the singer! |  |

#### 第 1 關・戰後　影子下班了　`c2-1b`

- **場景**：`c2` 港灣城｜第 14 天・清晨
- **站位**：左＝{HERO}、亞瑟｜右＝亞瑟、安娜、{HERO}
- **演出**：影子站姿筆直，腳邊有一圈乾掉的海水，看得出站了很多天。紙條上有布丁痕跡。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 碼頭盡頭，藍色的影子舉著盾，站得筆直。 | At the end of the dock, a blue shadow stood tall, its shield raised. |  |
| 02 | 亞瑟 `h1` | 右 | `idle/happy` | `輕柔` | 辛苦了。換我來站吧。 | Good work. I'll take it from here. |  |
| 03 | 旁白 | — | — | `平` | 影子敬了個禮，走回亞瑟腳下，留下一張紙條。 | The shadow saluted, stepped back under Arthur's feet, and left a note behind. | `white` |
| 04 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 「我去找春天的種子。藍色的騎士會來陪我。愛子」 | "Gone to find the seed of spring. The blue knight will come with me. --Aiko" |  |
| 05 | 安娜 `h2` | 右 | `idle/surprised` | `低沉` | 昨晚寫的。藍色的騎士……是亞瑟？ | She wrote it last night. The blue knight... Arthur? |  |
| 06 | 亞瑟 `h1` | 左 | `idle/confused` | `輕柔` | 可是，我昨晚都在睡覺啊。 | But I was asleep all night. |  |
| 07 | {HERO} `h0` | 右 | `lose/shy` | `輕柔` | 下面還有。「布丁不可以吃。」……來不及了。 | There's more. "Don't eat the pudding." ...Too late. |  |

### 第 2 關

#### 第 2 關・開場　只剩一句話的人　`c2-2a`

- **場景**：`c2` 港灣城｜第 14 天・上午
- **站位**：左＝{HERO}、亞瑟｜右＝安娜
- **演出**：市場明明很熱鬧，卻只有同一句歌聲此起彼落。先好笑，再發毛。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 市場裡擠滿了人。每個人，都哼著同一句。 | The market was packed. Everyone was humming the same line. |  |
| 02 | {HERO} `h0` | 左 | `idle/happy` | `清脆` | 不好意思，請問燈塔怎麼走？ | Excuse me, how do we get to the lighthouse? |  |
| 03 | 旁白 | — | — | `平` | 魚販張開嘴：「忘記也沒關係……」就停住了。 | The fishmonger opened his mouth. "It's okay to forget..." Then he stopped. |  |
| 04 | 安娜 `h2` | 右 | `idle/scared` | `低沉` | 不是不想回答。是只剩這一句能說了。 | He's not ignoring us. It's the only line he has left. |  |
| 05 | 亞瑟 `h1` | 左 | `idle/sad` | `低沉` | 連「你好」，都被歌蓋過去了。 | The song has covered up even "hello." |  |
| 06 | 旁白 | — | — | `平` | 堤防的紅石頭站了起來，把路堵住。 | The red stones of the breakwater stood up and blocked the way. | `shake` |
| 07 | {HERO} `h0` | 左 | `attack/happy` | `急促` | 那我的下一句是——借過！ | Then here's my next line: excuse me! |  |

#### 第 2 關・戰後　接錯的下一句　`c2-2b`

- **場景**：`c2` 港灣城｜第 14 天・上午
- **站位**：左＝{HERO}、亞瑟｜右＝安娜
- **演出**：第一次讓玩家知道：下一句不能亂接。霧上升時，市場的燈一盞盞變暗。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/smug` | `清脆` | 我來接！忘記也沒關係，反正我也忘了！ | I'll do it! It's okay to forget, because I forgot, too! |  |
| 02 | 旁白 | — | — | `平` | 歌聲停了一拍。霧，湧得更高了。 | The song skipped a beat. The fog rose even higher. | `shake` `fog` |
| 03 | 安娜 `h2` | 右 | `hurt/surprised` | `急促` | 停！接錯，霧就會變多！ | Stop! A wrong line makes more fog! |  |
| 04 | {HERO} `h0` | 左 | `lose/shy` | `輕柔` | 對不起……那「明天吃麵包」呢？ | Sorry... How about "let's eat bread tomorrow"? |  |
| 05 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 也不對。不要再唸菜單了。 | Wrong again. Stop reading me the menu. |  |
| 06 | 亞瑟 `h1` | 左 | `idle/normal` | `輕柔` | 能接這句的，只有唱歌的人。去燈塔吧。 | Only the singer can finish it. Let's go to the lighthouse. |  |

### 第 3 關

#### 第 3 關・開場　冰做的門　`c2-3a`

- **場景**：`c2` 港灣城｜第 14 天・下午
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：太陽很大，門上的冰卻一滴水都沒有。「Pull」是新手引導的老梗。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 燈塔的門，結了一層厚厚的冰。 | A thick layer of ice covered the lighthouse door. |  |
| 02 | {HERO} `h0` | 左 | `attack/happy` | `急促` | 我來推！……哇，好冰！手黏住了！ | I'll push it! ...Whoa, cold! My hand's stuck! |  |
| 03 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 門上寫著「Pull」。 | The door says "Pull." |  |
| 04 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | 我有看到！只是手比眼睛快！ | I saw it! My hands are just faster than my eyes! |  |
| 05 | 旁白 | — | — | `平` | 門縫鑽出紅色的大花，一口咬掉了「Pull」。 | A giant red flower squeezed out of the door and bit off the word "Pull." | `shake` |
| 06 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 那個字我好不容易才學會！還來！ | I worked hard to learn that word! Give it back! |  |

#### 第 3 關・戰後　抱住光的人　`c2-3b`

- **場景**：`c2` 港灣城｜第 14 天・下午
- **站位**：左＝亞瑟、{HERO}｜右＝安娜
- **演出**：本段反轉：大家以為燈塔壞了，其實有人在保護它。糖果特寫停兩秒。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/confused` | `低沉` | 奇怪。冰，是從裡面往外長的。 | Strange. The ice grew from the inside out. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/surprised` | `輕柔` | 不是要困住燈。是有人……在抱住它。 | It's not trapping the light. Someone is... holding it. |  |
| 03 | 安娜 `h2` | 右 | `idle/normal` | `低沉` | 燈一閃，就有一秒是黑的。霧在等那一秒。 | When it blinks, it's dark for a second. The fog waits for that second. |  |
| 04 | 亞瑟 `h1` | 左 | `idle/sad` | `低沉` | 所以那個人，連一秒都不讓它暗下來。 | So whoever it is won't let it go dark. Not even for a second. |  |
| 05 | 旁白 | — | — | `平` | 冰的最深處，凍著三顆小小的糖果。 | Deep in the ice, three tiny candies were frozen. | `white` |
| 06 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 愛吃糖的人，一定不是壞人！ | Anyone who loves candy can't be bad! |  |

### 第 4 關

#### 第 4 關・開場　頭盔上的花瓣　`c2-4a`

- **場景**：`c2` 港灣城｜第 14 天・黃昏
- **站位**：左＝安娜、{HERO}｜右＝亞瑟
- **演出**：花瓣特寫要夠清楚，這是日文版迷霧森林第 5 關最後留下的那一片。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 天快黑了。紅蜘蛛用網子，把小船全綁在碼頭。 | Night was falling. Red spiders had tied every boat to the dock. |  |
| 02 | 亞瑟 `h1` | 右 | `idle/tired` | `低沉` | 哈啊……抱歉。昨晚，好像沒有睡好。 | Yawn... Sorry. I don't think I slept well. |  |
| 03 | 安娜 `h2` | 左 | `idle/surprised` | `輕柔` | 亞瑟，你的頭盔上有花瓣。 | Arthur, there's a petal on your helmet. |  |
| 04 | 亞瑟 `h1` | 右 | `idle/confused` | `輕柔` | 櫻花？這附近，沒有櫻花樹啊…… | Cherry blossom? But there are no cherry trees here... |  |
| 05 | 旁白 | — | — | `平` | 紅蜘蛛丟出網子，把{HERO}也捆成一包。 | A red spider threw its web and wrapped {HERO} up like a package. | `shake` |
| 06 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 我不是船！快放我下來！ | I'm not a boat! Let me down! |  |

#### 第 4 關・戰後　還差一艘　`c2-4b`

- **場景**：`c2` 港灣城｜第 14 天・入夜
- **站位**：左＝{HERO}、瑪莉亞（剪影）、安娜｜右＝亞瑟、{HERO}
- **演出**：第一次聽到瑪莉亞說歌詞以外的話。最後一句很小聲，要讓人想靠近螢幕。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 網子剪斷了！船船們，自由啦！ | The webs are gone! You're free, little boats! |  |
| 02 | 旁白 | — | — | `平` | 沒有一艘船離開。船頭，全都朝著燈塔。 | Not one boat left. They were all facing the lighthouse. |  |
| 03 | 亞瑟 `h1` | 右 | `idle/sad` | `低沉` | 船也在等。有人還沒回來。 | The boats are waiting, too. Someone hasn't come home. |  |
| 04 | 瑪莉亞（剪影） `h9?` | 左 | `idle/tired` | `顫抖` | 還差……一艘……不能停…… | One more... boat... Can't stop... |  |
| 05 | {HERO} `h0` | 右 | `idle/surprised` | `急促` | 她說話了！不是歌詞！ | She talked! That wasn't the song! |  |
| 06 | 安娜 `h2` | 左 | `idle/normal` | `輕柔` | 她在等最後一艘船。所以不敢下班。 | She's waiting for the last boat. That's why she won't rest. |  |

### 第 5 關（Boss）

#### 第 5 關・開場　第三層的布丁　`c2-5a`

- **場景**：`c2` 港灣城｜第 14 夜・半夜
- **站位**：左＝{HERO}、亞瑟｜右＝墮落・芙蕾
- **演出**：Boss：芙蕾的霧影，不是本人。前半像抓小偷的喜劇，「光不能熄」開始變認真。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 半夜。燈塔的廚房，傳出湯匙的聲音。 | Midnight. From the lighthouse kitchen came the clink of a spoon. |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 有小偷！……在吃布丁？ | A thief! ...Eating pudding? |  |
| 03 | 墮落・芙蕾 `h6!` | 右 | `idle/corrupted` | `無聲` | 別過來。這是……研究用的。 | Stay back. This is... for research. |  |
| 04 | 亞瑟 `h1` | 左 | `idle/surprised` | `低沉` | 是霧影。糖果的主人，就是芙蕾。 | It's a fog shadow. So the candy belongs to Freya. |  |
| 05 | 墮落・芙蕾 `h6!` | 右 | `attack/corrupted` | `低沉` | 不准上樓。光……不能熄。 | You can't go upstairs. The light... must not go out. | `red` |
| 06 | {HERO} `h0` | 左 | `attack/happy` | `急促` | 我們不是來關燈的！是來叫你休息的！ | We're not here to turn it off! We're here to give you a break! |  |

#### 第 5 關・戰後　給她留的那一口　`c2-5b`

- **場景**：`c2` 港灣城｜第 14 夜・半夜
- **站位**：左＝{HERO}、安娜｜右＝芙蕾、亞瑟、{HERO}
- **演出**：解開一半：燈塔的謎解開了，歌詞還沒有。最後的歌聲第一次帶著哭聲。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 芙蕾 `h6` | 右 | `lose/surprised` | `輕柔` | ……這個布丁，是留給瑪莉亞的。 | ...This pudding is for Maria. | `clear` |
| 02 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 那你自己呢？ | What about you? |  |
| 03 | 芙蕾 `h6` | 右 | `idle/shy` | `輕柔` | 我只吃一口。她唱完歌，會肚子餓。 | Only one bite. She gets hungry after she sings. |  |
| 04 | 旁白 | — | — | `平` | 影子把布丁放回第三層，走上樓，回到主人身邊。 | The shadow put the pudding back on the third shelf and went upstairs, back to its owner. | `white` `outr` |
| 05 | 亞瑟 `h1` | 右 | `idle/sad` | `低沉` | 本人就在塔頂。跟光一起，凍住了。 | The real Freya is at the top. Frozen together with the light. |  |
| 06 | 安娜 `h2` | 左 | `idle/normal` | `輕柔` | 和聲的人，一定知道下一句。先把她融化。 | Whoever sings harmony must know the next line. Let's thaw her out first. |  |
| 07 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 好！先融化她，再去接唱歌的人下班！ | Okay! First we thaw her out, then we take the singer home! |  |
| 08 | 旁白 | — | — | `平` | 塔頂傳來歌聲。這一次，聲音在哭。 | The song drifted down from the tower. This time, it was crying. | `dim` |

---

## 4. 接進遊戲時要注意

1. **關卡設定不用改**：第 1～4 關的小怪和第 5 關 Boss 芙蕾，都照現在 `data/dungeon.json` 的順序寫。
2. **第 5 關是霧影，不是本人**：名牌現在會寫「墮落・芙蕾」。已定案改成「霧影・芙蕾」，因為本人要到第 20 關左右才登場。
3. **第 10 關 Boss 現在是瑪莉亞**：大綱已配合改成瑪莉亞的霧影。
4. `h9?` 是瑪莉亞的剪影，名牌顯示「？？？」。
