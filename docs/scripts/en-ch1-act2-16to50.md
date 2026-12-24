# 英文版第一章・第 16～50 關完整分鏡劇本

> 接在[第 1～15 關](en-chapter1-script.md)後面，第 50 關把第一章完全收掉。這份是劇本，還沒接進遊戲。
> 日文版同一段時間的故事：[jp-arthur-arc.md](jp-arthur-arc.md)｜十章大綱：[chapter-50-structure.md](chapter-50-structure.md)

- [1. 怎麼讀](#1-怎麼讀)
- [2. 這 35 關在演什麼](#2-這-35-關在演什麼)
- [3. 小灰和守燈人](#3-小灰和守燈人)
- [4. 完整劇本](#4-完整劇本)
- [5. 伏筆對照表](#5-伏筆對照表)
- [6. 接進遊戲時要注意](#6-接進遊戲時要注意)

---

## 1. 怎麼讀

**主角名字 `{HERO}`**：有取名就顯示玩家的名字，沒取名顯示「梅拉」。名牌、台詞、旁白都一樣。旁白不用「他」或「她」稱呼主角，因為不知道玩家的性別。

**滴滴聲**：打字時發出的短音，用 6 種語氣表現情緒。

| 語氣 | 什麼時候用 | 建議聲音 |
|---|---|---|
| `清脆` | 開心、得意 | 音高 ×1.25，速度正常 |
| `輕柔` | 溫柔、疑惑、日常 | 音高 ×1.0，音量 60% |
| `急促` | 大喊、戰鬥 | 音高 ×1.1，速度 ×1.4 |
| `低沉` | 嚴肅、疲倦、反派 | 音高 ×0.75，速度 ×0.8 |
| `顫抖` | 害怕、快哭出來 | 音高上下抖動，偶爾漏一聲 |
| `無聲` | 說不出話、崩潰 | 不發聲，字慢慢出現 |

旁白固定用 `平`：很小聲的紙張聲，沒有情緒。每個角色再乘上自己的基本音高，例如福德 0.7、亞瑟 0.85、主角 1.15、小灰 1.5。

**表情**：10 種 `normal`、`happy`、`angry`、`sad`、`surprised`、`shy`、`smug`、`scared`、`tired`、`confused`，跟 `hero-expr.js` 的名稱一樣。

**特效**：`shake` 震動、`fog` 起霧、`clear` 霧散、`white` 白光、`dim` 變暗、`hit` 斬擊、`outr` 右邊的人退場，都是 `vn-dialogue.js` 現在就有的。

## 2. 這 35 關在演什麼

**一句話**：大家想去港灣城，路卻被一句「算了」吃掉了。

| 關卡 | 段落 | 發生什麼 | Boss |
|---|---|---|---|
| 16～20 | 繞圈 | 一直回到村口。守燈人、小灰登場 | 🤝 安娜 |
| 21～25 | 線索 | 路牌被「像枕頭的東西」咬過 | 🔥 路牌石巨人 |
| 26～30 | 真相 | 每說一次「算了」，霧就多一點 | 🤝 福德 |
| 31～35 | 下坡 | 剛修好的全毀，村民一個一個放棄 | 🤝 亞瑟 |
| 36～40 | 谷底 | 單字簿碎了，主角自己也說了「算了」 | 👹 算了大王（打贏卻輸了） |
| 41～45 | 站起來 | 發現自己多背的那一次 | 🤝 洛倫 |
| 46～50 | 完結 | 全村一起喊「再一次」 | 👹 **算了大王・完結** |

**整章的答案藏在一個數學題裡**：忘了十次，背了十一次。多的那一次，就是 again。第 30 關福德問過，第 43 關才懂，第 50 關用來贏。

## 3. 小灰和守燈人

### 小灰　`n1`

- **性別**：小男生，旁白用「他」。
- **外型**：灰色絨毛球、大耳朵、短短的腳。難過時身體會變透明。
- **個性**：膽小、貪吃、很黏人。不會說自己的話，只會重複聽到的句子。
- **成長線**：亂學（19）→ 挑時機學（38）→ 選好話來學（46）→ 說出第一句自己的話（49）→ 帶全村大喊（50）。
- **名字**：英文版裡**還沒有名字**，名牌顯示「？？？」，旁白叫他「灰色的小東西」。「小灰」是日文版第二章愛子幫他取的。
- **去向**：第 50 關後聞到花香，自己往迷霧森林走，接日文版第二章。

### 守燈人　`n2`

- **性別**：女性，看不出年紀，旁白用「她」。選女性，是因為現有的長輩角色（福德、亞歷山大）都是老爺爺型，她站在旁邊不會撞型。
- **外型**：深藍長斗篷、提一盞藍火油燈，臉一半在陰影裡。
- **個性**：說話很慢、很有禮貌，不管幾點都說「晚安」。不生氣，只是累。
- **祕密**：從有第一個字的那天就在點燈，從來沒有人跟她說過謝謝。
- **成長線**：來點燈（17）→ 聊到自己的累（26）→ 把燈吹熄（39）→ 聽到第一句「謝謝你」（48）→ 照亮整條路，第一次說「早安」（50）。
- **名字**：她忘了自己的名字。這條線留到日文版第五章才收。

---

## 4. 完整劇本

### 第 16～20 關　繞圈的隊伍

**第 16 關**

#### 開場　又是這棵樹　`c1-16a`

- **場景**：`c1` 新手村｜第 2 天・夜裡
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：下雨。同一棵歪脖子樹從左邊滑過三次，鏡頭完全一樣，當成笑點演。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 港灣城就在前面！我聞到海了！ | Harbor City is right ahead! I can smell the sea! |  |
| 02 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 這棵樹，我們看到第三次了。 | This is the third time we've seen this tree. |  |
| 03 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 說不定……是三棵雙胞胎？ | Maybe... they're twins? Three of them? |  |
| 04 | 旁白 | — | — | `平` | 路邊的破傘，忽然自己打開了。 | A broken umbrella by the road suddenly opened by itself. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 連傘都來擋路！讓開！ | Even umbrellas are in our way! Move! |  |

#### 戰後　影子的回憶　`c1-16b`

- **場景**：`c1` 新手村｜第 2 天・夜裡
- **站位**：左＝{HERO}、安娜｜右＝亞瑟
- **演出**：月光出來。亞瑟腳下的影子慢慢變成藍色。這一段跟日文版亞瑟線直接相接。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/surprised` | `輕柔` | 影子回來以後，我想起來了。 | Now that my shadow is back, I remember. |  |
| 02 | 亞瑟 `h1` | 右 | `idle/sad` | `低沉` | 昨天有一整天，我在海邊。 | Yesterday, I spent a whole day by the sea. |  |
| 03 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 什麼？你怎麼去的？ | What? How did you get there? |  |
| 04 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | 穿過霧。代價是忘記那一天。 | Through the fog. The price was forgetting that day. |  |
| 05 | 亞瑟 `h1` | 右 | `idle/normal` | `低沉` | 唱第十個字的人，叫瑪莉亞。 | The one who sang the tenth word is called Maria. |  |
| 06 | 旁白 | — | — | `平` | 亞瑟的影子站了起來，向海邊敬了個禮。 | Arthur's shadow stood up and saluted toward the sea. | `white` |
| 07 | 亞瑟 `h1` | 右 | `idle/happy` | `輕柔` | 它想先去幫忙。我讓它去了。 | It wants to go ahead and help. I let it go. |  |
| 08 | 安娜 `h2` | 左 | `idle/confused` | `輕柔` | 所以你現在……沒有影子？ | So now you... don't have a shadow? |  |

**第 17 關**

#### 開場　藍色的燈　`c1-17a`

- **場景**：`c1` 新手村｜第 2 天・深夜
- **站位**：左＝{HERO}｜右＝守燈人（剪影）、守燈人
- **演出**：全暗，只有一盞藍色油燈慢慢靠近。守燈人第一次登場，先看到燈，再看到人。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 路牌上一個字都沒有。每條路，看起來都一樣。 | Every sign was blank. Every road looked the same. | `dim` |
| 02 | 守燈人（剪影） `n2?` | 右 | `idle/normal` | `低沉` | 晚安。這麼晚了，還在趕路？ | Good evening. Still on the road, so late? |  |
| 03 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 鬼、鬼、鬼——！ | G-g-g-ghost! |  |
| 04 | 守燈人 `n2` | 右 | `idle/tired` | `輕柔` | 我只是來點燈的。 | I'm only here to light the lamps. |  |
| 05 | 旁白 | — | — | `平` | 她身後的燈籠，張開了一張大嘴。 | Behind her, a lantern opened its huge mouth. | `shake` |
| 06 | 守燈人 `n2` | 右 | `idle/normal` | `輕柔` | 啊。這一盞，不是我的。 | Ah. That one isn't mine. |  |

#### 戰後　只剩一半的字　`c1-17b`

- **場景**：`c1` 新手村｜第 2 天・深夜
- **站位**：左＝{HERO}、亞瑟｜右＝守燈人
- **演出**：藍光照上路牌，字浮出來又淡掉。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 藍色的光照上路牌，浮出半個字。 | The blue light touched the sign. Half a word appeared. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 「海」！往這邊！你好厲害！ | "Sea"! This way! You're amazing! |  |
| 03 | 守燈人 `n2` | 右 | `idle/shy` | `輕柔` | ……很久沒有人這樣說了。 | ...No one has said that in a long time. |  |
| 04 | 亞瑟 `h1` | 左 | `idle/confused` | `輕柔` | 請問，您的名字是？ | May I ask your name? |  |
| 05 | 守燈人 `n2` | 右 | `idle/sad` | `低沉` | 守燈的人，不需要名字。晚安。 | A lampkeeper doesn't need a name. Good night. |  |
| 06 | 旁白 | — | — | `平` | 她走遠後，那半個字，又熄掉了。 | When she was gone, the half word faded away again. | `outr` |

**第 18 關**

#### 開場　第一聲「算了」　`c1-18a`

- **場景**：`c1` 新手村｜第 3 天・早晨
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：麵包店。老闆把亮著的招牌一塊一塊拆下來。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 老闆把招牌拆下來：「算了，反正會再不見。」 | The baker took down his sign. "Never mind. It'll vanish again." |  |
| 02 | {HERO} `h0` | 左 | `hurt/surprised` | `急促` | 不行啦！十個麵包還沒賣完！ | No way! You still have ten buns to sell! |  |
| 03 | 旁白 | — | — | `平` | 角落裡，有個小小的聲音跟著說：「算了。」 | From the corner, a tiny voice repeated, "Never mind." |  |
| 04 | 安娜 `h2` | 右 | `idle/confused` | `低沉` | 剛剛，是誰在學他說話？ | Who was that, copying him just now? |  |
| 05 | 旁白 | — | — | `平` | 一個紅通通的不倒翁，氣呼呼地滾了出來。 | An angry red daruma doll came rolling out. | `shake` |
| 06 | {HERO} `h0` | 左 | `attack/confused` | `急促` | 你也想買麵包嗎！ | Do you want some bread, too? |  |

#### 戰後　越長越高的霧　`c1-18b`

- **場景**：`c1` 新手村｜第 3 天・早晨
- **站位**：左＝安娜、{HERO}｜右＝亞瑟
- **演出**：老闆每說一次「算了」，窗外的霧就高一點。只讓安娜發現。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | 村裡還有很多招牌沒有亮。 | There are still so many dark signs in the village. |  |
| 02 | 安娜 `h2` | 左 | `idle/confused` | `低沉` | 窗外的霧，好像比早上高了。 | The fog outside looks taller than this morning. |  |
| 03 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 高也沒關係，我跳得更高！ | Let it! I can jump even higher! |  |

**第 19 關**

#### 開場　灰色的小東西　`c1-19a`

- **場景**：`c1` 新手村｜第 3 天・下午
- **站位**：左＝{HERO}｜右＝？？？、？？？（小灰）
- **演出**：小灰第一次露臉：從草叢探出兩隻耳朵，嘴邊全是麵包屑。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `hurt/surprised` | `急促` | 我的麵包呢？少了三個！ | Where's my bread? Three buns are missing! |  |
| 02 | ？？？ `n1?` | 右 | `idle/scared` | `顫抖` | ……少了三個。 | ...Three buns are missing. |  |
| 03 | {HERO} `h0` | 左 | `idle/normal` | `急促` | 誰？誰在學我說話？ | Who? Who's copying me? |  |
| 04 | ？？？（小灰） `n1` | 右 | `idle/confused` | `清脆` | 誰？誰在學我說話？ | Who? Who's copying me? |  |
| 05 | 旁白 | — | — | `平` | 草叢燒起一團狐火。灰色的小東西，嚇得抱住{HERO}的腳。 | A fox fire burst from the grass. The little gray thing hugged {HERO}'s leg. | `shake` |
| 06 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 不准欺負小隻的！ | Don't you pick on the little guy! |  |

#### 戰後　跟屁蟲　`c1-19b`

- **場景**：`c1` 新手村｜第 3 天・下午
- **站位**：左＝{HERO}、安娜｜右＝？？？（小灰）
- **演出**：小灰踩著梅拉的腳印走，動作慢半拍，全部照抄。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | ？？？（小灰） `n1` | 右 | `win/happy` | `清脆` | 不准欺負小隻的！ | Don't you pick on the little guy! |  |
| 02 | {HERO} `h0` | 左 | `idle/happy` | `清脆` | 你好可愛！你叫什麼名字？ | You're so cute! What's your name? |  |
| 03 | ？？？（小灰） `n1` | 右 | `idle/sad` | `輕柔` | ……叫什麼名字？ | ...What's your name? |  |
| 04 | 安娜 `h2` | 左 | `idle/tired` | `低沉` | 他沒有自己的話，只會學別人的。 | He has no words of his own. He only copies others. |  |
| 05 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 那就跟我們走！我話很多！ | Then come with us! I talk a lot! |  |

**第 20 關**（Boss）

#### 開場　第五次回到村口　`c1-20a`

- **場景**：`c1` 新手村｜第 3 天・傍晚
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：村口立牌：「歡迎光臨」。大家同時沉默三秒。全程輕鬆，沒有黑化。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 太陽下山時，大家又回到了村口。 | By sunset, they were back at the village gate again. |  |
| 02 | {HERO} `h0` | 左 | `win/shy` | `輕柔` | 這次……風景不太一樣吧？ | The view is... a little different this time? |  |
| 03 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 第五次。連雞都跟我們打招呼了。 | Fifth time. Even the chickens say hello now. |  |
| 04 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 弓拿出來。不對，你的劍。我重新教你。 | Draw your bow. No, your sword. I'll teach you again. |  |
| 05 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 教什麼？ | Teach me what? |  |
| 06 | 安娜 `h2` | 右 | `idle/smug` | `清脆` | 怎麼找到我。打贏了，晚餐我請。 | How to find me. Win, and dinner's on me. |  |
| 07 | {HERO} `h0` | 左 | `attack/happy` | `急促` | 三碗飯！不准反悔！ | Three bowls of rice! No taking it back! |  |

#### 戰後　找路的方法　`c1-20b`

- **場景**：`c1` 新手村｜第 3 天・傍晚
- **站位**：左＝{HERO}｜右＝安娜、？？？（小灰）
- **演出**：安娜在地上畫箭頭，小灰跟著畫，畫成歪的。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `lose/surprised` | `輕柔` | ……進步了。一點點。 | ...You've improved. A little. |  |
| 02 | {HERO} `h0` | 左 | `win/smug` | `清脆` | 你剛剛是不是在稱讚我？ | Did you just praise me? |  |
| 03 | 安娜 `h2` | 右 | `idle/shy` | `輕柔` | 沒有。聽好，迷路時不要一直往前。 | No. Listen. When you're lost, don't just keep running. |  |
| 04 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 停下來，說出你要去的地方。 | Stop. Say out loud where you want to go. |  |
| 05 | 安娜 `h2` | 右 | `idle/normal` | `低沉` | 路牌會消失。說出口的，不會。 | Signs can disappear. Words you've said won't. |  |
| 06 | ？？？（小灰） `n1` | 右 | `idle/confused` | `輕柔` | 說出口的……不會？ | Words you've said... won't? |  |

### 第 21～25 關　會吃路牌的東西

**第 21 關**

#### 開場　會動的路　`c1-21a`

- **場景**：`c1` 新手村｜第 4 天・早晨
- **站位**：左＝{HERO}｜右＝亞瑟
- **演出**：腳下的路微微起伏。鏡頭拉高，才發現整條路是一條蛇的背。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 這條路是新的！昨天沒走過！ | This road is new! We didn't take it yesterday! |  |
| 02 | 亞瑟 `h1` | 右 | `idle/confused` | `輕柔` | {HERO}，這條路……有鱗片。 | {HERO}... this road has scales. |  |
| 03 | {HERO} `h0` | 左 | `idle/normal` | `輕柔` | 喔，防滑的吧？好貼心！ | Oh, so we don't slip? How thoughtful! |  |
| 04 | 旁白 | — | — | `平` | 整條路抬起頭，吐出了舌頭。 | The whole road raised its head and stuck out its tongue. | `shake` |
| 05 | 亞瑟 `h1` | 右 | `hurt/scared` | `急促` | 不是貼心！快站到我後面！ | It's not thoughtful! Get behind me! |  |

#### 戰後　沒有腳印的路　`c1-21b`

- **場景**：`c1` 新手村｜第 4 天・早晨
- **站位**：左＝安娜｜右＝亞瑟
- **演出**：安娜指著地上：所有人的影子都在，只有亞瑟沒有。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 左 | `idle/confused` | `低沉` | 亞瑟，陽光這麼大，你還是沒有影子。 | Arthur, the sun's so bright, but you still have no shadow. |  |
| 02 | 亞瑟 `h1` | 右 | `idle/smug` | `輕柔` | 它在港口值班。很認真的那種。 | It's on duty at the harbor. It's very hardworking. |  |
| 03 | 安娜 `h2` | 左 | `idle/happy` | `清脆` | 你的影子，比你會照顧人。 | Your shadow takes better care of people than you do. |  |
| 04 | 亞瑟 `h1` | 右 | `idle/shy` | `輕柔` | ……我會轉告它的。 | ...I'll let it know. |  |

**第 22 關**

#### 開場　吃字的寶箱　`c1-22a`

- **場景**：`c1` 新手村｜第 4 天・中午
- **站位**：左＝{HERO}｜右＝安娜、？？？（小灰）
- **演出**：寶箱縫裡露出木板的一角，上面有半個箭頭。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 寶箱！一定有很多錢！ | A treasure chest! It must be full of money! |  |
| 02 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 等等，它剛剛打了一個嗝。 | Wait. It just burped. |  |
| 03 | ？？？（小灰） `n1` | 右 | `idle/surprised` | `清脆` | 嗝。 | Burp. |  |
| 04 | 旁白 | — | — | `平` | 寶箱張開嘴，滿口都是木屑。 | The chest opened its mouth. It was full of wood chips. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/surprised` | `急促` | 它吃的是路牌！ | It's been eating the road signs! |  |

#### 戰後　牙印不一樣　`c1-22b`

- **場景**：`c1` 新手村｜第 4 天・中午
- **站位**：左＝亞瑟、{HERO}｜右＝安娜
- **演出**：幾十塊路牌疊成小山。一塊特別舊的，邊緣是巨大的圓形咬痕。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 寶箱吐出一堆路牌，全都是空白的。 | The chest spat out a pile of signs. All of them were blank. |  |
| 02 | 安娜 `h2` | 右 | `idle/normal` | `低沉` | 它只吃木頭。字，是被別人先吃掉的。 | It only eats wood. Something else ate the words first. |  |
| 03 | 亞瑟 `h1` | 左 | `idle/confused` | `輕柔` | 好大的咬痕……邊邊還軟軟的。 | What a huge bite mark... and the edges are all soft. |  |
| 04 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 像是，用枕頭咬的？ | Like it was bitten by... a pillow? |  |

**第 23 關**

#### 開場　空著的教室　`c1-23a`

- **場景**：`c1` 新手村｜第 4 天・下午
- **站位**：左＝{HERO}｜右＝—
- **演出**：教室黑板只寫著半個字母。孩子們趴在桌上，看著窗外的霧。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 教室裡的孩子說：「算了，背了也會忘。」 | A child in class said, "Never mind. I'll forget it anyway." |  |
| 02 | {HERO} `h0` | 左 | `hurt/sad` | `輕柔` | 我也會忘啊。我超會忘的。 | I forget, too. I'm really good at forgetting. |  |
| 03 | 旁白 | — | — | `平` | 孩子問：「那你為什麼還要背？」 | The child asked, "Then why do you keep trying?" |  |
| 04 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | ……咦？對喔，為什麼呢？ | ...Huh? Good question. Why do I? |  |
| 05 | 旁白 | — | — | `平` | 紅色的史萊姆，從粉筆盒裡擠了出來。 | A red slime squeezed out of the chalk box. | `shake` |
| 06 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 我等一下再想！先打再說！ | I'll think about it later! Fight first! |  |

#### 戰後　還沒有答案　`c1-23b`

- **場景**：`c1` 新手村｜第 4 天・下午
- **站位**：左＝{HERO}｜右＝？？？（小灰）、亞瑟
- **演出**：梅拉難得安靜走路。小灰也想學嘆氣，學不像。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | ？？？（小灰） `n1` | 右 | `idle/confused` | `輕柔` | 為什麼……還要背？ | Why... keep trying? |  |
| 02 | {HERO} `h0` | 左 | `idle/tired` | `低沉` | 這個問題，比怪物還難。 | That question is harder than any monster. |  |
| 03 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | 不急。你一直是邊跑邊想的人。 | No rush. You've always done your thinking on the run. |  |

**第 24 關**

#### 開場　往北飛的嘆氣　`c1-24a`

- **場景**：`c1` 新手村｜第 5 天・清晨
- **站位**：左＝{HERO}｜右＝安娜、？？？（小灰）
- **演出**：村民嘆氣時，嘴邊飄出灰色小泡泡，被紅蝙蝠叼走。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/normal` | `低沉` | 看上面。蝙蝠嘴裡叼著東西。 | Look up. The bats are carrying something. |  |
| 02 | 旁白 | — | — | `平` | 那是一顆顆灰色的泡泡，裡面全是「算了」。 | Little gray bubbles. Inside every one was a "never mind." |  |
| 03 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 有誰在收集「算了」？ | Someone's collecting never-minds? |  |
| 04 | ？？？（小灰） `n1` | 右 | `idle/scared` | `顫抖` | 算了……算了……算了…… | Never mind... never mind... never mind... |  |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 不要學那句！那句不好！ | Don't copy that one! That one's no good! |  |

#### 戰後　森林裡的枕頭山　`c1-24b`

- **場景**：`c1` 新手村｜第 5 天・清晨
- **站位**：左＝亞瑟、{HERO}｜右＝安娜
- **演出**：遠景：北邊的霧裡有一座圓滾滾的小山，正在一起一伏地呼吸。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/confused` | `低沉` | 北邊那座山，以前有嗎？ | That hill in the north... was it always there? |  |
| 02 | 亞瑟 `h1` | 左 | `idle/scared` | `顫抖` | 沒有。而且，它在呼吸。 | No. And it's breathing. |  |
| 03 | {HERO} `h0` | 左 | `idle/smug` | `清脆` | 太好了！終於有不會動的目標！ | Great! Finally, a target that doesn't move! |  |
| 04 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 亞瑟說了，它在呼吸。 | Arthur said it's breathing. |  |

**第 25 關**（Boss）

#### 開場　迷路的路牌巨人　`c1-25a`

- **場景**：`c1` 新手村｜第 5 天・下午
- **站位**：左＝{HERO}｜右＝路牌石巨人
- **演出**：巨人全身插滿路牌，箭頭指著每個方向，自己原地打轉。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 石巨人身上插滿路牌，在路口不停轉圈。 | A stone giant covered in signs was spinning at the crossroads. |  |
| 02 | 路牌石巨人 `n5` | 右 | `idle/sad` | `低沉` | 左……右……家……在哪裡…… | Left... right... Where... is home... |  |
| 03 | {HERO} `h0` | 左 | `idle/surprised` | `輕柔` | 它不是在擋路。它迷路了！ | It's not blocking the way. It's lost! |  |
| 04 | 路牌石巨人 `n5` | 右 | `attack/angry` | `急促` | 路牌……全部……給我！ | Signs... all... mine! |  |
| 05 | {HERO} `h0` | 左 | `attack/normal` | `急促` | 好，先讓你冷靜，再帶你回家！ | Okay! First you calm down, then we'll take you home! |  |

#### 戰後　停下來，說出來　`c1-25b`

- **場景**：`c1` 新手村｜第 5 天・下午
- **站位**：左＝{HERO}、亞瑟、安娜｜右＝路牌石巨人
- **演出**：梅拉把安娜教的方法教給巨人。巨人說出第一個字時，胸口的字亮起。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/happy` | `輕柔` | 停下來，說出你要去的地方。 | Stop. Say out loud where you want to go. |  |
| 02 | 路牌石巨人 `n5` | 右 | `idle/confused` | `低沉` | ……橋。我是，回家橋的，弟弟。 | ...Bridge. I am... Homeward Bridge's... little brother. |  |
| 03 | 亞瑟 `h1` | 左 | `idle/surprised` | `輕柔` | 難怪。上次那座橋也站起來了。 | That explains it. That bridge stood up, too. |  |
| 04 | 路牌石巨人 `n5` | 右 | `win/happy` | `清脆` | 橋！哥哥！我知道路了！ | Bridge! Big brother! I know the way! | `white` |
| 05 | 安娜 `h2` | 左 | `idle/smug` | `輕柔` | 你教得不錯嘛。跟誰學的？ | You taught that well. Who did you learn it from? |  |

### 第 26～30 關　霧從哪裡來

**第 26 關**

#### 開場　補燈的人　`c1-26a`

- **場景**：`c1` 新手村｜第 5 天・夜裡
- **站位**：左＝{HERO}｜右＝守燈人
- **演出**：守燈人坐在路邊縫燈罩，針腳非常整齊。紅色小幽靈繞著燈飛。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 守燈人 `n2` | 右 | `idle/normal` | `低沉` | 晚安。你們又繞回來了。 | Good evening. You've come around again. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 守燈姊姊！你的燈破了？ | Lamp lady! Is your lamp broken? |  |
| 03 | 守燈人 `n2` | 右 | `idle/tired` | `低沉` | 燈會破，字會忘。都是一樣的。 | Lamps break. Words are forgotten. It's all the same. |  |
| 04 | 旁白 | — | — | `平` | 小幽靈圍了過來，想把那盞燈吹熄。 | Little ghosts gathered around, trying to blow out the lamp. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 喂！那是別人很重要的東西！ | Hey! That's important to her! |  |

#### 戰後　一千年的燈　`c1-26b`

- **場景**：`c1` 新手村｜第 5 天・夜裡
- **站位**：左＝{HERO}｜右＝守燈人
- **演出**：兩個人並排坐著看燈。整段音樂只剩一個音。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 你點燈，點了多久啦？ | How long have you been lighting lamps? |  |
| 02 | 守燈人 `n2` | 右 | `idle/normal` | `低沉` | 從有第一個字的那天開始。 | Since the day of the very first word. |  |
| 03 | {HERO} `h0` | 左 | `win/surprised` | `清脆` | 哇！那大家一定很謝謝你！ | Wow! Everyone must be so thankful to you! |  |
| 04 | 守燈人 `n2` | 右 | `idle/sad` | `無聲` | …… | ... |  |
| 05 | 守燈人 `n2` | 右 | `idle/normal` | `低沉` | 早點睡吧。晚安。 | Get some sleep. Good night. |  |

**第 27 關**

#### 開場　差點說出口　`c1-27a`

- **場景**：`c1` 新手村｜第 6 天・早晨
- **站位**：左＝安娜、{HERO}｜右＝亞瑟
- **演出**：亞瑟織到一半，毛線又打結。紅蘑菇噴出讓人打呵欠的粉。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/tired` | `低沉` | 又織錯了。……算了。 | I messed up again. ...Never mind. |  |
| 02 | 旁白 | — | — | `平` | 亞瑟的嘴邊，冒出一小團灰色的霧。 | A small puff of gray fog rose from Arthur's lips. | `shake` `fog` |
| 03 | 安娜 `h2` | 左 | `idle/surprised` | `急促` | 亞瑟！你剛剛說了什麼？ | Arthur! What did you just say? |  |
| 04 | 亞瑟 `h1` | 右 | `hurt/scared` | `顫抖` | 我說……？霧，是從我嘴裡出來的？ | I said...? The fog came out of my mouth? |  |
| 05 | {HERO} `h0` | 左 | `attack/scared` | `急促` | 先把這些蘑菇趕走！大家憋氣！ | Get rid of these mushrooms first! Hold your breath! |  |

#### 戰後　霧是怎麼來的　`c1-27b`

- **場景**：`c1` 新手村｜第 6 天・早晨
- **站位**：左＝{HERO}、安娜｜右＝亞瑟
- **演出**：真相揭曉。每個人回想自己說過的「算了」，畫面邊緣各飄出一個泡泡。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/sad` | `低沉` | 每說一次「算了」，就多一點霧。 | Every "never mind" makes a little more fog. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `輕柔` | 那座會呼吸的山，是大家說出來的？ | So we all made that breathing hill? With our words? |  |
| 03 | 安娜 `h2` | 左 | `idle/normal` | `低沉` | 圍巾，不准算了。 | Don't you dare never-mind that scarf. |  |
| 04 | 亞瑟 `h1` | 右 | `idle/shy` | `顫抖` | 你、你怎麼知道我在織什麼？ | H-how do you know what I'm knitting? |  |
| 05 | 安娜 `h2` | 左 | `idle/shy` | `輕柔` | ……猜的。 | ...Lucky guess. |  |

**第 28 關**

#### 開場　會看的不只一隻　`c1-28a`

- **場景**：`c1` 新手村｜第 6 天・中午
- **站位**：左＝{HERO}｜右＝？？？（小灰）、安娜
- **演出**：霧裡一隻一隻大眼睛睜開，全部是紅色的，全部很睏。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 霧裡睜開好多隻紅眼睛，全都半閉著。 | Red eyes opened in the fog, all of them half asleep. | `shake` |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 牠們看起來……好想睡。 | They look... really sleepy. |  |
| 03 | ？？？（小灰） `n1` | 右 | `idle/tired` | `輕柔` | 好想睡…… | Really sleepy... |  |
| 04 | 安娜 `h2` | 右 | `idle/scared` | `急促` | 別看牠們！我的箭也變重了！ | Don't look! Even my arrows feel heavy! |  |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 起床！現在是白天！ | Wake up! It's daytime! |  |

#### 戰後　誰在唱搖籃曲　`c1-28b`

- **場景**：`c1` 新手村｜第 6 天・中午
- **站位**：左＝{HERO}｜右＝亞瑟
- **演出**：遠方傳來又低又軟的哼歌聲，節拍跟山的呼吸一樣。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 山的方向，傳來一首軟綿綿的搖籃曲。 | From the hill came a soft, fluffy lullaby. |  |
| 02 | 亞瑟 `h1` | 右 | `idle/tired` | `低沉` | 好溫柔的聲音。反而可怕。 | Such a gentle voice. That makes it scarier. |  |
| 03 | {HERO} `h0` | 左 | `win/smug` | `清脆` | 沒在怕！我睡覺會踢人！ | I'm not scared! I kick in my sleep! |  |

**第 29 關**

#### 開場　師父的木棍　`c1-29a`

- **場景**：`c1` 新手村｜第 6 天・傍晚
- **站位**：左＝{HERO}｜右＝福德
- **演出**：福德坐在樹樁上喝茶，三個杯子擺得整整齊齊，旁邊躺著一地骨頭兵。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 福德 `h11` | 右 | `win/happy` | `清脆` | 想當年啊……喂，你們好慢！ | Back in my day... Hey, you're slow! |  |
| 02 | {HERO} `h0` | 左 | `win/surprised` | `清脆` | 師父！你怎麼比我們還快？ | Master! How did you get here before us? |  |
| 03 | 福德 `h11` | 右 | `idle/smug` | `低沉` | 老夫沒有迷路，只是坐著等你們繞。 | I didn't get lost. I just sat here while you ran in circles. |  |
| 04 | 旁白 | — | — | `平` | 地上的紅骷髏兵，又喀啦喀啦站了起來。 | The red skeletons on the ground rattled back to their feet. | `shake` |
| 05 | 福德 `h11` | 右 | `idle/tired` | `低沉` | 你看，連骨頭都比你有毅力。 | See? Even bones have more grit than you. |  |
| 06 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 我也有！我超有！ | I have grit, too! Tons of it! |  |

#### 戰後　明天考試　`c1-29b`

- **場景**：`c1` 新手村｜第 6 天・傍晚
- **站位**：左＝{HERO}｜右＝福德
- **演出**：福德收起笑容。夕陽照在三個杯子上。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 福德 `h11` | 右 | `idle/normal` | `低沉` | 那座山，叫「算了大王」。 | That hill has a name. The Never Mind King. |  |
| 02 | 福德 `h11` | 右 | `idle/normal` | `低沉` | 老夫年輕時，也被它睡過三年。 | It put me to sleep for three years, back in my youth. |  |
| 03 | {HERO} `h0` | 左 | `idle/surprised` | `輕柔` | 師父也說過「算了」？ | You said "never mind," too, Master? |  |
| 04 | 福德 `h11` | 右 | `idle/smug` | `清脆` | 明天清晨，突擊測驗。輸了洗杯子！ | Surprise test at dawn. The loser washes the cups! |  |

**第 30 關**（Boss）

#### 開場　師父的突擊測驗　`c1-30a`

- **場景**：`c1` 新手村｜第 7 天・清晨
- **站位**：左＝{HERO}｜右＝福德
- **演出**：友誼切磋，但氣勢要做到全章最強。福德脫下圍巾、鬍子冒煙。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 福德 `h11` | 右 | `idle/normal` | `低沉` | {HERO}，「放棄」的相反是什麼？ | {HERO}, what is the opposite of giving up? |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 呃……一次就學會？ | Um... getting it right the first time? |  |
| 03 | 福德 `h11` | 右 | `attack/angry` | `急促` | 錯！吃老夫一記火球！ | Wrong! Have a fireball! |  |
| 04 | {HERO} `h0` | 左 | `hurt/scared` | `急促` | 哇！考試怎麼會噴火啦！ | Whoa! Since when do tests shoot fire? |  |
| 05 | 福德 `h11` | 右 | `win/smug` | `清脆` | 題目老夫會問三次。來！ | I'll ask you three times. Come on! |  |

#### 戰後　忘了十次　`c1-30b`

- **場景**：`c1` 新手村｜第 7 天・清晨
- **站位**：左＝{HERO}｜右＝福德
- **演出**：福德故意讓最後一招落空。說重點時爐火的光變柔和。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 福德 `h11` | 右 | `lose/happy` | `清脆` | 痛快！杯子……老夫自己洗。 | What a fight! Fine, I'll wash the cups myself. |  |
| 02 | 福德 `h11` | 右 | `idle/normal` | `低沉` | 再問一次。放棄的相反，是什麼？ | Once more. What's the opposite of giving up? |  |
| 03 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 我不知道。我一個字都忘過十次。 | I don't know. I've forgotten a single word ten times. |  |
| 04 | 福德 `h11` | 右 | `idle/happy` | `低沉` | 忘了十次？那你背了幾次？ | Forgot it ten times? Then how many times did you learn it? |  |
| 05 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 十次……不對，十一次？ | Ten... no, eleven? |  |
| 06 | 福德 `h11` | 右 | `idle/smug` | `清脆` | 答案你已經說了。回去慢慢想！ | You just said the answer. Go home and think about it! |  |

### 第 31～35 關　一個一個說算了

**第 31 關**

#### 開場　一夜之間　`c1-31a`

- **場景**：`c1` 新手村｜第 8 天・早晨
- **站位**：左＝{HERO}｜右＝亞瑟
- **演出**：昨天亮著的路牌全部熄滅。轉段落：從這裡開始，色調一關比一關灰。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 早上醒來，剛修好的路牌全熄了。 | By morning, every sign they had fixed was dark again. |  |
| 02 | 亞瑟 `h1` | 右 | `idle/sad` | `低沉` | 七天的努力，一個晚上就沒了。 | Seven days of work, gone in one night. |  |
| 03 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 沒關係！我們再—— | It's okay! Let's just-- |  |
| 04 | 旁白 | — | — | `平` | 話還沒說完，路口的紅色石巨人就倒了下來。 | Before the words were out, a red stone giant fell across the road. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 等一下！讓我把話說完！ | Wait! Let me finish my sentence! |  |

#### 戰後　沒說完的那句話　`c1-31b`

- **場景**：`c1` 新手村｜第 8 天・早晨
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：「再——」這個字刻意被打斷，第 43 關才補完。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 你剛剛要說什麼？再什麼？ | What were you going to say? "Let's just" what? |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | ……忘了。突然想不起來。 | ...I forgot. It just slipped away. |  |
| 03 | 安娜 `h2` | 右 | `idle/scared` | `顫抖` | …… | ... |  |

**第 32 關**

#### 開場　麵包店關門了　`c1-32a`

- **場景**：`c1` 新手村｜第 8 天・中午
- **站位**：左＝{HERO}｜右＝？？？（小灰）
- **演出**：麵包店拉下鐵門。唯一的亮色是梅拉手上最後一個麵包。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 麵包店門口貼著紙條：「算了，今天不開。」 | A note on the bakery door: "Never mind. Closed today." |  |
| 02 | {HERO} `h0` | 左 | `hurt/sad` | `輕柔` | 那個圓圓的……我要去哪裡買？ | The round things... Where will I buy them now? |  |
| 03 | ？？？（小灰） `n1` | 右 | `idle/sad` | `輕柔` | 那個圓圓的…… | The round things... |  |
| 04 | 旁白 | — | — | `平` | 花盆裡的紅色大花，把鐵門咬了一個洞。 | A giant red flower in a pot bit a hole in the door. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 不准咬！明天還要開門的！ | No biting! They're opening tomorrow! |  |

#### 戰後　最後一個麵包　`c1-32b`

- **場景**：`c1` 新手村｜第 8 天・中午
- **站位**：左＝{HERO}｜右＝？？？（小灰）
- **演出**：梅拉把麵包分成兩半，大的給小灰。後面第 44 關小灰會還這個人情。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/happy` | `輕柔` | 來，大的這半給你。 | Here. You take the bigger half. |  |
| 02 | ？？？（小灰） `n1` | 右 | `idle/surprised` | `輕柔` | ……給你？ | ...You take it? |  |
| 03 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 給你啦！你還在長高！ | It's yours! You're still growing! |  |
| 04 | 旁白 | — | — | `平` | 灰色的小東西把麵包藏進毛裡，捨不得吃。 | He tucked the bread into his fur, too precious to eat. |  |

**第 33 關**

#### 開場　綠色的蜘蛛網　`c1-33a`

- **場景**：`c1` 新手村｜第 8 天・下午
- **站位**：左＝安娜｜右＝亞瑟
- **演出**：蜘蛛網用綠毛線織成，花樣比亞瑟的還漂亮。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `hurt/surprised` | `急促` | 我的毛線！牠織得比我好！ | My yarn! It knits better than I do! |  |
| 02 | 安娜 `h2` | 左 | `idle/smug` | `輕柔` | 要不要請牠教你？ | Want me to ask it for lessons? |  |
| 03 | 亞瑟 `h1` | 右 | `idle/shy` | `輕柔` | ……牠收學費嗎？ | ...Does it charge? |  |
| 04 | 旁白 | — | — | `平` | 紅蜘蛛伸出八隻腳，每隻都拿著毛線針。 | The red spider raised eight legs. Each one held a needle. | `shake` |
| 05 | 亞瑟 `h1` | 右 | `attack/normal` | `急促` | 得罪了，老師！ | Forgive me, teacher! |  |

#### 戰後　沒有說算了　`c1-33b`

- **場景**：`c1` 新手村｜第 8 天・下午
- **站位**：左＝安娜｜右＝亞瑟
- **演出**：本段唯一的暖色。亞瑟重新起針。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/tired` | `低沉` | 整條都散了。要從第一針重來。 | It's all come apart. I have to start from the first stitch. |  |
| 02 | 安娜 `h2` | 左 | `idle/normal` | `輕柔` | 你要說那句話嗎？ | Are you going to say it? |  |
| 03 | 亞瑟 `h1` | 右 | `idle/happy` | `輕柔` | 不。我要說「第一針」。 | No. I'm going to say, "Stitch one." |  |
| 04 | 安娜 `h2` | 左 | `idle/shy` | `輕柔` | ……很好。 | ...Good. |  |

**第 34 關**

#### 開場　小螃蟹又來了　`c1-34a`

- **場景**：`c1` 新手村｜第 9 天・清晨
- **站位**：左＝{HERO}｜右＝亞瑟
- **演出**：小螃蟹渾身是傷，舉著一小塊燈塔的冰。後面追來紅色大螃蟹。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 拿梳子的小螃蟹又來了，這次舉著一塊冰。 | The little crab with the comb was back, now holding a piece of ice. |  |
| 02 | 亞瑟 `h1` | 右 | `idle/surprised` | `低沉` | 燈塔的冰。港口那邊撐不久了。 | Ice from the lighthouse. The harbor can't hold much longer. |  |
| 03 | {HERO} `h0` | 左 | `idle/scared` | `急促` | 可是我們連村子都走不出去！ | But we can't even get out of the village! |  |
| 04 | 旁白 | — | — | `平` | 紅色的鐵螯蟹，從後面追了上來。 | A red iron-clawed crab came charging after it. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 小的快躲好！又是我來！ | Hide, little one! My turn again! |  |

#### 戰後　來不及　`c1-34b`

- **場景**：`c1` 新手村｜第 9 天・清晨
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：梅拉笑不出來了。小螃蟹拍拍主角的鞋子。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/sad` | `低沉` | 大家都在等我們。我卻只會繞圈。 | Everyone's waiting for us, and all I do is run in circles. |  |
| 02 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 你沒有繞圈。是路不見了。 | You're not running in circles. The roads are gone. |  |
| 03 | {HERO} `h0` | 左 | `idle/tired` | `低沉` | ……嗯。 | ...Yeah. |  |

**第 35 關**（Boss）

#### 開場　換你站前面　`c1-35a`

- **場景**：`c1` 新手村｜第 9 天・傍晚
- **站位**：左＝{HERO}｜右＝亞瑟
- **演出**：訓練場，跟新手引導同一個地方。亞瑟主動把盾放下。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | {HERO}，跟我打一場。 | {HERO}, spar with me. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `輕柔` | 現在？可是你沒有影子，會很虛耶。 | Now? But you've got no shadow. You'll be weak. |  |
| 03 | 亞瑟 `h1` | 右 | `idle/smug` | `清脆` | 所以，今天換你保護我。 | Exactly. So today, you protect me. |  |
| 04 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | 我很好奇，你前面的風景長怎樣。 | I've always wondered what the view looks like up front. |  |
| 05 | {HERO} `h0` | 左 | `attack/happy` | `急促` | 很漂亮喔！就是蟲有點多！ | It's beautiful! There are just a lot of bugs! |  |

#### 戰後　後面的風景　`c1-35b`

- **場景**：`c1` 新手村｜第 9 天・傍晚
- **站位**：左＝{HERO}｜右＝亞瑟
- **演出**：兩人交換位置坐著。亞瑟第一次被擋在身後，表情有點不習慣。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `lose/happy` | `輕柔` | 原來被保護，是這種感覺。 | So this is how it feels to be protected. |  |
| 02 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | 我回頭的時候，你都在。所以才敢衝。 | You're always there when I look back. That's why I can charge. |  |
| 03 | 亞瑟 `h1` | 右 | `idle/surprised` | `無聲` | …… | ... |  |
| 04 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | 那就約好了。你回頭，我一定在。 | Then it's a promise. Look back, and I'll be there. |  |
| 05 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 打勾勾！ | Pinky promise! |  |

### 第 36～40 關　連主角也說了

**第 36 關**

#### 開場　慢下來的村子　`c1-36a`

- **場景**：`c1` 新手村｜第 10 天・早晨
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：所有村民都坐在地上。鳥飛得很慢，雲不動。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 村裡沒有人站著。大家說：「算了，坐著就好。」 | No one in the village was standing. "Never mind. We'll just sit." |  |
| 02 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 我的腿，也不太想動了。 | My legs don't feel like moving, either. |  |
| 03 | {HERO} `h0` | 左 | `win/scared` | `顫抖` | 不可以坐！坐下去就輸了！ | Don't sit! If we sit, we lose! |  |
| 04 | 旁白 | — | — | `平` | 一隻紅色的殼蝸牛，從屋頂上慢慢滑下來。 | A red shell snail slowly slid down from the roof. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 你也太慢了！認真一點！ | You're too slow! Put some effort in! |  |

#### 戰後　只剩下我們　`c1-36b`

- **場景**：`c1` 新手村｜第 10 天・早晨
- **站位**：左＝{HERO}｜右＝亞瑟、？？？（小灰）
- **演出**：村民一個一個閉上眼睛，角落的燈也跟著變暗。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/sad` | `低沉` | 醒著的，只剩我們了。 | We're the only ones still awake. |  |
| 02 | ？？？（小灰） `n1` | 右 | `idle/scared` | `顫抖` | 只剩我們…… | The only ones... |  |
| 03 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 沒事，我們還有很多人！一、二、三…… | It's fine! There's still plenty of us! One, two, three... |  |
| 04 | {HERO} `h0` | 左 | `idle/confused` | `低沉` | ……三後面，是什麼？ | ...What comes after three? |  |

**第 37 關**

#### 開場　床底下的單字簿　`c1-37a`

- **場景**：`c1` 新手村｜第 10 天・下午
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：梅拉的房間。床底拉出翻爛的單字簿，封面早就掉了。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/normal` | `輕柔` | 還有這本。我的字，都在裡面。 | I still have this. All my words are in here. |  |
| 02 | 安娜 `h2` | 右 | `idle/surprised` | `輕柔` | 封面都沒了……你翻了幾次？ | The cover's gone... How many times have you read it? |  |
| 03 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | 不知道。反正我每天都忘嘛。 | No idea. I forget everything each day, after all. |  |
| 04 | 旁白 | — | — | `平` | 紅色的書怪跳出來，一口咬住單字簿。 | A red book monster leaped out and bit the notebook. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/scared` | `急促` | 放開！那本不行！只有那本不行！ | Let go! Not that one! Anything but that one! |  |

#### 戰後　碎掉的字　`c1-37b`

- **場景**：`c1` 新手村｜第 10 天・下午
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：紙片像雪一樣落下。小灰偷偷撿起幾片。音樂全停。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 單字簿被撕成碎片，散了一地。 | The notebook was in pieces, scattered across the floor. |  |
| 02 | {HERO} `h0` | 左 | `lose/sad` | `無聲` | …… | ... |  |
| 03 | 安娜 `h2` | 右 | `idle/scared` | `顫抖` | {HERO}？你說句話啊。 | {HERO}? Say something. |  |
| 04 | {HERO} `h0` | 左 | `idle/tired` | `低沉` | 我去外面走一走。 | I'm going out for a walk. |  |
| 05 | 旁白 | — | — | `平` | 灰色的小東西，悄悄撿起一張碎片。 | The little gray one quietly picked up a scrap. |  |

**第 38 關**

#### 開場　下雨的橋　`c1-38a`

- **場景**：`c1` 新手村｜第 10 天・夜裡
- **站位**：左＝{HERO}｜右＝—
- **演出**：呼應第 16 關的傘，這次是紅色的，而且沒有人笑。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 雨一直下。{HERO}一個人走在路上。 | The rain kept falling. {HERO} walked alone. |  |
| 02 | {HERO} `h0` | 左 | `idle/sad` | `低沉` | 第十次、第十一次……背那麼多次做什麼。 | Ten times, eleven times... What was it all for? |  |
| 03 | 旁白 | — | — | `平` | 一把紅傘，擋在路中間。 | A red umbrella stood in the middle of the road. | `shake` |
| 04 | {HERO} `h0` | 左 | `attack/tired` | `低沉` | ……走開。我今天，不想說話。 | ...Go away. I don't feel like talking today. |  |

#### 戰後　跟在後面的腳步　`c1-38b`

- **場景**：`c1` 新手村｜第 10 天・夜裡
- **站位**：左＝{HERO}｜右＝？？？（小灰）
- **演出**：小灰撐著一片葉子，跟在後面三步，不敢靠近。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | ？？？（小灰） `n1` | 右 | `idle/sad` | `輕柔` | ……我話很多。 | ...I talk a lot. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `輕柔` | 那是我說過的話……你還記得？ | That's what I said... You remembered? |  |
| 03 | ？？？（小灰） `n1` | 右 | `idle/shy` | `輕柔` | 跟我們走。 | Come with us. |  |
| 04 | {HERO} `h0` | 左 | `idle/sad` | `顫抖` | ……謝謝。可是，我好累喔。 | ...Thanks. But I'm so tired. |  |

**第 39 關**

#### 開場　吹熄燈的人　`c1-39a`

- **場景**：`c1` 新手村｜第 10 天・深夜
- **站位**：左＝{HERO}｜右＝守燈人
- **演出**：跟第 17 關同一個構圖。這次，守燈人背對鏡頭。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 路的盡頭，藍色的燈一盞一盞熄了。 | At the end of the road, the blue lamps went out, one by one. | `dim` |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 守燈姊姊？燈，怎麼都熄了？ | Lamp lady? Why are the lamps all out? |  |
| 03 | 守燈人 `n2` | 右 | `idle/sad` | `低沉` | 已經關燈了。 | Lights out. |  |
| 04 | {HERO} `h0` | 左 | `hurt/surprised` | `顫抖` | ……是你吹熄的？ | ...You blew them out? |  |
| 05 | 守燈人 `n2` | 右 | `idle/normal` | `低沉` | 看不見，就不會難過了。晚安。 | If you can't see, you can't be sad. Good night. |  |
| 06 | 旁白 | — | — | `平` | 黑暗裡，紅色的燈籠怪睜開了眼睛。 | In the dark, a red lantern monster opened its eyes. | `shake` `outr` |

#### 戰後　最後一盞　`c1-39b`

- **場景**：`c1` 新手村｜第 10 天・深夜
- **站位**：左＝{HERO}｜右＝？？？（小灰）
- **演出**：守燈人留下一盞沒有吹熄的燈，算是她的猶豫。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 守燈人走了。地上，留著一盞沒有吹熄的燈。 | The lampkeeper was gone. One lamp was still burning on the ground. |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 明明說要關燈，為什麼留一盞？ | She said lights out. So why leave one? |  |
| 03 | ？？？（小灰） `n1` | 右 | `idle/normal` | `輕柔` | 留一盞。 | Leave one. |  |
| 04 | 旁白 | — | — | `平` | 北邊的山，坐了起來。 | In the north, the hill sat up. | `shake` |

**第 40 關**（Boss）

#### 開場　算了大王　`c1-40a`

- **場景**：`c1` 新手村｜第 11 天・黎明前
- **站位**：左＝{HERO}、亞瑟、安娜｜右＝算了大王
- **演出**：算了大王像一座會說話的枕頭山，聲音溫柔到讓人想睡。不要做成兇惡的怪物。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 算了大王 `n3` | 右 | `idle/happy` | `低沉` | 辛苦了。你一定很累吧？ | You've worked so hard. You must be tired. |  |
| 02 | {HERO} `h0` | 左 | `idle/tired` | `輕柔` | ……有一點。 | ...A little. |  |
| 03 | 算了大王 `n3` | 右 | `idle/normal` | `低沉` | 那就算了嘛。躺下來，很軟喔。 | Then never mind it all. Lie down. It's so soft here. |  |
| 04 | 亞瑟 `h1` | 左 | `hurt/scared` | `急促` | {HERO}！別聽它的！ | {HERO}! Don't listen to it! |  |
| 05 | 安娜 `h2` | 左 | `attack/angry` | `急促` | 把村子的字吐出來！ | Give back the village's words! |  |
| 06 | 算了大王 `n3` | 右 | `idle/tired` | `低沉` | 好麻煩喔……不過，陪你們玩一下吧。 | What a bother... but I'll play with you for a bit. |  |

#### 戰後　說出口了　`c1-40b`

- **場景**：`c1` 新手村｜第 11 天・黎明前
- **站位**：左＝{HERO}、亞瑟、安娜｜右＝算了大王
- **演出**：全章最低點。梅拉說出那兩個字後，靜音兩秒，再出現巨大的霧。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 算了大王 `n3` | 右 | `lose/surprised` | `低沉` | 哎呀，輸了。那，再問你一次就好。 | Oh dear, I lost. Then just one more question. |  |
| 02 | 算了大王 `n3` | 右 | `idle/happy` | `低沉` | 你背的字，留下來幾個？ | How many of your words actually stayed? |  |
| 03 | {HERO} `h0` | 左 | `idle/sad` | `顫抖` | …… | ... |  |
| 04 | {HERO} `h0` | 左 | `lose/sad` | `無聲` | ……算了。 | ...Never mind. |  |
| 05 | 旁白 | — | — | `平` | 全村的「算了」一起湧來，大王長到了雲上面。 | Every never-mind in the village rushed in. The King grew above the clouds. | `shake` `fog` `dim` |
| 06 | 亞瑟 `h1` | 左 | `hurt/scared` | `急促` | 快退！安娜，拉住{HERO}！ | Fall back! Anna, grab {HERO}! |  |
| 07 | 安娜 `h2` | 左 | `hurt/sad` | `顫抖` | ……手，放開了。 | ...I lost my grip. |  |

### 第 41～45 關　多的那一次

**第 41 關**

#### 開場　倒了七次的不倒翁　`c1-41a`

- **場景**：`c1` 新手村｜第 11 天・早晨
- **站位**：左＝{HERO}｜右＝不倒翁
- **演出**：梅拉獨自醒在田裡。一個被打扁的紅色不倒翁在旁邊，倒了又起來。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | {HERO}醒來，旁邊有一個被踩扁的不倒翁。 | {HERO} woke up beside a flattened daruma doll. |  |
| 02 | 旁白 | — | — | `平` | 它倒了，站起來。又倒了，又站起來。 | It fell. It got up. It fell again. It got up again. |  |
| 03 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 你不累嗎？ | Don't you get tired? |  |
| 04 | 不倒翁 `n6` | 右 | `idle/angry` | `低沉` | 累啊。 | Of course I do. |  |
| 05 | {HERO} `h0` | 左 | `idle/surprised` | `輕柔` | 那為什麼還要站起來？ | Then why do you keep getting up? |  |
| 06 | 不倒翁 `n6` | 右 | `attack/angry` | `急促` | 站起來，再說！ | Get up first. Then we'll talk! |  |

#### 戰後　第八次　`c1-41b`

- **場景**：`c1` 新手村｜第 11 天・早晨
- **站位**：左＝{HERO}｜右＝不倒翁
- **演出**：不倒翁的底是圓的特寫：不是不會倒，是每次都會回來。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 不倒翁 `n6` | 右 | `win/happy` | `清脆` | 七次倒，八次起。我只會這招。 | Fall seven times, stand up eight. It's my only move. |  |
| 02 | {HERO} `h0` | 左 | `idle/normal` | `輕柔` | ……多的那一次，是什麼？ | ...What's that one extra time? |  |
| 03 | 不倒翁 `n6` | 右 | `idle/smug` | `低沉` | 你不是，早就在做了嗎？ | Haven't you been doing it all along? |  |

**第 42 關**

#### 開場　回家橋　`c1-42a`

- **場景**：`c1` 新手村｜第 11 天・下午
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：第 8 關的橋。梅拉坐在六歲刻的字旁邊，狐火圍成一圈，像在陪她。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | {HERO}坐在回家橋上，腳邊都是紅色的狐火。 | {HERO} sat on Homeward Bridge, red fox fires all around. |  |
| 02 | {HERO} `h0` | 左 | `idle/sad` | `低沉` | 「{HERO}在這裡等」……我又走丟了。 | "{HERO} is waiting here." ...I'm lost again. |  |
| 03 | 安娜 `h2` | 右 | `idle/tired` | `輕柔` | 笨蛋。找到了。 | Found you, dummy. |  |
| 04 | {HERO} `h0` | 左 | `lose/surprised` | `顫抖` | 安娜……你怎麼知道我在這？ | Anna... How did you know I'd be here? |  |
| 05 | 安娜 `h2` | 右 | `idle/smug` | `輕柔` | 你每次都在這裡。十二年了。 | You're always here. It's been twelve years. |  |
| 06 | 旁白 | — | — | `平` | 狐火忽然燒旺，不想讓人離開。 | The fox fires flared up. They didn't want anyone to leave. | `shake` |
| 07 | 安娜 `h2` | 右 | `attack/normal` | `急促` | 抱歉，這隻我要帶回家。 | Sorry. This one's coming home with me. |  |

#### 戰後　找了幾次　`c1-42b`

- **場景**：`c1` 新手村｜第 11 天・下午
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：兩人肩並肩坐在欄杆上，腳晃啊晃。夕陽。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 你找我找了那麼多次，不煩嗎？ | You've had to find me so many times. Aren't you sick of it? |  |
| 02 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 煩。 | Yes. |  |
| 03 | 安娜 `h2` | 右 | `idle/shy` | `輕柔` | 但是每次找到，都很高興。 | But I'm happy every time I do. |  |
| 04 | {HERO} `h0` | 左 | `lose/sad` | `顫抖` | ……嗚。 | ...Sniff. |  |
| 05 | 安娜 `h2` | 右 | `idle/happy` | `清脆` | 哭小聲一點。箭會嚇到。 | Cry quietly. You'll scare my arrows. |  |

**第 43 關**

#### 開場　最舊的粉筆字　`c1-43a`

- **場景**：`c1` 新手村｜第 11 天・傍晚
- **站位**：左＝{HERO}｜右＝亞瑟
- **演出**：盾牌背面特寫。第 6 關說「你只念了九個」的那個第十個字，粉筆痕特別厚。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | {HERO}，看看盾牌上的第十個字。 | {HERO}, look at the tenth word on my shield. |  |
| 02 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | 這個字，你忘了十次，補寫了十一次。 | You forgot this one ten times. You wrote it back eleven times. |  |
| 03 | {HERO} `h0` | 左 | `idle/surprised` | `輕柔` | 粉筆……疊得好厚。 | The chalk... it's so thick. |  |
| 04 | 旁白 | — | — | `平` | 紅色的長蛇纏上盾牌，想把那個字擦掉。 | A red snake coiled around the shield, trying to wipe the word away. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 不准擦！那個字是我的！ | Don't you dare! That word is mine! |  |

#### 戰後　再一次　`c1-43b`

- **場景**：`c1` 新手村｜第 11 天・傍晚
- **站位**：左＝{HERO}｜右＝亞瑟、安娜
- **演出**：補完第 31 關被打斷的那句話。唸出來的瞬間，畫面第一次恢復彩色。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/happy` | `輕柔` | 你念念看，是什麼字？ | Try reading it. What does it say? |  |
| 02 | {HERO} `h0` | 左 | `idle/normal` | `輕柔` | A……gain。 | A... gain. |  |
| 03 | {HERO} `h0` | 左 | `win/surprised` | `清脆` | 「Again」。再一次！ | "Again." One more time! | `white` |
| 04 | {HERO} `h0` | 左 | `idle/happy` | `清脆` | 師父！放棄的相反，是「再一次」！ | Master! The opposite of giving up is "again"! |  |
| 05 | 安娜 `h2` | 右 | `idle/happy` | `輕柔` | 想那麼久。真像你。 | It took you long enough. That's so you. |  |

**第 44 關**

#### 開場　不咬人的寶箱　`c1-44a`

- **場景**：`c1` 新手村｜第 11 天・夜裡
- **站位**：左＝{HERO}｜右＝？？？（小灰）
- **演出**：紅色寶箱嘴巴閉得緊緊的，像在保護什麼。小灰擋在前面。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 灰色的小東西，張開雙手擋在寶箱前面。 | The little gray one stood in front of a chest, arms spread wide. |  |
| 02 | ？？？（小灰） `n1` | 右 | `idle/scared` | `顫抖` | 不准咬！明天還要開門的！ | No biting! They're opening tomorrow! |  |
| 03 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 那是我說過的……裡面有什麼？ | I said that... What's inside? |  |
| 04 | 旁白 | — | — | `平` | 寶箱的肚子裡，傳出翻書的聲音。 | From the chest's belly came the sound of turning pages. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/normal` | `急促` | 抱歉，借我看一下你的肚子！ | Sorry, I need a look at your belly! |  |

#### 戰後　歪歪的封面　`c1-44b`

- **場景**：`c1` 新手村｜第 11 天・夜裡
- **站位**：左＝{HERO}、安娜｜右＝？？？（小灰）
- **演出**：單字簿用麵包店包裝紙黏好，封面是孩子和小灰畫的，畫得很醜。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 裡面是單字簿。一張一張，全都黏回來了。 | Inside was the notebook, every page glued back together. |  |
| 02 | {HERO} `h0` | 左 | `lose/surprised` | `顫抖` | 是你……是大家一起黏的？ | You did this... You all did this together? |  |
| 03 | ？？？（小灰） `n1` | 右 | `win/shy` | `輕柔` | 給你啦。你還在長高。 | It's yours. You're still growing. |  |
| 04 | {HERO} `h0` | 左 | `win/sad` | `顫抖` | 嗚哇啊啊啊！你這個跟屁蟲！ | Waaaah! You little copycat! |  |
| 05 | 安娜 `h2` | 左 | `idle/happy` | `輕柔` | 教室的孩子也醒了。黏到剛剛。 | The kids from class woke up, too. They only just finished. |  |

**第 45 關**（Boss）

#### 開場　孤狼的試探　`c1-45a`

- **場景**：`c1` 新手村｜第 12 天・清晨
- **站位**：左＝{HERO}｜右＝洛倫
- **演出**：玫瑰花瓣先落下。洛倫擋住北邊的路，但劍沒有出鞘。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 洛倫 `h12` | 右 | `idle/normal` | `低沉` | 站住。這種程度，走不到海邊。 | Stop. At this level, you'll never reach the sea. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 洛倫！師父說你這是「快來」的意思！ | Loren! Master says that means "hurry up"! |  |
| 03 | 洛倫 `h12` | 右 | `idle/shy` | `輕柔` | ……師父，話太多了。 | ...Master talks too much. |  |
| 04 | 洛倫 `h12` | 右 | `idle/normal` | `低沉` | 那座山，三年前我也沒有砍倒。 | I couldn't cut that hill down, either. Three years ago. |  |
| 05 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 你試了幾次？ | How many times did you try? |  |
| 06 | 洛倫 `h12` | 右 | `idle/normal` | `低沉` | 一次。 | Once. |  |
| 07 | {HERO} `h0` | 左 | `attack/happy` | `急促` | 那就再一次啊！ | Then try again! |  |

#### 戰後　留下的地圖　`c1-45b`

- **場景**：`c1` 新手村｜第 12 天・清晨
- **站位**：左＝{HERO}｜右＝洛倫
- **演出**：洛倫轉身時嘴角動了一下。地圖上有一條用紅筆描過很多次的路。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 洛倫 `h12` | 右 | `lose/surprised` | `輕柔` | ……你的劍，變重了。 | ...Your sword has gotten heavier. |  |
| 02 | {HERO} `h0` | 左 | `win/smug` | `清脆` | 你剛剛，嘴角有笑對不對？ | You just smiled a little, didn't you? |  |
| 03 | 洛倫 `h12` | 右 | `idle/tired` | `低沉` | 風太大。這個，拿去。 | It was the wind. Here. Take this. |  |
| 04 | 旁白 | — | — | `平` | 那是一張地圖。去海邊的路，描了很多很多次。 | It was a map. The road to the sea had been traced again and again. |  |
| 05 | 洛倫 `h12` | 右 | `idle/normal` | `低沉` | 我先走。……下次，走慢一點等你。 | I'm going ahead. ...Next time, I'll walk slower. | `outr` |

### 第 46～50 關　再一次

**第 46 關**

#### 開場　第一隻怪物　`c1-46a`

- **場景**：`c1` 新手村｜第 12 天・上午
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：完全照第 1 關的分鏡重演一次，這次梅拉的動作乾淨俐落。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 麵包店門口，史萊姆又在舔招牌。這次是藍色的。 | At the bakery, a slime was licking the sign again. A blue one. |  |
| 02 | 安娜 `h2` | 右 | `idle/smug` | `輕柔` | 好眼熟的畫面。 | This looks familiar. |  |
| 03 | {HERO} `h0` | 左 | `win/smug` | `清脆` | 這次我知道那個圓圓的叫什麼！ | And this time, I know what the round thing is called! |  |
| 04 | {HERO} `h0` | 左 | `attack/happy` | `急促` | Bread！ | Bread! |  |

#### 戰後　老闆的第一個字　`c1-46b`

- **場景**：`c1` 新手村｜第 12 天・上午
- **站位**：左＝{HERO}｜右＝？？？（小灰）、安娜
- **演出**：鐵門慢慢拉起來，一道光照進村子。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 老闆睜開一隻眼睛：「那個……圓圓的……」 | The baker opened one eye. "That... round thing..." |  |
| 02 | {HERO} `h0` | 左 | `idle/happy` | `輕柔` | 沒關係，忘了就再一次。 | It's okay. If you forget, just try again. |  |
| 03 | 旁白 | — | — | `平` | 「……麵包。」鐵門拉起來了。 | "...Bread." The shutter rolled up. |  |
| 04 | ？？？（小灰） `n1` | 右 | `win/happy` | `清脆` | 再一次！ | Again! |  |
| 05 | 安娜 `h2` | 右 | `idle/surprised` | `輕柔` | 等等。他剛剛，選了那句來學。 | Wait. He just chose which word to copy. |  |

**第 47 關**

#### 開場　傳下去　`c1-47a`

- **場景**：`c1` 新手村｜第 12 天・中午
- **站位**：左＝安娜、{HERO}｜右＝亞瑟
- **演出**：「再一次」像接力一樣，從一個窗戶傳到另一個窗戶。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 一個人叫醒一個人，再叫醒下一個人。 | One person woke another, who woke another. |  |
| 02 | 亞瑟 `h1` | 右 | `idle/happy` | `輕柔` | 我去東邊。安娜，西邊拜託你。 | I'll take the east side. Anna, can you take the west? |  |
| 03 | 安娜 `h2` | 左 | `idle/smug` | `清脆` | 早就叫完了。 | Already done. |  |
| 04 | 旁白 | — | — | `平` | 藍色的蝙蝠飛下來，想把聲音叼走。 | Blue bats swooped down to steal the voices. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 這句不給你們！這句要留著！ | You can't have this one! We're keeping it! |  |

#### 戰後　路牌亮了　`c1-47b`

- **場景**：`c1` 新手村｜第 12 天・中午
- **站位**：左＝安娜、{HERO}｜右＝亞瑟
- **演出**：從村子中央往外，路牌一塊接一塊亮起。只有最後一段路還是黑的。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `win/happy` | `清脆` | 路牌亮了！一直亮到森林裡！ | The signs are lit! All the way into the forest! |  |
| 02 | 安娜 `h2` | 左 | `idle/normal` | `低沉` | 只剩最後一段。剛好被那座山壓住。 | There's one stretch left. That hill is sitting right on it. |  |
| 03 | {HERO} `h0` | 左 | `idle/normal` | `輕柔` | 那我們就去，請它起床。 | Then let's go ask it to wake up. |  |

**第 48 關**

#### 開場　燈油　`c1-48a`

- **場景**：`c1` 新手村｜第 12 天・傍晚
- **站位**：左＝{HERO}｜右＝守燈人
- **演出**：守燈人坐在熄掉的燈旁邊。藍色小幽靈安靜地圍著她。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 守燈人 `n2` | 右 | `idle/surprised` | `輕柔` | ……你們，又站起來了？ | ...You got back up? |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 第八次！我找你找好久！ | Eighth time! I've been looking for you! |  |
| 03 | 守燈人 `n2` | 右 | `idle/tired` | `低沉` | 我沒有燈油了。點不亮的。 | I'm out of oil. I can't light anything. |  |
| 04 | 旁白 | — | — | `平` | 小幽靈們哭了起來，把最後的火星也弄濕了。 | The little ghosts began to cry, soaking the last sparks. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/normal` | `急促` | 不哭不哭！我來想辦法！ | Don't cry! I'll think of something! |  |

#### 戰後　謝謝你　`c1-48b`

- **場景**：`c1` 新手村｜第 12 天・傍晚
- **站位**：左＝{HERO}｜右＝守燈人
- **演出**：整段最安靜的一場。守燈人聽到「謝謝」時，藍火自己跳了一下。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | {HERO}把那盞沒被吹熄的燈，還給了她。 | {HERO} gave back the one lamp she hadn't blown out. |  |
| 02 | {HERO} `h0` | 左 | `idle/happy` | `輕柔` | 謝謝你，留了一盞給我。 | Thank you for leaving one for me. |  |
| 03 | 守燈人 `n2` | 右 | `idle/surprised` | `無聲` | …… | ... |  |
| 04 | 守燈人 `n2` | 右 | `idle/shy` | `顫抖` | 這句話……我等了好久。 | I've waited so long... to hear that. |  |
| 05 | 旁白 | — | — | `平` | 沒有燈油的燈，自己亮了起來。 | With no oil at all, the lamp lit itself. | `white` |
| 06 | 守燈人 `n2` | 右 | `idle/normal` | `輕柔` | 明天，我替你照著路。晚安。 | Tomorrow, I'll light your way. Good night. |  |

**第 49 關**

#### 開場　我也是　`c1-49a`

- **場景**：`c1` 新手村｜第 13 天・黎明前
- **站位**：左＝{HERO}、安娜｜右＝？？？（小灰）
- **演出**：出發前。小灰縮在牆角不肯走。藍蘑菇一朵朵發光。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 你怎麼了？不想去嗎？ | What's wrong? Don't you want to come? |  |
| 02 | ？？？（小灰） `n1` | 右 | `idle/sad` | `顫抖` | 算了……變的……我也是。 | Never mind... made of... me, too. |  |
| 03 | 安娜 `h2` | 左 | `idle/surprised` | `輕柔` | 他是霧做的。跟大王一樣。 | He's made of fog. Just like the King. |  |
| 04 | ？？？（小灰） `n1` | 右 | `lose/scared` | `顫抖` | 打倒大王……我，不見？ | Beat the King... I... disappear? |  |
| 05 | 旁白 | — | — | `平` | 藍蘑菇噴出霧，想把小東西拉回去。 | Blue mushrooms puffed out fog, trying to pull him back. | `shake` |
| 06 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 不准！他是我們這邊的！ | No way! He's with us! |  |

#### 戰後　不是打倒，是叫醒　`c1-49b`

- **場景**：`c1` 新手村｜第 13 天・黎明前
- **站位**：左＝{HERO}｜右＝？？？（小灰）、亞瑟
- **演出**：梅拉蹲下來，跟小灰視線同高。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/happy` | `輕柔` | 聽好，我們不是要讓誰不見。 | Listen. We're not going to make anyone disappear. |  |
| 02 | {HERO} `h0` | 左 | `idle/normal` | `輕柔` | 是要讓大家，都再一次。 | We're going to give everyone another try. |  |
| 03 | ？？？（小灰） `n1` | 右 | `idle/confused` | `輕柔` | 我……也可以，再一次？ | Can I... try again, too? |  |
| 04 | 亞瑟 `h1` | 右 | `idle/surprised` | `輕柔` | 那句話，沒有人教過他。 | Nobody taught him that sentence. |  |
| 05 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 當然可以！你說得超好！ | Of course you can! That was perfect! |  |

**第 50 關**（Boss）

#### 開場　完結　算了大王　`c1-50a`

- **場景**：`c1` 新手村｜第 13 天・日出前
- **站位**：左＝{HERO}｜右＝算了大王
- **演出**：守燈人的藍燈照出整條路。大王坐在最後一塊路牌上，比雲還高。全章 Boss 戰，前三句後換主題曲。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 算了大王 `n3` | 右 | `idle/happy` | `低沉` | 你又來啦。不累嗎？ | You came back. Aren't you tired? |  |
| 02 | {HERO} `h0` | 左 | `idle/normal` | `輕柔` | 累啊。 | Of course I am. |  |
| 03 | 算了大王 `n3` | 右 | `idle/confused` | `低沉` | 背了又忘，忘了又背。好可憐喔。 | You learn, you forget. You forget, you learn. Poor thing. |  |
| 04 | {HERO} `h0` | 左 | `idle/smug` | `清脆` | 我一個字，忘過十次。 | I've forgotten a single word ten times. |  |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 所以，我也背了十一次！ | So I've learned it eleven times! | `hit` |
| 06 | 算了大王 `n3` | 右 | `attack/surprised` | `顫抖` | 十一……次？為什麼，比十次多？ | Eleven...? Why is that more than ten? |  |
| 07 | {HERO} `h0` | 左 | `attack/happy` | `急促` | 因為我最會的，就是再一次！ | Because "again" is what I do best! |  |

#### 戰後　再一次　`c1-50b`

- **場景**：`c1` 新手村｜第 13 天・日出
- **站位**：左＝？？？（小灰）、{HERO}｜右＝算了大王
- **演出**：小灰喊出第一句自己的話，全村回應。大王一圈一圈縮小。日出照進來。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 算了大王 `n3` | 右 | `lose/scared` | `顫抖` | 算了、算了……我只會，說這句…… | Never mind, never mind... It's all I know how to say... |  |
| 02 | ？？？（小灰） `n1` | 左 | `attack/angry` | `急促` | 再——一次！ | A--gain! |  |
| 03 | 旁白 | — | — | `平` | 整座森林把這句話傳回來。再一次，再一次，再一次。 | The whole forest echoed it back. Again. Again. Again. | `white` `clear` |
| 04 | 旁白 | — | — | `平` | 村民全站了起來。大王越縮越小，變成一顆枕頭。 | Everyone in the village stood up. The King shrank down to a pillow. |  |
| 05 | 算了大王 `n3` | 右 | `idle/sad` | `輕柔` | 我也……可以嗎？再一次？ | Me, too...? Can I try again? |  |
| 06 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 可以啊！先從早安開始！ | Sure! Start with "good morning"! |  |
| 07 | 算了大王 `n3` | 右 | `idle/shy` | `輕柔` | ……早、早安。 | ...G-good morning. |  |

#### 章末動畫　第一章完結　`c1-fin`

- **場景**：`c1` 新手村｜第 13 天・早晨
- **站位**：左＝{HERO}｜右＝？？？（小灰）、守燈人、亞瑟、安娜
- **演出**：完結動畫。麵包店開門、路牌全亮、綠圍巾織到一半。最後一顆鏡頭：日文版的港口，藍色影子舉著盾回頭。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 麵包店開門了。店門口，多了一顆會說早安的枕頭。 | The bakery opened. By the door sat a pillow that says good morning. |  |
| 02 | 旁白 | — | — | `平` | 老闆分它一塊麵包。招牌上的字，亮得好漂亮。 | The baker gave it some bread. The sign was shining beautifully. |  |
| 03 | ？？？（小灰） `n1` | 右 | `idle/confused` | `輕柔` | {HERO}。我，聞到花的味道。 | {HERO}. I smell... flowers. |  |
| 04 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 你要自己去找？……好。約好再見喔。 | You want to go find them yourself? ...Okay. Promise we'll meet again. |  |
| 05 | ？？？（小灰） `n1` | 右 | `win/happy` | `清脆` | 再見！再一次見！ | See you again! See you, again! | `outr` |
| 06 | 守燈人 `n2` | 右 | `idle/happy` | `輕柔` | 路亮了，往海邊。……早安。 | The road is lit, all the way to the sea. ...Good morning. |  |
| 07 | 亞瑟 `h1` | 右 | `idle/surprised` | `輕柔` | 守燈的人，第一次沒有說晚安。 | That's the first time she didn't say good night. |  |
| 08 | 安娜 `h2` | 右 | `idle/smug` | `輕柔` | 走吧。這次，跟著路牌走。 | Let's go. And this time, follow the signs. |  |
| 09 | {HERO} `h0` | 左 | `attack/happy` | `急促` | 港灣城，等我們！先衝再說！ | Harbor City, here we come! Charge first, talk later! |  |
| 10 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | ……那是廁所的路牌。 | ...That sign says "Toilet." |  |
| 11 | 旁白 | — | — | `平` | 同一刻，港口。藍色的影子舉起盾，回過了頭。 | At that same moment, at the harbor, a blue shadow raised its shield and looked back. | `dim` |
| 12 | 旁白 | — | — | `平` | 第一章　完 | End of Chapter One. |  |

---

## 5. 伏筆對照表

| 埋在 | 收在 | 內容 |
|---|---|---|
| 第 1 關「那個圓圓的」 | 第 46 關 | 主角自己說出 Bread，再幫老闆想起來 |
| 第 6 關「你只念了九個」 | 第 43 關 | 第十個字就是 again |
| 第 15 關影子歸隊 | 第 16 關、完結 | 影子帶回一天的記憶，再去港口幫忙 |
| 第 19 關「我話很多」 | 第 38 關 | 小灰用主角的話安慰主角 |
| 第 20 關「停下來，說出來」 | 第 25 關 | 主角用同一招幫石巨人回家 |
| 第 31 關「我們再——」 | 第 43 關 | 被打斷的字是「再一次」 |
| 第 32 關分出去的半個麵包 | 第 44 關 | 小灰用麵包店包裝紙黏好單字簿 |
| 第 39 關留下的一盞燈 | 第 48 關 | 主角把燈還給她，說了謝謝 |
| 每次都說「晚安」 | 完結 | 第一次說「早安」 |

**留給後面的**：瑪莉亞的下一句歌詞（英 2）、小灰的名字（日 2）、洛倫說的「下次走慢一點」（英 5）、守燈人的名字（日 5）。

## 6. 接進遊戲時要注意

1. **對話資料可以多加兩格**：現在一句是 `[誰, 台詞, 動作/表情, 位置, 演出]`，在後面加「外文」和「語氣」就好，舊的程式會自動忽略：

   ```json
   ["h0", "所以，我也背了十一次！", "attack/angry", "", "hit", "So I've learned it eleven times!", "fast"]
   ```

   語氣代號：清脆 `bright`、輕柔 `soft`、急促 `fast`、低沉 `low`、顫抖 `shaky`、無聲 `mute`。
2. **語言切換鈕**：建議放在對話框右上角，三段循環「中 → 英 → 中英一起」，並記住玩家的選擇。英文比中文長，`中英一起` 時英文字要小一號。
3. **`{HERO}` 要在播放前換掉**。名字最多 12 個字，這份已檢查過，換上最長的名字也不超過 36 個字（兩行）。`Player1234` 這種自動名字要當成沒取名，顯示「梅拉」。
4. **第 1～15 關也要套用**：那份寫的是「梅拉／Mera」，英文版播放時直接換成玩家名字即可，不用改稿。
5. **有配音的句子念不出玩家的名字**：錄音時跳過 `{HERO}`，或是這幾句只用滴滴聲。
6. **第 40 關是「打贏了，劇情卻輸」**：玩家照樣拿星星和獎勵，只是劇情往下掉。
7. **要改關卡設定**：第 20～50 關的 Boss 現在是亞瑟、安娜輪流，要換成第 2 節的表；小怪不用改，劇本已經照現在的出場順序寫。
8. **需要新代號、新圖和名牌顏色**：小灰 `n1`、守燈人 `n2`、算了大王 `n3`。路牌石巨人 `n5` 和不倒翁 `n6` 可以用現有的怪物圖放大。
9. **同一個人不能同時站兩邊**，所以第 16 關影子敬禮用旁白帶過。
