# 英文版第三章・櫻花山 第 1～50 關：叫醒春天

> 接在遊戲裡的第三章序幕（`c3`）後面。共 61 段、329 句，中英對照。
> 遊戲用資料：[data/vn-scenes-en-c3.json](data/vn-scenes-en-c3.json)｜Boss 表：[data/boss-table-en.json](data/boss-table-en.json)｜設定筆記：[settings-for-a.md](settings-for-a.md)

- [1. 這一章在演什麼](#1-這一章在演什麼)
- [2. Boss 表](#2-boss-表)
- [3. 伏筆對照](#3-伏筆對照)
- [4. 完整劇本](#4-完整劇本)

---

## 1. 這一章在演什麼

**一句話**：春天沒有睡著，是一直說「明天再開」。每個人今天就做完一件拖很久的事，花才肯落下來。

| 關卡 | 段落 | 發生什麼 |
|---|---|---|
| 1～10 | 守門的貓 | 喵丸忘了在守誰，三十天沒退一步。重逢小灰，他有名字了 |
| 11～20 | 找點心 | 用點心記住的字不會忘；全山都在說「明天」 |
| 21～30 | 叫醒愛子 | 用布丁、大福、春捲，把 spring 找回來 |
| 31～40 | 花還是不開 | 真正的魔王是「明天再說」。打贏了，它說明天再認輸 |
| 41～50 | 完結 | 一人做完一件拖很久的事，最後一件是亞瑟的圍巾 |

**節奏**：普通關只有開場 3～6 句，很快就能開打；每 5 關的 Boss 才有開場加戰後。第 50 關多一段章末動畫。

## 2. Boss 表

| 關 | 類型 | 名牌 | 英文名牌 |
|---|---|---|---|
| 5 | 👤 霧影 | 霧影・喵丸 | Shadow of Nekomaru |
| 10 | 🌑 黑化 | 墮落・喵丸 | Fallen Nekomaru |
| 15 | 🔥 不打不相識 | 不倒翁 | Daruma |
| 20 | 🤝 切磋 | 切磋・喵丸 | Sparring: Nekomaru |
| 25 | 🤝 切磋 | 切磋・芙蕾 | Sparring: Freya |
| 30 | 🌑 黑化 | 墮落・愛子 | Fallen Aiko |
| 35 | 👤 霧影 | 霧影・愛子 | Shadow of Aiko |
| 40 | 👹 新魔王 | 明天再說大王 | King Tomorrow |
| 45 | 🤝 切磋 | 切磋・瑪莉亞 | Sparring: Maria |
| 50 | 👹 新魔王 | 明天再說大王 | King Tomorrow |

**遊戲裡還沒有的角色**

| 代號 | 名字 | 英文 | 外型 |
|---|---|---|---|
| `n1` | 小灰 | Ash | 灰色絨毛球、大耳朵。第一章名牌寫「？？？」，第三章起寫「小灰」 |
| `n6` | 不倒翁 | Daruma | 沿用現有怪物圖放大 |
| `n9` | 明天再說大王 | King Tomorrow | 睡帽、枕頭、一直打呵欠 |

## 3. 伏筆對照

| 埋在 | 收在 | 內容 |
|---|---|---|
| 第一章第 10 關的三秒花瓣 | 第 35 關 | 愛子知道代價還是借了，安娜當面道謝 |
| 第 5 關塞棉花的鈴鐺 | 第 43 關 | 喵丸把棉花拿出來，讓鈴鐺響 |
| 第 8 關洗乾淨的碗 | 第 10、30 關 | 愛子忘了喵丸，手還記得洗碗 |
| 第 22 關綠色圍巾 | 第 46～50 關 | 當天織完，織歪了，安娜說喜歡歪的 |
| 第 23 關依娜的信、第 34 關洛倫的字 | 第四章 | 雷雲塔的燈亮太久了 |

---

## 4. 完整劇本

### 第 1 關

#### 第 1 關・開場　一級一級的石階　`c3-1a`

- **場景**：`c3` 櫻花山｜第 30 天・清晨
- **站位**：左＝{HERO}、安娜｜右＝芙蕾、{HERO}
- **演出**：花瓣停在半空，走過去會撞到臉。石階上的貓完全不記得大家。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 花瓣停在空中耶。……哎喲，撞到鼻子！ | The petals are stuck in midair. ...Ow, my nose! |  |
| 02 | 芙蕾 `h6` | 右 | `idle/normal` | `輕柔` | 空氣是甜的。點心鋪一定在上面。 | The air is sweet. The sweet shop must be up there. |  |
| 03 | 安娜 `h2` | 左 | `idle/serious` | `低沉` | 喵丸說忘了為什麼守門。但是一步都沒退。 | Nekomaru has forgotten why, but won't take one step back from that gate. |  |
| 04 | 旁白 | — | — | `平` | 藍色的殼蝸牛滑下石階，每一級都要停下來休息。 | A blue snail slid down the steps, resting on every single one. | `shake` |
| 05 | {HERO} `h0` | 右 | `idle/tired` | `低沉` | 你也太會休息了吧！讓我們過！ | You sure love your breaks! Let us through! |  |

### 第 2 關

#### 第 2 關・開場　愛子的課本　`c3-2a`

- **場景**：`c3` 櫻花山｜第 30 天・上午
- **站位**：左＝{HERO}｜右＝瑪莉亞、安娜
- **演出**：課本空白處畫滿布丁，英文單字全用點心記。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 瑪莉亞 `h9` | 右 | `idle/normal` | `輕柔` | 樹下有一本課本。是愛子的。 | There's a textbook under the tree. It's Aiko's. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | Dessert 畫布丁。Desert 畫空盤子！ | "Dessert," with a pudding. "Desert," with an empty plate! |  |
| 03 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | ……這個記法，居然很清楚。 | ...That's actually a pretty clear way to remember it. |  |
| 04 | 旁白 | — | — | `平` | 藍色的書怪也想看，把課本咬走了。 | A blue book monster wanted to read it, too, and ran off with it. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 還來！我還沒背完點心那一頁！ | Give it back! I'm not done with the snack page! |  |

### 第 3 關

#### 第 3 關・開場　灰色的守夜人　`c3-3a`

- **場景**：`c3` 櫻花山｜第 30 天・下午
- **站位**：左＝{HERO}｜右＝小灰
- **演出**：小灰重逢。他現在有名字，坐在種子旁邊幫愛子記事情。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 小灰 `n1` | 右 | `win/happy` | `清脆` | {HERO}！再一次見！ | {HERO}! See you, again! |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 是你！你怎麼在這裡？你會說話了！ | It's you! What are you doing here? You can talk now! |  |
| 03 | 小灰 `n1` | 右 | `idle/smug` | `清脆` | 我，有名字了。愛子取的。小灰！ | I have a name now. Aiko gave it to me. Ash! |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 小灰！好好聽！ | Ash! I love it! |  |
| 05 | 小灰 `n1` | 右 | `idle/sad` | `輕柔` | 愛子和喵丸，忘記了。我替他們，記得。 | Aiko and Nekomaru forgot. I'm remembering for them. |  |
| 06 | 旁白 | — | — | `平` | 藍色的破傘落下來，想把小灰蓋住帶走。 | A blue umbrella dropped down and tried to scoop Ash up. | `shake` |

### 第 4 關

#### 第 4 關・開場　種子不發芽　`c3-4a`

- **場景**：`c3` 櫻花山｜第 30 天・黃昏
- **站位**：左＝亞瑟、瑪莉亞｜右＝小灰
- **演出**：山門口的土裡埋著春天的種子，跟日文版第二章相接。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 小灰 `n1` | 右 | `idle/normal` | `輕柔` | 這裡，種著春天的種子。我們一起找的。 | The seed of spring is planted here. We found it together. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/confused` | `輕柔` | 「我們」？為什麼，我覺得這裡很熟？ | "We"? Why does this place feel so familiar? |  |
| 03 | 小灰 `n1` | 右 | `idle/confused` | `輕柔` | 亞瑟，忘記了？……沒關係。 | Arthur forgot, too? ...That's okay. |  |
| 04 | 瑪莉亞 `h9` | 左 | `idle/sad` | `輕柔` | 種子還活著。只是，一直沒有發芽。 | The seed is alive. It just won't sprout. |  |
| 05 | 旁白 | — | — | `平` | 藍色的燈籠怪亮了起來。門口，有鈴鐺聲。 | A blue lantern lit up. A bell rang at the gate. | `shake` |

### 第 5 關（Boss）

#### 第 5 關・開場　捨不得戴的鈴鐺　`c3-5a`

- **場景**：`c3` 櫻花山｜第 30 夜
- **站位**：左＝{HERO}、安娜｜右＝墮落・喵丸
- **演出**：Boss：喵丸的霧影，第一次收到鈴鐺那天的記憶。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・喵丸 `h4!` | 右 | `idle/hollow` | `低沉` | 別看。……這個，不是給你們看的。 | Don't look. ...This isn't for you to see. | `fog` |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 你手上藏著什麼？紅紅的？ | What are you hiding? Something red? |  |
| 03 | 墮落・喵丸 `h4!` | 右 | `attack/angry` | `急促` | 忍者，不需要會響的東西，喵！ | A ninja doesn't need things that jingle, meow! |  |
| 04 | 安娜 `h2` | 左 | `idle/smug` | `清脆` | 那為什麼，抱得那麼緊？ | Then why are you hugging it so tight? |  |
| 05 | 墮落・喵丸 `h4!` | 右 | `idle/corrupted` | `低沉` | 看到祕密的人……都要留下！ | Whoever sees my secret... stays here! | `red` |
| 06 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 我看到了！而且我覺得很可愛！ | I saw it! And I think it's adorable! |  |

#### 第 5 關・戰後　塞了棉花　`c3-5b`

- **場景**：`c3` 櫻花山｜第 30 夜
- **站位**：左＝{HERO}｜右＝喵丸
- **演出**：影子把鈴鐺塞進棉花，戴上。溫柔的小段落。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 喵丸 `h4` | 右 | `idle/shy` | `輕柔` | 那天，是第一次有人送我東西，喵。 | That was the first time anyone gave me something, meow. | `clear` |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 是愛子送的？ | From Aiko? |  |
| 03 | 喵丸 `h4` | 右 | `idle/sad` | `輕柔` | 戴了會響。不戴，她會難過。想了一整晚。 | If I wear it, it jingles. If I don't, she'll be sad. I thought about it all night. |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 所以才塞了棉花！ | So that's why it's stuffed with cotton! |  |
| 05 | 喵丸 `h4` | 右 | `idle/shy` | `輕柔` | ……我只是剛好有棉花，喵。 | ...I just happened to have some cotton, meow. |  |
| 06 | 旁白 | — | — | `平` | 影子跳回門口，縮進喵丸腳下。喵丸的耳朵動了一下。 | The shadow leapt back to the gate and into Nekomaru's feet. One ear twitched. | `white` |

### 第 6 關

#### 第 6 關・開場　七次倒，八次起　`c3-6a`

- **場景**：`c3` 櫻花山｜第 31 天・清晨
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：舊朋友：新手村的不倒翁有很多親戚。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 不倒翁！七次倒，八次起！對吧？ | A daruma! Fall seven times, get up eight! Right? |  |
| 02 | 旁白 | — | — | `平` | 藍色的不倒翁說：「那是我表哥。我明天再起。」 | The blue daruma said, "That's my cousin. I'll get up tomorrow." | `fog` |
| 03 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 明天再起？……這座山，怪怪的。 | Tomorrow? ...Something's off about this mountain. |  |
| 04 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 不行！今天就起來！我扶你！ | Nope! You're getting up today! I'll help! |  |

### 第 7 關

#### 第 7 關・開場　飯糰的香味　`c3-7a`

- **場景**：`c3` 櫻花山｜第 31 天・上午
- **站位**：左＝{HERO}、芙蕾｜右＝墮落・喵丸、{HERO}
- **演出**：用食物引誘喵丸，喵丸只動了一下鼻子。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 計畫一：小魚乾！喵丸最老實了！ | Plan A: dried fish! Nekomaru always talks for fish! |  |
| 02 | 墮落・喵丸 `h4!` | 右 | `idle/hollow` | `低沉` | 不吃。……守完，再吃。 | No thanks. ...I'll eat after my shift. |  |
| 03 | 芙蕾 `h6` | 左 | `idle/surprised` | `急促` | 居然拒絕點心。病得很重。 | Nekomaru turned down a snack? This is serious. |  |
| 04 | 旁白 | — | — | `平` | 山風吹起藍色的狐火，把小魚乾烤焦了。 | The mountain wind stirred up blue foxfire and burned the fish. | `shake` |
| 05 | {HERO} `h0` | 右 | `lose/cry` | `顫抖` | 我的午餐！ | My lunch! |  |

### 第 8 關

#### 第 8 關・開場　空的飯碗　`c3-8a`

- **場景**：`c3` 櫻花山｜第 31 天・下午
- **站位**：左＝小灰、{HERO}｜右＝亞瑟、瑪莉亞
- **演出**：門後有一個洗得很乾淨的碗，每天都有人洗。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/confused` | `輕柔` | 門後面有一個碗。洗得很乾淨。 | There's a bowl behind the gate. It's spotless. |  |
| 02 | 小灰 `n1` | 左 | `win/happy` | `清脆` | 愛子忘記了。可是，每天都洗。 | Aiko forgot. But she washes it every day. |  |
| 03 | 瑪莉亞 `h9` | 右 | `idle/sad` | `輕柔` | 不記得是誰的碗，手卻還記得要洗。 | She doesn't remember whose it is, but her hands do. |  |
| 04 | 旁白 | — | — | `平` | 藍色的長蛇盤在碗旁邊，以為那是自己的床。 | A long blue snake curled up by the bowl. It thought it was a bed. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 那是喵丸的！不准睡！ | That's Nekomaru's! No sleeping in it! |  |

### 第 9 關

#### 第 9 關・開場　一箱小魚乾　`c3-9a`

- **場景**：`c3` 櫻花山｜第 31 天・黃昏
- **站位**：左＝{HERO}｜右＝安娜、小灰
- **演出**：寶箱裡是喵丸存的「生日禮物」。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | 這箱小魚乾，一條都沒有動過。 | This box of dried fish hasn't been touched. |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 貪吃的喵丸，沒有偷吃？ | Nekomaru didn't sneak even one? |  |
| 03 | 小灰 `n1` | 右 | `idle/normal` | `輕柔` | 是要換布丁的。給愛子，生日。 | It's to trade for pudding. For Aiko's birthday. |  |
| 04 | 旁白 | — | — | `平` | 藍色的寶箱闔上蓋子，誰都不准碰。 | The blue chest slammed shut. Nobody was allowed to touch it. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 幫他守好！我們先去叫醒喵丸！ | Good job guarding it! We'll go wake Nekomaru up! |  |

### 第 10 關（Boss）

#### 第 10 關・開場　我的碗呢　`c3-10a`

- **場景**：`c3` 櫻花山｜第 31 夜
- **站位**：左＝{HERO}、亞瑟｜右＝墮落・喵丸、安娜
- **演出**：Boss：黑化的喵丸本人。無聲、很快，鏡頭一直跟不上。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・喵丸 `h4!` | 右 | `idle/hollow` | `低沉` | 站住。這裡……不准過。 | Halt. No one... gets past. | `fog` |
| 02 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 喵丸！你在守愛子！想起來了嗎？ | Nekomaru! You're guarding Aiko! Remember? |  |
| 03 | 墮落・喵丸 `h4!` | 右 | `idle/corrupted` | `低沉` | 愛子……是誰？我的……碗呢？ | Who's... Aiko? Where's... my bowl? | `red` |
| 04 | 亞瑟 `h1` | 左 | `idle/sad` | `輕柔` | 連最重要的名字，都被拿走了。 | The fog took even the most important name of all. |  |
| 05 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 但是腳沒有動過。三十天，一步都沒有。 | But those feet haven't moved. Not one step, for thirty days. |  |
| 06 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 碗在這裡！洗得超乾淨的！ | Your bowl's right here! It's super clean! |  |

#### 第 10 關・戰後　忠誠　`c3-10b`

- **場景**：`c3` 櫻花山｜第 31 夜
- **站位**：左＝{HERO}、安娜｜右＝喵丸
- **演出**：喚醒詞 loyalty。喵丸哭了，堅持是洋蔥。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `attack/brave` | `急促` | Loyalty！忠誠！你一步都沒退過！ | Loyalty! You never took one step back! | `white` |
| 02 | 喵丸 `h4` | 右 | `idle/surprised` | `急促` | ……碗。有肥皂的味道，喵。 | ...My bowl. It smells like soap, meow. | `clear` |
| 03 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 愛子每天都在洗喔！ | Aiko washes it every day! |  |
| 04 | 喵丸 `h4` | 右 | `lose/cry` | `顫抖` | 風裡有洋蔥，喵。 | There's onion in the wind, meow. |  |
| 05 | 安娜 `h2` | 左 | `idle/smug` | `清脆` | 這附近，沒有人種洋蔥。 | Nobody grows onions around here. |  |
| 06 | 喵丸 `h4` | 右 | `idle/serious` | `低沉` | 愛子在山頂。她說要等花開，就再也沒有動了。 | Aiko's at the top. She said she'd wait for the flowers, and never moved again. |  |

### 第 11 關

#### 第 11 關・開場　會黏住的春天　`c3-11a`

- **場景**：`c3` 櫻花山｜第 32 天・清晨
- **站位**：左＝{HERO}｜右＝喵丸
- **演出**：喵丸加入隊伍，帶路要收費。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 喵丸 `h4` | 右 | `idle/smug` | `清脆` | 帶路可以。一條路，一條小魚乾，喵。 | I'll guide you. One path, one dried fish, meow. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 成交！ | Deal! |  |
| 03 | 喵丸 `h4` | 右 | `idle/normal` | `輕柔` | 左邊有陷阱。右邊有更多陷阱。都是我挖的。 | Traps on the left. More traps on the right. I dug them all. |  |
| 04 | 旁白 | — | — | `平` | 一腳踩下去，紫色的史萊姆從洞裡彈了出來。 | One step, and purple slime sprang out of the hole. | `shake` |
| 05 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 你怎麼連這種的都養！ | You keep pets in there, too?! |  |

### 第 12 關

#### 第 12 關・開場　點心鋪的窗戶　`c3-12a`

- **場景**：`c3` 櫻花山｜第 32 天・上午
- **站位**：左＝亞瑟、芙蕾｜右＝芙蕾、安娜
- **演出**：點心鋪貼著「明天開」，日期是三十天前。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 芙蕾 `h6` | 右 | `idle/serious` | `低沉` | 到了。點心鋪。 | Here it is. The sweet shop. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/confused` | `輕柔` | 門上寫著：「明天開。」 | The sign says, "Open tomorrow." |  |
| 03 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 紙都黃了。這個「明天」，貼了三十天。 | The paper has turned yellow. It's said "tomorrow" for thirty days. |  |
| 04 | 旁白 | — | — | `平` | 屋簷下的紫色蝙蝠，叼走了菜單。 | Purple bats under the roof flew off with the menu. | `shake` |
| 05 | 芙蕾 `h6` | 左 | `attack/angry` | `急促` | 菜單留下。其他的，隨便你們。 | Leave the menu. I don't care about the rest. |  |

### 第 13 關

#### 第 13 關・開場　想吃的理由　`c3-13a`

- **場景**：`c3` 櫻花山｜第 32 天・下午
- **站位**：左＝{HERO}｜右＝喵丸、芙蕾
- **演出**：收集愛子喜歡的點心，因為用點心記的字她不會忘。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 喵丸 `h4` | 右 | `idle/normal` | `輕柔` | 用點心記住的字，愛子一個都沒忘過，喵。 | Words she learned with sweets, Aiko never forgets, meow. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 那就把點心全部找齊！一個都不能少！ | Then let's gather every sweet! Every single one! |  |
| 03 | 芙蕾 `h6` | 右 | `attack/brave` | `急促` | 這是我這輩子，聽過最好的作戰。 | That is the finest strategy I have ever heard. |  |
| 04 | 旁白 | — | — | `平` | 紫色的小幽靈飄過來。它們也想吃。 | Purple ghosts floated over. They wanted some, too. | `shake` |
| 05 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | ……吃完會付錢嗎？ | ...Will you pay after you eat? |  |

### 第 14 關

#### 第 14 關・開場　蘑菇口味　`c3-14a`

- **場景**：`c3` 櫻花山｜第 32 天・黃昏
- **站位**：左＝安娜、{HERO}｜右＝芙蕾
- **演出**：芙蕾試吃每一種，表情越來越幸福。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 芙蕾 `h6` | 右 | `idle/smug` | `清脆` | 草莓大福，合格。抹茶丸子，合格。 | Strawberry mochi, pass. Matcha dango, pass. |  |
| 02 | 安娜 `h2` | 左 | `idle/tired` | `低沉` | 這是找線索，不是試吃大會。 | We're looking for clues. This isn't a tasting party. |  |
| 03 | 芙蕾 `h6` | 右 | `idle/serious` | `低沉` | 線索，也要用舌頭找。 | Clues must be found with the tongue, too. |  |
| 04 | 旁白 | — | — | `平` | 最後一顆丸子長出腳，原來是紫色的毒菇。 | The last dango grew legs. It was a purple mushroom. | `shake` |
| 05 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 不要吃那顆！ | Don't eat that one! |  |

### 第 15 關（Boss）

#### 第 15 關・開場　沒開門就不准買　`c3-15a`

- **場景**：`c3` 櫻花山｜第 33 天・清晨
- **站位**：左＝{HERO}、安娜、芙蕾｜右＝不倒翁
- **演出**：Boss：點心鋪不倒翁，嚴格但講道理的門神。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 不倒翁 `n6` | 右 | `idle/serious` | `低沉` | 本店沒有開門。沒開門，就不准買。 | This shop isn't open. No open, no buy. |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 那什麼時候開？ | Then when does it open? |  |
| 03 | 不倒翁 `n6` | 右 | `idle/normal` | `輕柔` | 明天。 | Tomorrow. |  |
| 04 | 安娜 `h2` | 左 | `idle/tired` | `低沉` | 昨天也是這樣說的吧。 | You said that yesterday, didn't you? |  |
| 05 | 不倒翁 `n6` | 右 | `idle/sad` | `輕柔` | 老闆叫我等明天。我等了三十個明天了。 | The owner told me to wait for tomorrow. I've waited thirty tomorrows. |  |
| 06 | 芙蕾 `h6` | 左 | `attack/brave` | `急促` | 讓開。今天，就是明天。 | Step aside. Today is that tomorrow. |  |

#### 第 15 關・戰後　今天開店　`c3-15b`

- **場景**：`c3` 櫻花山｜第 33 天・清晨
- **站位**：左＝{HERO}、芙蕾｜右＝不倒翁、安娜
- **演出**：布簾翻面，「明天開」變成「營業中」。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 不倒翁 `n6` | 右 | `idle/surprised` | `急促` | 今天……就是明天？ | Today... is tomorrow? | `clear` |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 對啊！昨天的明天，就是今天！ | Yeah! Yesterday's tomorrow is today! |  |
| 03 | 旁白 | — | — | `平` | 不倒翁想了很久，把門簾翻了過來：「營業中」。 | The daruma thought for a long time. Then it flipped the sign. "OPEN." | `white` |
| 04 | 不倒翁 `n6` | 右 | `win/happy` | `清脆` | 歡迎光臨。一人，限買三個。 | Welcome. Limit three per person. |  |
| 05 | 芙蕾 `h6` | 左 | `idle/shy` | `輕柔` | ……我們有六個人。所以是十八個。 | ...There are six of us. So that's eighteen. |  |
| 06 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 數學倒是很好。 | Her math is excellent, at least. |  |

### 第 16 關

#### 第 16 關・開場　看不見的視線　`c3-16a`

- **場景**：`c3` 櫻花山｜第 33 天・上午
- **站位**：左＝喵丸、{HERO}｜右＝安娜
- **演出**：安娜和喵丸比誰先發現敵人。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/smug` | `清脆` | 上面，三隻。 | Three above us. |  |
| 02 | 喵丸 `h4` | 左 | `idle/smug` | `清脆` | 四隻。有一隻在睡覺，喵。 | Four. One's asleep, meow. |  |
| 03 | 安娜 `h2` | 右 | `attack/angry` | `急促` | 睡著的不算。 | Sleeping ones don't count. |  |
| 04 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 你們在比什麼啊？ | What are you two competing about? |  |
| 05 | 旁白 | — | — | `平` | 紫色的獨眼怪全都睜開了，連睡著的那隻也是。 | All the purple eyes opened. Even the sleeping one. | `shake` |

### 第 17 關

#### 第 17 關・開場　明天再收的骨頭　`c3-17a`

- **場景**：`c3` 櫻花山｜第 33 天・下午
- **站位**：左＝瑪莉亞｜右＝亞瑟、{HERO}
- **演出**：骷髏兵散了一地也懶得組回去。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 紫色的骷髏兵散在地上：「明天再組回去……」 | Purple bones lay scattered. "We'll put ourselves together tomorrow..." | `fog` |
| 02 | 亞瑟 `h1` | 右 | `idle/serious` | `低沉` | 又是「明天」。整座山的人都這樣說。 | "Tomorrow" again. The whole mountain keeps saying it. |  |
| 03 | 瑪莉亞 `h9` | 左 | `idle/sad` | `輕柔` | 霧，就是從這句話來的吧。 | That must be where the fog comes from. |  |
| 04 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 那就今天組！我來幫忙！這是手？腳？ | Then let's do it today! I'll help! Is this an arm? A leg? |  |

### 第 18 關

#### 第 18 關・開場　石頭也會累　`c3-18a`

- **場景**：`c3` 櫻花山｜第 33 天・黃昏
- **站位**：左＝喵丸｜右＝亞瑟
- **演出**：石巨人擋路，要大家自己把落石搬完。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/tired` | `低沉` | 路被落石蓋住了。要搬很久。 | Rocks are blocking the path. This will take a while. |  |
| 02 | 喵丸 `h4` | 左 | `idle/tired` | `低沉` | 明天再搬吧，喵…… | Let's do it tomorrow, meow... |  |
| 03 | 旁白 | — | — | `平` | 話一說完，石頭上冒出霧，變成紫色的石巨人。 | At those words, fog rose from the rocks and formed a purple giant. | `shake` `fog` |
| 04 | 喵丸 `h4` | 左 | `hurt/scared` | `顫抖` | 我收回！我今天搬，喵！ | I take it back! I'll move them today, meow! |  |

### 第 19 關

#### 第 19 關・開場　捨不得睡　`c3-19a`

- **場景**：`c3` 櫻花山｜第 33 夜
- **站位**：左＝{HERO}｜右＝喵丸
- **演出**：營火旁，喵丸第一次說起愛子小時候。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 喵丸 `h4` | 右 | `idle/normal` | `輕柔` | 愛子小時候，把 spring 念成彈簧。 | When Aiko was little, she thought "spring" meant a metal coil. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 本來就也是彈簧啊！ | But it does mean that, too! |  |
| 03 | 喵丸 `h4` | 右 | `idle/shy` | `輕柔` | 所以她說，春天會彈回來，喵。 | So she said spring always bounces back, meow. |  |
| 04 | 旁白 | — | — | `平` | 紫色的食人花聞到營火的香味，伸長了脖子。 | A purple flower smelled the campfire and stretched its neck. | `shake` |

### 第 20 關（Boss）

#### 第 20 關・開場　誰的腳步比較輕　`c3-20a`

- **場景**：`c3` 櫻花山｜第 34 天・清晨
- **站位**：左＝安娜、喵丸｜右＝喵丸、{HERO}
- **演出**：Boss：清醒的喵丸，切磋。裁判是安娜本人，所以由主角代打。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 喵丸 `h4` | 右 | `idle/smug` | `清脆` | 山頂的風很利。想上去，先抓到我，喵。 | The wind up there is sharp. Catch me first, meow. |  |
| 02 | 安娜 `h2` | 左 | `attack/brave` | `急促` | 正好。我們的比賽，還沒有分出勝負。 | Perfect. We never did settle our match. |  |
| 03 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 我也要！我的腳步也很輕！ | Me, too! I've got light feet! |  |
| 04 | 旁白 | — | — | `平` | {HERO}踩斷了一根樹枝。又一根。 | {HERO} stepped on a twig. And another one. |  |
| 05 | 喵丸 `h4` | 左 | `idle/tired` | `低沉` | ……你是我聽過，最吵的潛行，喵。 | ...That's the loudest sneaking I've ever heard, meow. |  |
| 06 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 那就不躲了！正面抓！ | Then no more sneaking! I'll catch you head-on! |  |

#### 第 20 關・戰後　正式平手　`c3-20b`

- **場景**：`c3` 櫻花山｜第 34 天・清晨
- **站位**：左＝安娜、喵丸｜右＝喵丸、{HERO}
- **演出**：喵丸和安娜的勝負揭曉：主角絆倒兩個人。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 喵丸 `h4` | 右 | `idle/surprised` | `急促` | 被抓到了……居然，是摔倒壓到的，喵。 | Caught... Because you tripped and fell on me, meow. |  |
| 02 | 安娜 `h2` | 左 | `idle/tired` | `低沉` | 我也被壓到了。 | You fell on me, too. |  |
| 03 | {HERO} `h0` | 右 | `idle/shy` | `輕柔` | 所以是我贏？ | So... I win? |  |
| 04 | 喵丸 `h4` | 左 | `idle/serious` | `低沉` | 聽好。山頂的愛子，可能不認得我。 | Listen. Up there, Aiko may not know me. |  |
| 05 | 喵丸 `h4` | 左 | `idle/sad` | `輕柔` | 到時候，我可能會下不了手，喵。 | When that happens, I might not be able to fight, meow. |  |
| 06 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 那就換我站前面。你負責喊她！ | Then I'll stand in front. You just call her name! |  |

### 第 21 關

#### 第 21 關・開場　風不動的地方　`c3-21a`

- **場景**：`c3` 櫻花山｜第 34 天・上午
- **站位**：左＝亞瑟｜右＝瑪莉亞、安娜
- **演出**：越往上，連風都是停的。蜘蛛網也織到一半。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 瑪莉亞 `h9` | 右 | `idle/confused` | `輕柔` | 連風都停了。唱出去的歌，飄不遠。 | Even the wind has stopped. My song won't travel. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/surprised` | `急促` | 蜘蛛網也只織了一半。 | Even that web is only half done. |  |
| 03 | 安娜 `h2` | 右 | `idle/smug` | `清脆` | 跟某人的圍巾一樣。 | Just like somebody's scarf. |  |
| 04 | 亞瑟 `h1` | 左 | `hurt/scared` | `顫抖` | 咳、咳咳！ | Cough, cough! |  |
| 05 | 旁白 | — | — | `平` | 紫色的蜘蛛覺得被笑，把線全部射了過來。 | The purple spider felt mocked and shot all its thread at them. | `shake` |

### 第 22 關

#### 第 22 關・開場　織了一半的圍巾　`c3-22a`

- **場景**：`c3` 櫻花山｜第 34 天・下午
- **站位**：左＝亞瑟｜右＝喵丸
- **演出**：亞瑟偷偷織圍巾，被喵丸看到，情報價三條魚乾。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 喵丸 `h4` | 右 | `idle/smug` | `清脆` | 我看到了。綠色的。快一年了，喵。 | I saw it. The green one. Almost a year now, meow. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/shy` | `輕柔` | 拜託，不要跟安娜說。 | Please, don't tell Anna. |  |
| 03 | 喵丸 `h4` | 右 | `idle/normal` | `輕柔` | 三條小魚乾。 | Three dried fish. |  |
| 04 | 亞瑟 `h1` | 左 | `idle/sad` | `輕柔` | ……等織得更漂亮一點，再送。明天，或後天。 | ...I'll give it to her when it's prettier. Tomorrow. Or the day after. | `fog` |
| 05 | 旁白 | — | — | `平` | 紫色的鐵螯蟹從霧裡爬出來，剪刀對準毛線。 | A purple crab crawled out of the fog, claws aimed at the yarn. | `shake` |

### 第 23 關

#### 第 23 關・開場　慢慢走的郵差　`c3-23a`

- **場景**：`c3` 櫻花山｜第 34 天・黃昏
- **站位**：左＝安娜｜右＝瑪莉亞、{HERO}
- **演出**：蝸牛送來依娜的信，日期是很久以前。接第四章。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 紫色的殼蝸牛背著郵包，信上積了灰塵。 | A purple snail carried a mailbag. The letter was covered in dust. |  |
| 02 | 瑪莉亞 `h9` | 右 | `idle/normal` | `輕柔` | 是雷雲塔寄來的。依娜寫給愛子的信。 | It's from Thunder Tower. From Ena, to Aiko. |  |
| 03 | 安娜 `h2` | 左 | `idle/serious` | `低沉` | 「飯糰吃完了。再五分鐘就好。」很久以前寫的。 | "Out of rice balls. Just five more minutes." It was written ages ago. |  |
| 04 | {HERO} `h0` | 右 | `idle/confused` | `輕柔` | 再五分鐘？那現在呢？ | Five more minutes? Then how about now? |  |
| 05 | 旁白 | — | — | `平` | 蝸牛說下班了，縮進殼裡擋在路中間。 | The snail said its shift was over and hid in its shell, right in the way. | `shake` |

### 第 24 關

#### 第 24 關・開場　點心字典　`c3-24a`

- **場景**：`c3` 櫻花山｜第 34 夜
- **站位**：左＝{HERO}、小灰｜右＝芙蕾、{HERO}
- **演出**：把愛子課本上的點心都配上單字。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 點心字典，完成！每個點心配一個字！ | The Snack Dictionary is done! One word for every sweet! |  |
| 02 | 芙蕾 `h6` | 右 | `idle/serious` | `低沉` | 布丁頁，我多抄了三次。沒有別的意思。 | I copied the pudding page three extra times. No reason. |  |
| 03 | 小灰 `n1` | 左 | `win/happy` | `清脆` | 愛子，會想起來。我，知道。 | Aiko will remember. I know it. |  |
| 04 | 旁白 | — | — | `平` | 紫色的咬人書聞到新書的味道，流著口水衝來。 | A purple book smelled fresh pages and charged in, drooling. | `shake` |
| 05 | {HERO} `h0` | 右 | `attack/angry` | `急促` | 這本是要給愛子的！一頁都不行！ | This one's for Aiko! Not one page! |  |

### 第 25 關（Boss）

#### 第 25 關・開場　大胃王比賽　`c3-25a`

- **場景**：`c3` 櫻花山｜第 35 天・上午
- **站位**：左＝芙蕾｜右＝不倒翁、{HERO}、安娜
- **演出**：Boss：芙蕾，切磋。桌上疊滿盤子，兩人都很認真。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 不倒翁 `n6` | 右 | `win/happy` | `清脆` | 第一屆點心大胃王。參賽者，請上前。 | The First Sweets-Eating Contest. Contestants, step forward. |  |
| 02 | 芙蕾 `h6` | 左 | `idle/shy` | `輕柔` | 我沒有報名。是名字自己寫上去的。 | I didn't sign up. My name wrote itself. |  |
| 03 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 贏的人，可以得到限量布丁！ | The winner gets the limited-edition pudding! |  |
| 04 | 芙蕾 `h6` | 左 | `idle/serious` | `低沉` | ……很遺憾，我不能輸給你。 | ...I'm sorry to say, I cannot lose to you. |  |
| 05 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 剛剛是誰說沒有報名的？ | Who just said she didn't sign up? |  |
| 06 | 芙蕾 `h6` | 左 | `attack/brave` | `急促` | 開動！ | Let's eat! |  |

#### 第 25 關・戰後　分一半　`c3-25b`

- **場景**：`c3` 櫻花山｜第 35 天・上午
- **站位**：左＝{HERO}、喵丸｜右＝芙蕾
- **演出**：芙蕾贏了布丁，切成七份。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 芙蕾 `h6` | 右 | `idle/smug` | `清脆` | 我贏了。優雅地。 | I won. Gracefully. |  |
| 02 | {HERO} `h0` | 左 | `idle/tired` | `低沉` | 吃不下了……你的胃，也是冰做的嗎…… | I'm so full... Is your stomach made of ice, too...? |  |
| 03 | 旁白 | — | — | `平` | 芙蕾看著布丁很久，把它切成了好幾份。 | Freya stared at the pudding for a long time. Then she cut it into pieces. |  |
| 04 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 要分我們？ | You're sharing? |  |
| 05 | 芙蕾 `h6` | 右 | `idle/shy` | `輕柔` | 最大的那塊，留給愛子。她是會長。 | The biggest piece is for Aiko. She's the club president. |  |
| 06 | 喵丸 `h4` | 左 | `win/happy` | `清脆` | 會員承認入會了，喵。 | The member finally admits she joined, meow. |  |

### 第 26 關

#### 第 26 關・開場　山頂的雨聲　`c3-26a`

- **場景**：`c3` 櫻花山｜第 35 天・下午
- **站位**：左＝{HERO}、瑪莉亞｜右＝喵丸
- **演出**：雨滴也停在半空，像玻璃珠。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 雨也停在半空！好像玻璃珠！ | Even the rain is frozen in the air! Like glass beads! |  |
| 02 | 喵丸 `h4` | 右 | `idle/serious` | `低沉` | 快到了。愛子就在前面，喵。 | Almost there. Aiko is just ahead, meow. |  |
| 03 | 瑪莉亞 `h9` | 左 | `idle/normal` | `輕柔` | 你在發抖。 | You're shaking. |  |
| 04 | 喵丸 `h4` | 右 | `idle/shy` | `輕柔` | 貓怕水，喵。只是這樣。 | Cats hate water, meow. That's all. |  |
| 05 | 旁白 | — | — | `平` | 紫色的破傘跳出來，把雨珠全部甩向大家。 | A purple umbrella jumped out and flung all the raindrops at them. | `shake` |

### 第 27 關

#### 第 27 關・開場　點不亮的祭典　`c3-27a`

- **場景**：`c3` 櫻花山｜第 35 天・黃昏
- **站位**：左＝小灰｜右＝亞瑟、{HERO}
- **演出**：夏日祭的攤子搭了一半。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/sad` | `輕柔` | 是祭典的攤子。只搭了一半。 | Festival stalls. Only half built. |  |
| 02 | 小灰 `n1` | 左 | `idle/sad` | `輕柔` | 愛子說，花開了，就辦祭典。 | Aiko said, when the flowers bloom, we'll have a festival. |  |
| 03 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 那就先把燈點起來！花看到就會開了！ | Then let's light the lanterns first! The flowers will see and bloom! |  |
| 04 | 旁白 | — | — | `平` | 紫色的燈籠怪混在裡面，張嘴咬住了火柴。 | A purple lantern hiding among them bit the match. | `shake` |

### 第 28 關

#### 第 28 關・開場　第一次護衛失敗　`c3-28a`

- **場景**：`c3` 櫻花山｜第 35 夜
- **站位**：左＝{HERO}｜右＝喵丸
- **演出**：喵丸坦白：愛子坐下的那天，他說了「明天再說」。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 喵丸 `h4` | 右 | `idle/sad` | `輕柔` | 愛子問我，要不要一起回家。 | Aiko asked me if we should go home. |  |
| 02 | 喵丸 `h4` | 右 | `idle/sad` | `輕柔` | 我說，再等一天。明天再說，喵。 | I said, let's wait one more day. Tomorrow, meow. |  |
| 03 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 所以你一直站在門口…… | So that's why you kept standing at the gate... |  |
| 04 | 喵丸 `h4` | 右 | `lose/cry` | `顫抖` | 明天，她就忘記我了。 | And tomorrow, she'd forgotten me. |  |
| 05 | 旁白 | — | — | `平` | 紫色的不倒翁滾過來，把大家的影子都撞散了。 | A purple daruma rolled in and scattered everyone's shadows. | `shake` |

### 第 29 關

#### 第 29 關・開場　最後一階　`c3-29a`

- **場景**：`c3` 櫻花山｜第 36 天・清晨
- **站位**：左＝瑪莉亞｜右＝喵丸、{HERO}
- **演出**：山頂的大櫻花樹下，有個小小的背影。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 最後一階。大櫻花樹下，坐著一個小小的背影。 | The last step. A small figure sat under the great cherry tree. |  |
| 02 | 喵丸 `h4` | 右 | `hurt/scared` | `顫抖` | ……愛子。 | ...Aiko. |  |
| 03 | 旁白 | — | — | `平` | 沒有回頭。 | She didn't turn around. |  |
| 04 | 瑪莉亞 `h9` | 左 | `idle/serious` | `低沉` | 樹的四周都是紫色狐火。先過去再說。 | There's purple foxfire all around the tree. We have to get through it first. |  |
| 05 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 喵丸，抬頭挺胸！我們去接她回家！ | Chin up, Nekomaru! We're taking her home! |  |

### 第 30 關（Boss）

#### 第 30 關・開場　春天怎麼念　`c3-30a`

- **場景**：`c3` 櫻花山｜第 36 天・上午
- **站位**：左＝喵丸、墮落・愛子｜右＝墮落・愛子、{HERO}
- **演出**：Boss：黑化的愛子。聲音很輕，笑容不見了。花瓣像刀一樣停在四周。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・愛子 `h5!` | 右 | `idle/hollow` | `低沉` | 花還沒開。……你們，明天再來。 | The flowers aren't open yet. ...Come back tomorrow. | `fog` |
| 02 | 喵丸 `h4` | 左 | `attack/brave` | `急促` | 愛子，回家了，喵。 | Aiko, let's go home, meow. |  |
| 03 | 墮落・愛子 `h5!` | 右 | `idle/hollow` | `低沉` | 貓？……誰家的貓？ | A cat? ...Whose cat is that? |  |
| 04 | 喵丸 `h4` | 左 | `idle/sad` | `無聲` | ………… | ...... |  |
| 05 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 是你家的！全世界最貪吃的那隻！ | Yours! The hungriest cat in the whole world! |  |
| 06 | 墮落・愛子 `h5!` | 左 | `idle/corrupted` | `低沉` | 春天……怎麼念來著？……算了，不用念了。 | How do you say... spring? ...Never mind. It doesn't matter. | `red` |

#### 第 30 關・戰後　綻放　`c3-30b`

- **場景**：`c3` 櫻花山｜第 36 天・上午
- **站位**：左＝{HERO}、芙蕾、喵丸｜右＝墮落・愛子、愛子
- **演出**：喚醒詞 bloom。用點心一個一個喚回來。愛子抱住喵丸。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 愛子！這是什麼？圓圓的，會抖的！ | Aiko! What's this? Round and wobbly! | `white` |
| 02 | 墮落・愛子 `h5!` | 右 | `idle/confused` | `輕柔` | ……布……丁。 | ...Pud...ding. |  |
| 03 | 芙蕾 `h6` | 左 | `attack/brave` | `急促` | 這個呢？ | And this? |  |
| 04 | 愛子 `h5` | 右 | `idle/surprised` | `急促` | 大福、丸子、春捲……Spring！春天！ | Mochi, dango, spring rolls... Spring! It's spring! | `clear` |
| 05 | {HERO} `h0` | 左 | `win/happy` | `清脆` | Bloom！綻放！你想起來了！ | Bloom! You remember! | `petal` |
| 06 | 愛子 `h5` | 右 | `win/happy` | `清脆` | 喵丸！碗我有洗喔！每天都有洗！ | Nekomaru! I washed your bowl! Every day! |  |
| 07 | 喵丸 `h4` | 左 | `lose/cry` | `顫抖` | ……洋蔥好多，喵。 | ...So many onions, meow. |  |

### 第 31 關

#### 第 31 關・開場　還是沒有動　`c3-31a`

- **場景**：`c3` 櫻花山｜第 36 天・下午
- **站位**：左＝安娜｜右＝愛子、瑪莉亞
- **演出**：愛子醒了，花卻沒有開。喜悅突然停住。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `idle/confused` | `輕柔` | 咦？我醒了，花怎麼還沒有開？ | Huh? I'm awake, but the flowers still won't open. |  |
| 02 | 安娜 `h2` | 左 | `idle/serious` | `低沉` | 不是你讓春天停下來的。 | So it wasn't you who stopped spring. |  |
| 03 | 瑪莉亞 `h9` | 右 | `idle/confused` | `輕柔` | 那是誰？ | Then who was it? |  |
| 04 | 旁白 | — | — | `平` | 山裡傳來好大的呵欠：「明天……再開……」 | A huge yawn rolled through the mountain. "We'll bloom... tomorrow..." | `fog` |
| 05 | 旁白 | — | — | `平` | 紫色的長蛇，跟著打了一個一樣長的呵欠。 | A purple snake gave a yawn just as long. | `shake` |

### 第 32 關

#### 第 32 關・開場　拖很久的清單　`c3-32a`

- **場景**：`c3` 櫻花山｜第 36 天・黃昏
- **站位**：左＝安娜、{HERO}｜右＝愛子、亞瑟
- **演出**：每個人寫下自己一直拖的事。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `win/happy` | `清脆` | 我們來寫，自己拖了最久的一件事！ | Let's each write down the one thing we've put off the longest! |  |
| 02 | 安娜 `h2` | 左 | `idle/normal` | `輕柔` | 亞瑟，你寫了什麼？為什麼遮起來？ | Arthur, what did you write? Why are you hiding it? |  |
| 03 | 亞瑟 `h1` | 右 | `hurt/scared` | `顫抖` | 沒、沒什麼！家事！ | N-nothing! Chores! |  |
| 04 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 我寫不完耶。有三張紙。 | I can't finish mine. I'm on page three. |  |
| 05 | 旁白 | — | — | `平` | 紫色的寶箱一口吃掉清單，打算明天再消化。 | A purple chest ate the lists, planning to digest them tomorrow. | `shake` |

### 第 33 關

#### 第 33 關・開場　今天的一小步　`c3-33a`

- **場景**：`c3` 櫻花山｜第 37 天・清晨
- **站位**：左＝愛子｜右＝小灰、{HERO}
- **演出**：村民一人做一件小事，花瓣往下掉了一公分。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 不倒翁今天掃了地。骷髏兵今天把自己組好了。 | The daruma swept the floor today. The skeletons put themselves together today. |  |
| 02 | 小灰 `n1` | 右 | `idle/surprised` | `急促` | 花瓣，動了！一點點！ | The petals moved! A little! |  |
| 03 | 愛子 `h5` | 左 | `win/happy` | `清脆` | 真的！往下掉了，一粒米那麼多！ | They did! They fell by one grain of rice! |  |
| 04 | 旁白 | — | — | `平` | 金色的史萊姆從樹上滴下來，把花瓣又黏住了。 | Golden slime dripped from the tree and stuck the petals in place again. | `shake` |
| 05 | {HERO} `h0` | 右 | `attack/angry` | `急促` | 好不容易動了！快擦掉！ | They finally moved! Wipe it off! |  |

### 第 34 關

#### 第 34 關・開場　晚安之前　`c3-34a`

- **場景**：`c3` 櫻花山｜第 37 夜
- **站位**：左＝亞瑟、{HERO}｜右＝安娜、愛子
- **演出**：洛倫留下的字條，提醒他們時間不多。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | 樹上有劍痕。是洛倫，從這裡經過。 | There are sword marks on the tree. Loren came through here. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/normal` | `輕柔` | 留了字。「雷雲塔的燈，不太對勁。」 | There's a note. "Something's wrong with the light in Thunder Tower." |  |
| 03 | 愛子 `h5` | 右 | `hurt/scared` | `顫抖` | 是依娜的塔！燈一直亮著…… | That's Ena's tower! Her light's been on this whole time... |  |
| 04 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 春天叫醒了，馬上就去！ | As soon as we wake up spring, we're going! |  |
| 05 | 旁白 | — | — | `平` | 金色的蝙蝠飛過，翅膀的聲音像在笑。 | Golden bats flew past. Their wings sounded like laughter. | `shake` |

### 第 35 關（Boss）

#### 第 35 關・開場　借出去的三秒　`c3-35a`

- **場景**：`c3` 櫻花山｜第 38 天・清晨
- **站位**：左＝安娜、墮落・愛子｜右＝墮落・愛子、{HERO}
- **演出**：Boss：愛子的霧影。第一章第 10 關那三秒花瓣的真相。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・愛子 `h5!` | 右 | `idle/hollow` | `低沉` | 只要三秒。……整座山的春天，都給你。 | Just three seconds. ...Take the whole mountain's spring. | `fog` `petal` |
| 02 | 安娜 `h2` | 左 | `idle/surprised` | `急促` | 三秒。……是那時候的花瓣。 | Three seconds. ...Those were the petals from that day. |  |
| 03 | {HERO} `h0` | 右 | `idle/surprised` | `急促` | 救了安娜的三秒，是你給的？ | You gave us the three seconds that saved Anna? |  |
| 04 | 墮落・愛子 `h5!` | 左 | `idle/sad` | `輕柔` | 給了，春天就會不見。我知道的。 | I knew spring would disappear if I did. |  |
| 05 | 墮落・愛子 `h5!` | 左 | `idle/corrupted` | `低沉` | 可是……有人在哭…… | But... someone was crying... | `red` |
| 06 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 謝謝你！我們是來還你的！ | Thank you! We came to give it back! |  |

#### 第 35 關・戰後　還你一個春天　`c3-35b`

- **場景**：`c3` 櫻花山｜第 38 天・清晨
- **站位**：左＝愛子、{HERO}｜右＝安娜
- **演出**：安娜難得直接道謝。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 愛子。……謝謝。那三秒，我收到了。 | Aiko. ...Thank you. I got those three seconds. | `clear` |
| 02 | 愛子 `h5` | 左 | `idle/shy` | `輕柔` | 咦？我以為，沒有人會知道…… | Huh? I thought nobody would ever know... |  |
| 03 | 安娜 `h2` | 右 | `idle/shy` | `輕柔` | 欠你的春天，我會還。今天就還。 | I owe you a spring. I'll pay it back. Today. |  |
| 04 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 安娜說謝謝了！大家快記下來！ | Anna said thank you! Somebody write it down! |  |
| 05 | 安娜 `h2` | 右 | `attack/angry` | `急促` | 你，閉嘴。 | You. Zip it. |  |
| 06 | 旁白 | — | — | `平` | 愛子的影子笑了，變成一片花瓣，落在種子上。 | Aiko's shadow smiled, turned into a petal, and landed on the seed. | `white` `petal` |

### 第 36 關

#### 第 36 關・開場　發芽　`c3-36a`

- **場景**：`c3` 櫻花山｜第 38 天・上午
- **站位**：左＝愛子、{HERO}｜右＝小灰、亞瑟
- **演出**：種子冒出一點綠色。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 小灰 `n1` | 右 | `win/happy` | `清脆` | 發芽了！種子，發芽了！ | It sprouted! The seed sprouted! |  |
| 02 | 愛子 `h5` | 左 | `win/happy` | `清脆` | 小灰，你每天都坐在這裡陪它呢。 | Ash, you've sat here with it every day. |  |
| 03 | 亞瑟 `h1` | 右 | `idle/shy` | `輕柔` | 不知道為什麼，我有點想哭。 | I don't know why, but I feel like crying. |  |
| 04 | 旁白 | — | — | `平` | 金色的小幽靈飄過來：「芽好小，明天再長吧。」 | Golden ghosts floated over. "It's so small. It can grow tomorrow." | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 它今天就要長！不要吵它！ | It's growing today! Leave it alone! |  |

### 第 37 關

#### 第 37 關・開場　大呵欠　`c3-37a`

- **場景**：`c3` 櫻花山｜第 38 天・下午
- **站位**：左＝{HERO}｜右＝安娜、喵丸
- **演出**：山頂有一張巨大的床，棉被是雲。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 呵欠的聲音，是從山頂的雲裡來的。 | The yawning is coming from the cloud on the peak. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 雲上面有一張床！ | There's a bed on top of that cloud! |  |
| 03 | 喵丸 `h4` | 右 | `idle/normal` | `輕柔` | 我偵察過了。睡得很熟，還有五個鬧鐘，喵。 | I scouted it. Fast asleep. Five alarm clocks, meow. |  |
| 04 | 旁白 | — | — | `平` | 金色的毒菇噴出瞌睡粉，大家的眼皮變重了。 | Golden mushrooms puffed out sleeping powder. Everyone's eyes grew heavy. | `shake` |
| 05 | {HERO} `h0` | 左 | `idle/tired` | `低沉` | 不可以……睡……今天的事……今天…… | Can't... sleep... Today's work... today... |  |

### 第 38 關

#### 第 38 關・開場　五個鬧鐘　`c3-38a`

- **場景**：`c3` 櫻花山｜第 38 天・黃昏
- **站位**：左＝{HERO}｜右＝安娜、瑪莉亞
- **演出**：五個鬧鐘都設定在「明天」。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 五個鬧鐘，全部設定在明天。 | Five alarm clocks. All set for tomorrow. |  |
| 02 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 改成現在！ | Set them to now! |  |
| 03 | 瑪莉亞 `h9` | 右 | `hurt/scared` | `顫抖` | {HERO}，等一下，五個一起響會—— | {HERO}, wait, if all five go off at once-- |  |
| 04 | 旁白 | — | — | `平` | 鈴——！金色的獨眼怪全都被吵醒，氣得發紅。 | RIIING! The golden eyes all woke up, red with rage. | `shake` |
| 05 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | ……對不起！ | ...Sorry! |  |

### 第 39 關

#### 第 39 關・開場　床邊的衛兵　`c3-39a`

- **場景**：`c3` 櫻花山｜第 38 夜
- **站位**：左＝喵丸｜右＝亞瑟、安娜
- **演出**：骷髏衛兵邊站崗邊打瞌睡。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/confused` | `輕柔` | 衛兵站著睡著了。 | The guards are asleep on their feet. |  |
| 02 | 喵丸 `h4` | 左 | `idle/smug` | `清脆` | 從旁邊過去。跟著我的腳印，喵。 | We'll go around. Follow my footprints, meow. |  |
| 03 | 旁白 | — | — | `平` | {HERO}打了一個好大的噴嚏。 | {HERO} let out a gigantic sneeze. | `shake` |
| 04 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 我就知道。 | I knew it. |  |
| 05 | 旁白 | — | — | `平` | 金色的骷髏兵同時張開眼睛。 | The golden skeletons all opened their eyes at once. |  |

### 第 40 關（Boss）

#### 第 40 關・開場　明天再說大王　`c3-40a`

- **場景**：`c3` 櫻花山｜第 39 天・凌晨
- **站位**：左＝{HERO}、安娜、愛子｜右＝明天再說大王
- **演出**：Boss：新魔王「明天再說」。戴睡帽、抱枕頭、說話邊打呵欠。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 明天再說大王 `n9` | 右 | `idle/tired` | `低沉` | 呼啊……誰啊……明天再來打，好不好？ | Yaaawn... Who is it...? Can we fight tomorrow? | `fog` |
| 02 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 不好！把春天還來！ | No! Give back spring! |  |
| 03 | 明天再說大王 `n9` | 右 | `win/happy` | `清脆` | 春天？明天會開的。明天，一定。 | Spring? It'll bloom tomorrow. Tomorrow, for sure. |  |
| 04 | 安娜 `h2` | 左 | `idle/serious` | `低沉` | 你三十九天前，也是這樣說的。 | You said that thirty-nine days ago, too. |  |
| 05 | 明天再說大王 `n9` | 右 | `idle/smug` | `清脆` | 對啊。所以「明天」永遠都在，多好。 | Exactly. So there's always a tomorrow. Isn't it nice? |  |
| 06 | 愛子 `h5` | 左 | `attack/brave` | `急促` | 不好！我的布丁，賞味期限是今天！ | It's not nice! My pudding expires today! |  |

#### 第 40 關・戰後　明天再認輸　`c3-40b`

- **場景**：`c3` 櫻花山｜第 39 天・清晨
- **站位**：左＝{HERO}、芙蕾｜右＝明天再說大王、愛子
- **演出**：打贏了，大王卻把輸也拖到明天，直接睡回去。好笑又氣人。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 明天再說大王 `n9` | 右 | `idle/tired` | `低沉` | 啊，輸了。……那，明天再認輸。 | Ah, I lost. ...Then I'll admit it tomorrow. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 咦？可以這樣嗎？ | Huh? Is that allowed? |  |
| 03 | 明天再說大王 `n9` | 右 | `win/happy` | `清脆` | 晚安。 | Good night. | `fog` |
| 04 | 旁白 | — | — | `平` | 大王拉上棉被。床，又飄高了一層樓。 | The King pulled up his blanket. The bed floated one floor higher. |  |
| 05 | 芙蕾 `h6` | 左 | `attack/angry` | `急促` | 根本沒有用。打贏了也一樣。 | That did nothing. Even though we won. |  |
| 06 | 愛子 `h5` | 右 | `idle/sad` | `輕柔` | ……因為我們，也都還有拖著沒做的事。 | ...Because we all still have things we've been putting off. |  |
| 07 | 旁白 | — | — | `平` | 大家都低下頭，看著自己的清單。 | Everyone looked down at their own lists. | `dim` |

### 第 41 關

#### 第 41 關・開場　搬走今天的石頭　`c3-41a`

- **場景**：`c3` 櫻花山｜第 39 天・上午
- **站位**：左＝{HERO}｜右＝愛子、安娜
- **演出**：一人完成一件。首先是主角整理背包，挖出發霉飯糰。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `attack/brave` | `急促` | 從今天開始！一個人，做一件！ | Starting today! One thing each! |  |
| 02 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | 我先！我要整理背包……咦，這是什麼？ | Me first! I'll clean out my bag... Huh, what's this? |  |
| 03 | 安娜 `h2` | 右 | `hurt/scared` | `顫抖` | 不要動。那是三個月前的飯糰。 | Don't move. That rice ball is three months old. |  |
| 04 | 旁白 | — | — | `平` | 飯糰滾下山，撞醒了金色的石巨人。 | The rice ball rolled downhill and woke a golden stone giant. | `shake` |
| 05 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 對不起！我今天就丟！ | Sorry! I'll throw it out today! |  |

### 第 42 關

#### 第 42 關・開場　欠了一年的信　`c3-42a`

- **場景**：`c3` 櫻花山｜第 39 天・下午
- **站位**：左＝瑪莉亞、{HERO}｜右＝芙蕾
- **演出**：芙蕾寫信給自己家的城堡，邀請大家去玩。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 芙蕾 `h6` | 右 | `idle/shy` | `輕柔` | 我拖著的事……是一封邀請函。 | What I've been putting off... is an invitation. |  |
| 02 | 瑪莉亞 `h9` | 左 | `win/happy` | `清脆` | 「我的城堡很大。歡迎來玩。」 | "My castle is big. Please come and visit." |  |
| 03 | 芙蕾 `h6` | 右 | `idle/shy` | `輕柔` | 不要念出來！ | Don't read it out loud! |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 我要去！我現在就報名！ | I'm going! Sign me up right now! |  |
| 05 | 旁白 | — | — | `平` | 金色的食人花伸長脖子，想把邀請函也吃掉。 | A golden flower stretched its neck to eat the invitation. | `shake` |

### 第 43 關

#### 第 43 關・開場　不響的鈴鐺　`c3-43a`

- **場景**：`c3` 櫻花山｜第 39 天・黃昏
- **站位**：左＝愛子｜右＝喵丸
- **演出**：喵丸拿出鈴鐺裡的棉花，今天讓它響。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 喵丸 `h4` | 右 | `idle/shy` | `輕柔` | 愛子。鈴鐺……其實塞了棉花，喵。 | Aiko. The bell... I stuffed it with cotton, meow. |  |
| 02 | 愛子 `h5` | 左 | `win/happy` | `清脆` | 我知道喔。 | I know. |  |
| 03 | 喵丸 `h4` | 右 | `idle/surprised` | `急促` | 你知道？ | You knew? |  |
| 04 | 愛子 `h5` | 左 | `win/happy` | `清脆` | 因為你每次來，我都聽不見。可是都有找到你！ | I can never hear you coming. But I always find you anyway! |  |
| 05 | 旁白 | — | — | `平` | 喵丸拿出棉花。叮鈴。金色的蜘蛛被鈴聲引了過來。 | Nekomaru pulled out the cotton. Jingle. The sound drew a golden spider. | `shake` |

### 第 44 關

#### 第 44 關・開場　唱給山聽　`c3-44a`

- **場景**：`c3` 櫻花山｜第 40 天・上午
- **站位**：左＝瑪莉亞｜右＝小灰、芙蕾
- **演出**：花又往下掉了一截，瑪莉亞要辦花見歌唱大賽。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 小灰 `n1` | 右 | `win/happy` | `清脆` | 花瓣，掉到這麼低了！ | The petals are this low now! |  |
| 02 | 瑪莉亞 `h9` | 左 | `win/happy` | `清脆` | 今天來辦賞花歌唱大賽吧。不改期。 | Let's hold a flower-viewing song contest today. No rain checks. |  |
| 03 | 芙蕾 `h6` | 右 | `idle/surprised` | `急促` | 今天？我還沒有練習…… | Today? I haven't practiced... |  |
| 04 | 瑪莉亞 `h9` | 左 | `idle/smug` | `清脆` | 所以才要今天。 | That's exactly why it's today. |  |
| 05 | 旁白 | — | — | `平` | 金色的鐵螯蟹也來報名，用剪刀打拍子。 | A golden crab came to sign up, too, clicking the beat with its claws. | `shake` |

### 第 45 關（Boss）

#### 第 45 關・開場　花見歌唱大賽　`c3-45a`

- **場景**：`c3` 櫻花山｜第 40 天・下午
- **站位**：左＝{HERO}、瑪莉亞｜右＝瑪莉亞、安娜、{HERO}
- **演出**：Boss：瑪莉亞，切磋。全山觀眾，連不倒翁都來了。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 瑪莉亞 `h9` | 右 | `win/happy` | `清脆` | 第一位上台的人，請跟我對唱。 | First singer on stage, please sing with me. |  |
| 02 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 我來！先說好，很難聽！ | I'll do it! Fair warning, it's terrible! |  |
| 03 | 安娜 `h2` | 右 | `hurt/scared` | `顫抖` | 大家，耳塞。 | Everybody, earplugs. |  |
| 04 | 瑪莉亞 `h9` | 左 | `idle/smug` | `清脆` | 我可不會手下留情喔。 | I won't go easy on you. |  |
| 05 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 啦——————！ | Laaaaaaaa! |  |

#### 第 45 關・戰後　唱給亞瑟聽的歌　`c3-45b`

- **場景**：`c3` 櫻花山｜第 40 天・下午
- **站位**：左＝亞瑟、安娜｜右＝瑪莉亞
- **演出**：瑪莉亞悄悄推亞瑟一把。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 瑪莉亞 `h9` | 右 | `win/happy` | `清脆` | 你贏了。山，都被你唱醒了。 | You win. You sang the mountain awake. |  |
| 02 | 瑪莉亞 `h9` | 右 | `idle/normal` | `輕柔` | 下一位……亞瑟。你有話想說，對吧？ | Next up... Arthur. You have something to say, don't you? |  |
| 03 | 亞瑟 `h1` | 左 | `hurt/scared` | `顫抖` | 我？我、我還沒織……不是，還沒準備好！ | Me? I, I haven't finished knit-- I mean, I'm not ready! |  |
| 04 | 瑪莉亞 `h9` | 右 | `win/happy` | `清脆` | 好適合寫成歌的表情。 | That face deserves its own song. |  |
| 05 | 安娜 `h2` | 左 | `idle/shy` | `輕柔` | ……唱歌就唱歌。看我做什麼。 | ...Just sing. Why are you looking at me? |  |
| 06 | 旁白 | — | — | `平` | 亞瑟握緊背包。裡面，還差最後十針。 | Arthur gripped his bag. Inside, only ten stitches were left. |  |

### 第 46 關

#### 第 46 關・開場　最後十針　`c3-46a`

- **場景**：`c3` 櫻花山｜第 40 天・黃昏
- **站位**：左＝{HERO}、芙蕾｜右＝喵丸
- **演出**：亞瑟躲在樹後織，全員假裝沒看到。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 亞瑟躲在樹後面，飛快地織著。 | Behind a tree, Arthur was knitting as fast as possible. |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 亞瑟在做—— | What's Arthur-- |  |
| 03 | 喵丸 `h4` | 右 | `idle/serious` | `低沉` | 沒看到，喵。 | We saw nothing, meow. |  |
| 04 | 芙蕾 `h6` | 左 | `idle/serious` | `低沉` | 我也沒看到。綠色的，很好看。 | Neither did I. It's green, and very nice. |  |
| 05 | 旁白 | — | — | `平` | 金色的殼蝸牛咬住了毛線的另一頭。 | A golden snail bit the other end of the yarn. | `shake` |

### 第 47 關

#### 第 47 關・開場　畫完最後一頁　`c3-47a`

- **場景**：`c3` 櫻花山｜第 40 夜
- **站位**：左＝{HERO}、小灰｜右＝愛子、{HERO}
- **演出**：愛子寫完暑假作業，最後一頁畫了大家。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `win/happy` | `清脆` | 寫完了！去年的暑假作業！ | Done! My summer homework from last year! |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 去年的？ | From last year? |  |
| 03 | 愛子 `h5` | 右 | `win/happy` | `清脆` | 最後一頁是「我的朋友」。大家都有喔！ | The last page is "My Friends." Everyone's in it! |  |
| 04 | 小灰 `n1` | 左 | `idle/surprised` | `急促` | 這個灰灰的……是我？ | This gray one... is me? |  |
| 05 | 旁白 | — | — | `平` | 金色的咬人書聞到剛寫完的作業，撲了過來。 | A golden book smelled fresh homework and pounced. | `shake` |
| 06 | {HERO} `h0` | 右 | `attack/angry` | `急促` | 寫了一年的！不准吃！ | That took a year! Don't you dare! |  |

### 第 48 關

#### 第 48 關・開場　還沒說出口的話　`c3-48a`

- **場景**：`c3` 櫻花山｜第 41 天・清晨
- **站位**：左＝亞瑟、{HERO}｜右＝安娜
- **演出**：安娜問亞瑟有沒有話說，雨傘擋在中間。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 亞瑟。你是不是有東西，要給我？ | Arthur. Do you have something for me? |  |
| 02 | 亞瑟 `h1` | 左 | `hurt/scared` | `顫抖` | 還、還沒有！還有三針！ | N-not yet! Three more stitches! |  |
| 03 | 安娜 `h2` | 右 | `idle/smug` | `清脆` | 針？ | Stitches? |  |
| 04 | 旁白 | — | — | `平` | 金色的破傘剛好打開，擋在兩個人中間。 | A golden umbrella popped open right between them. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 傘啊！看一下氣氛好不好！ | Hey, umbrella! Read the room! |  |

### 第 49 關

#### 第 49 關・開場　祭典前夕　`c3-49a`

- **場景**：`c3` 櫻花山｜第 41 天・黃昏
- **站位**：左＝{HERO}｜右＝愛子、亞瑟
- **演出**：攤子搭好了，燈籠全亮。天上只剩一張床。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `win/happy` | `清脆` | 攤子搭好了！燈籠也掛好了！ | The stalls are up! The lanterns, too! |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 清單全部做完……等等，還有誰？ | The list is all done... Wait, who's left? |  |
| 03 | 旁白 | — | — | `平` | 大家一起看著亞瑟。 | Everyone looked at Arthur. |  |
| 04 | 亞瑟 `h1` | 右 | `attack/brave` | `急促` | ……一針。今天，一定織完。 | ...One stitch. I'll finish it today. I promise. |  |
| 05 | 旁白 | — | — | `平` | 金色的燈籠怪跳了出來。它明天才想上班。 | A golden lantern jumped out. It didn't want to work until tomorrow. | `shake` |

### 第 50 關（Boss）

#### 第 50 關・開場　今天就織完　`c3-50a`

- **場景**：`c3` 櫻花山｜第 41 夜
- **站位**：左＝愛子、芙蕾、亞瑟｜右＝明天再說大王、喵丸、{HERO}
- **演出**：完結 Boss：明天再說大王。祭典燈火下，大家一人說一件今天做完的事。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 明天再說大王 `n9` | 右 | `idle/tired` | `低沉` | 呼啊……怎麼，又是今天啊…… | Yaaawn... What, it's today again...? | `fog` |
| 02 | 愛子 `h5` | 左 | `attack/brave` | `急促` | 我今天寫完作業了！ | I finished my homework today! |  |
| 03 | 喵丸 `h4` | 右 | `attack/brave` | `急促` | 我今天，讓鈴鐺響了，喵！ | I let my bell ring today, meow! |  |
| 04 | 芙蕾 `h6` | 左 | `attack/brave` | `急促` | 我今天，把邀請函寄出去了！ | I mailed my invitation today! |  |
| 05 | 明天再說大王 `n9` | 右 | `hurt/scared` | `顫抖` | 不要一直說今天！我會睡不著的！ | Stop saying "today"! I won't be able to sleep! |  |
| 06 | 亞瑟 `h1` | 左 | `attack/brave` | `急促` | 最後一針。圍巾，今天就織完！ | The last stitch. I'm finishing this scarf today! | `white` |
| 07 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 明天的事，明天再說！今天的，今天做！ | Leave tomorrow for tomorrow! Today is for today! |  |

#### 第 50 關・戰後　歪的　`c3-50b`

- **場景**：`c3` 櫻花山｜第 41 夜
- **站位**：左＝愛子、亞瑟｜右＝明天再說大王、安娜
- **演出**：花瓣落下。圍巾是歪的。全章最安靜、最甜的一段。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 明天再說大王 `n9` | 右 | `idle/sad` | `輕柔` | 其實……我不是愛睡。是怕做不好。 | The truth is... I'm not lazy. I'm scared I'll do it wrong. |  |
| 02 | 愛子 `h5` | 左 | `win/happy` | `清脆` | 做不好也沒關係喔。我的作業，錯了一半！ | It's okay to get it wrong. Half my homework was wrong! |  |
| 03 | 明天再說大王 `n9` | 右 | `idle/surprised` | `急促` | ……那，我今天，可以起床嗎？ | ...Then can I get up today? | `clear` |
| 04 | 旁白 | — | — | `平` | 大王下了床。滿山的花瓣，一起落了下來。 | The King got out of bed. All over the mountain, the petals came down. | `petal` |
| 05 | 亞瑟 `h1` | 左 | `idle/shy` | `輕柔` | 安娜。這個……送你。織歪了，對不起。 | Anna. This... is for you. It came out crooked. Sorry. |  |
| 06 | 安娜 `h2` | 右 | `idle/shy` | `輕柔` | ……真的是歪的。 | ...It really is crooked. |  |
| 07 | 安娜 `h2` | 右 | `win/happy` | `清脆` | 我喜歡歪的東西。 | I like crooked things. | `petal` |

#### 第 50 關・章末動畫　第三章完結　`c3-50c`

- **場景**：`c3` 櫻花山｜第 42 天・早晨
- **站位**：左＝小灰、亞瑟、愛子｜右＝明天再說大王、{HERO}、小灰
- **演出**：祭典結束的早晨。結尾看到雷雲塔的閃電。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 點心鋪多了一位新店員。睡帽換成了頭巾。 | The sweet shop had a new clerk. He'd traded his nightcap for a headscarf. |  |
| 02 | 明天再說大王 `n9` | 右 | `win/happy` | `清脆` | 歡迎光臨。今天，也有開喔。 | Welcome. We're open today, too. |  |
| 03 | 小灰 `n1` | 左 | `win/happy` | `清脆` | 我留下。看著樹。它今天，也長高了。 | I'm staying to watch the tree. It got taller today, too. |  |
| 04 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 約好了，再一次見！ | It's a promise. See you, again! |  |
| 05 | 亞瑟 `h1` | 左 | `idle/confused` | `輕柔` | 小灰，我們以前……是不是一起走過很遠的路？ | Ash, did we once... walk a very long way together? |  |
| 06 | 小灰 `n1` | 右 | `win/happy` | `清脆` | 嗯。你忘記了，也沒關係。我記得。 | Mm. It's okay if you forgot. I remember. |  |
| 07 | 旁白 | — | — | `平` | 遠方，雷雲塔的閃電劈了下來。鐘聲，敲了十三下。 | Far away, lightning struck Thunder Tower. The clock rang thirteen times. | `dim` |
| 08 | 愛子 `h5` | 左 | `idle/serious` | `低沉` | 依娜還沒有睡。我們去送飯糰吧。 | Ena still isn't sleeping. Let's bring her some rice balls. |  |
| 09 | 旁白 | — | — | `平` | 第三章　完 | End of Chapter Three. |  |
