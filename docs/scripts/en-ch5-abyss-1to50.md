# 英文版第五章・深淵殿 第 1～50 關：說不出口的話

> 接在遊戲裡的第五章序幕（`c5`）後面。全劇在第 50 關完結。共 61 段、328 句，中英對照。
> 遊戲用資料：[data/vn-scenes-en-c5.json](data/vn-scenes-en-c5.json)｜Boss 表：[data/boss-table-en.json](data/boss-table-en.json)｜設定筆記：[settings-for-a.md](settings-for-a.md)

- [1. 這一章在演什麼](#1-這一章在演什麼)
- [2. Boss 表](#2-boss-表)
- [3. 伏筆對照](#3-伏筆對照)
- [4. 完整劇本](#4-完整劇本)

---

## 1. 這一章在演什麼

**一句話**：霧的中心沒有魔王，只有大家沒說出口的話。把話一句一句說出來，霧也有了自己的名字。

| 關卡 | 段落 | 發生什麼 |
|---|---|---|
| 1～10 | 國王 | 影子在練習跟王后道歉；「回家吃飯」四個字叫醒國王 |
| 11～20 | 洛倫 | 書庫三年沒有讀者；洛倫等到遲來三年的「辛苦了」 |
| 21～30 | 福德 | 茶葉、三個杯子，師徒三人第一次到齊 |
| 31～40 | 主角忘了大家 | 主角擋下整片霧。十二個夥伴一起喊{HERO}的名字，把人叫回來 |
| 41～50 | 完結 | 每個人說出最難的一句話，霧從「詞窮」改名叫「還沒說」 |

**節奏**：普通關只有開場 3～6 句，很快就能開打；每 5 關的 Boss 才有開場加戰後。第 50 關多一段章末動畫。

## 2. Boss 表

| 關 | 類型 | 名牌 | 英文名牌 |
|---|---|---|---|
| 5 | 👤 霧影 | 霧影・亞歷山大 | Shadow of Alexander |
| 10 | 🌑 黑化 | 墮落・亞歷山大 | Fallen Alexander |
| 15 | 🔥 不打不相識 | 咬人書館長 | Head Librarian |
| 20 | 🌑 黑化 | 墮落・洛倫 | Fallen Loren |
| 25 | 🤝 切磋 | 切磋・亞歷山大 | Sparring: Alexander |
| 30 | 🌑 黑化 | 墮落・福德 | Fallen Ford |
| 35 | 🤝 切磋 | 切磋・洛倫 | Sparring: Loren |
| 40 | 🌑 黑化 | 墮落・{HERO} | Fallen {HERO} |
| 45 | 👹 新魔王 | 魔王大集合 | The Quitter Kings |
| 50 | 👹 新魔王 | 詞窮之霧 | The Wordless Fog |

**遊戲裡還沒有的角色**

| 代號 | 名字 | 英文 | 外型 |
|---|---|---|---|
| `n12` | 咬人書館長 | Head Librarian | 戴眼鏡 |
| `n13` | 魔王大集合 | The Quitter Kings | 四個影子疊在一起 |

## 3. 伏筆對照

| 埋在 | 收在 | 內容 |
|---|---|---|
| 第一章第 1 關「那個圓圓的」 | 第 43 關、完結 | 同一種史萊姆；結尾買十三個麵包 |
| 第一章第 45 關「走慢一點等你」 | 第 23 關 | 洛倫真的停下來等 |
| 序幕：亞瑟站在前面 | 第 39 關 | 換主角站在前面 |
| 克洛的九十九次 | 第 40 關 | 第一百次，回來了 |
| 第三章的圍巾 | 第 50 關 | 亞瑟終於說出口，安娜等了一年 |
| 日文版第五章點燈 | 第 48、50 關 | 每說一句，天上就亮一盞 |

---

## 4. 完整劇本

### 第 1 關

#### 第 1 關・開場　三十六包茶葉　`c5-1a`

- **場景**：`c5` 深淵殿｜第 47 天・清晨
- **站位**：左＝安娜、{HERO}｜右＝亞瑟、依娜
- **演出**：茶葉一包一包排得很整齊，都沒拆。小幽靈在旁邊看守。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/normal` | `輕柔` | 三十六包。一個月一包，剛好三年。 | Thirty-six packs. One a month. Exactly three years. |  |
| 02 | 安娜 `h2` | 左 | `idle/surprised` | `急促` | 沒有拆。但是每一包，灰塵都擦過了。 | None are opened. But every one has been dusted. |  |
| 03 | 依娜 `h3` | 右 | `idle/sad` | `輕柔` | 一定是捨不得喝。 | Someone couldn't bear to drink it. |  |
| 04 | 旁白 | — | — | `平` | 黑色的小幽靈抱著茶葉，不准任何人拿走。 | A black ghost hugged the tea and let no one take it. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 我們不拿！我們要去找它的主人！ | We're not taking it! We're looking for its owner! |  |

### 第 2 關

#### 第 2 關・開場　越來越模糊的字　`c5-2a`

- **場景**：`c5` 深淵殿｜第 47 天・上午
- **站位**：左＝{HERO}｜右＝依娜、安娜
- **演出**：牆上的字碰到就散掉。依娜開始記錄。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/serious` | `低沉` | 牆上的字，往下越來越淡。 | The words on the walls fade the deeper we go. |  |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 「謝……」後面，看不清楚了。 | "Tha..." I can't read the rest. |  |
| 03 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 都是很短的句子。像是……沒說完的話。 | They're all short. Like... things people never finished saying. |  |
| 04 | 旁白 | — | — | `平` | 黑色的毒菇從字縫長出來，把筆畫一點點吃掉。 | Black mushrooms grew from the cracks and ate the letters bit by bit. | `shake` |

### 第 3 關

#### 第 3 關・開場　看守的眼睛　`c5-3a`

- **場景**：`c5` 深淵殿｜第 47 天・下午
- **站位**：左＝依娜｜右＝亞瑟、{HERO}
- **演出**：眼睛牆，每一隻都在哭。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 整面牆都是黑色的眼睛。每一隻，都在流眼淚。 | A whole wall of black eyes. Every one of them was crying. |  |
| 02 | 亞瑟 `h1` | 右 | `idle/sad` | `輕柔` | 不像在生氣。 | They don't look angry. |  |
| 03 | 依娜 `h3` | 左 | `idle/confused` | `輕柔` | 這裡的霧，濃度最高。可是……好安靜。 | The fog is thickest here. But... it's so quiet. |  |
| 04 | {HERO} `h0` | 右 | `idle/sad` | `輕柔` | 是不是，有什麼話想說？ | Maybe it has something to say? |  |
| 05 | 旁白 | — | — | `平` | 眼睛一起轉了過來。 | All the eyes turned to look at them. | `shake` |

### 第 4 關

#### 第 4 關・開場　國王的披風　`c5-4a`

- **場景**：`c5` 深淵殿｜第 47 天・黃昏
- **站位**：左＝{HERO}｜右＝安娜、亞瑟
- **演出**：地上掉著國王的披風和購物清單。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 是國王的披風。掉在樓梯上。 | It's the king's cape. On the stairs. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 口袋有清單！「雞蛋十二顆，不要破。」 | There's a list in the pocket! "Twelve eggs. Don't break them." |  |
| 03 | 亞瑟 `h1` | 右 | `idle/serious` | `低沉` | 陛下不會丟下這張清單。一定出事了。 | His Majesty would never drop this. Something's happened. |  |
| 04 | 旁白 | — | — | `平` | 黑色的骷髏衛兵舉起長槍，對準了他們。 | Black skeleton guards raised their spears. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 我們是來送雞蛋的！真的！ | We're here about the eggs! Really! |  |

### 第 5 關（Boss）

#### 第 5 關・開場　練習道歉的國王　`c5-5a`

- **場景**：`c5` 深淵殿｜第 47 夜
- **站位**：左＝{HERO}、墮落・亞歷山大｜右＝墮落・亞歷山大、安娜、亞瑟
- **演出**：Boss：亞歷山大的霧影，對著鏡子練習道歉。喜劇開場。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・亞歷山大 `h8!` | 右 | `idle/hollow` | `低沉` | 老婆，朕錯了。……不對。老婆，我錯了。 | My queen, we were wrong. ...No. Honey, I was wrong. | `fog` |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 國王在……對著牆壁道歉？ | The king is... apologizing to a wall? |  |
| 03 | 安娜 `h2` | 右 | `idle/smug` | `清脆` | 在練習。練得很熟。 | He's practicing. He's good at it. |  |
| 04 | 墮落・亞歷山大 `h8!` | 左 | `attack/angry` | `急促` | 誰！誰偷聽朕說話！ | Who's there?! Who dares listen in?! |  |
| 05 | 亞瑟 `h1` | 右 | `hurt/scared` | `顫抖` | 我們什麼都沒聽到，陛下！ | We didn't hear a thing, Your Majesty! |  |
| 06 | 墮落・亞歷山大 `h8!` | 左 | `idle/corrupted` | `低沉` | 聽到的人，全部留下來！ | Everyone who heard that stays here! | `red` |

#### 第 5 關・戰後　沒有寄出去的道歉　`c5-5b`

- **場景**：`c5` 深淵殿｜第 47 夜
- **站位**：左＝{HERO}、安娜｜右＝亞歷山大、依娜
- **演出**：影子說出為何離開：沒有跟王后說再見。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞歷山大 `h8` | 右 | `idle/sad` | `輕柔` | 朕走的時候，沒有叫醒她。 | When I left, I didn't wake her. | `clear` |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 沒有說再見？ | You didn't say goodbye? |  |
| 03 | 亞歷山大 `h8` | 右 | `idle/sad` | `輕柔` | 怕一說，就走不了了。所以練習到現在。 | I feared that if I did, I couldn't go. So I've been practicing ever since. |  |
| 04 | 安娜 `h2` | 左 | `idle/normal` | `輕柔` | 練習得夠了。回去直接說。 | You've practiced enough. Go home and say it. |  |
| 05 | 旁白 | — | — | `平` | 影子整理好鬍子，往下面的大廳走去。 | The shadow straightened its beard and headed for the hall below. | `white` |
| 06 | 依娜 `h3` | 右 | `idle/serious` | `低沉` | 本人在下面。跟著他。 | The real one is down there. Follow him. |  |

### 第 6 關

#### 第 6 關・開場　朕的棋盤　`c5-6a`

- **場景**：`c5` 深淵殿｜第 48 天・清晨
- **站位**：左＝{HERO}、亞瑟｜右＝依娜、安娜
- **演出**：大廳地板是棋盤，石巨人是棋子。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/surprised` | `急促` | 地板是棋盤。我們，站在格子上。 | The floor is a chessboard. We're standing on the squares. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 那我是什麼？國王？騎士？ | Then what am I? The king? A knight? |  |
| 03 | 安娜 `h2` | 右 | `idle/smug` | `清脆` | 小兵。 | A pawn. |  |
| 04 | 亞瑟 `h1` | 左 | `win/happy` | `清脆` | 小兵走到底，可以變成任何棋子喔。 | A pawn that reaches the end can become anything, you know. |  |
| 05 | 旁白 | — | — | `平` | 黑色的石巨人往前一格。輪到他們了。 | A black stone giant moved forward one square. It was their turn. | `shake` |

### 第 7 關

#### 第 7 關・開場　王后的花園　`c5-7a`

- **場景**：`c5` 深淵殿｜第 48 天・上午
- **站位**：左＝喵丸、愛子｜右＝愛子、{HERO}
- **演出**：國王在深淵裡種了一小塊花園，全都枯了。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `idle/sad` | `輕柔` | 這裡有小花園。全都枯掉了。 | There's a little garden here. It's all withered. |  |
| 02 | 喵丸 `h4` | 左 | `idle/serious` | `低沉` | 愛子和我，抄近路追上來了，喵。 | Aiko and I took a shortcut, meow. |  |
| 03 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 人越來越多了！ | We're getting bigger! |  |
| 04 | 愛子 `h5` | 左 | `idle/normal` | `輕柔` | 牌子寫著：「給王后」。 | The sign says, "For the Queen." |  |
| 05 | 旁白 | — | — | `平` | 只剩一朵還活著。黑色的，而且會咬人。 | Only one flower was still alive. It was black, and it bit. | `shake` |

### 第 8 關

#### 第 8 關・開場　斷掉的電話線　`c5-8a`

- **場景**：`c5` 深淵殿｜第 48 天・下午
- **站位**：左＝亞瑟、喵丸｜右＝波波
- **演出**：波波趕到，接收到王后的訊息。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `idle/normal` | `輕柔` | 本機抵達。攜帶包裹一件：王后的留言。 | I have arrived. One delivery: a message from the queen. |  |
| 02 | 亞瑟 `h1` | 左 | `idle/surprised` | `急促` | 王后？說了什麼？ | The queen? What did she say? |  |
| 03 | 波波 `h7` | 右 | `idle/serious` | `低沉` | 只有四個字。語氣：非常危險。 | Only four words. Tone: extremely dangerous. |  |
| 04 | 喵丸 `h4` | 左 | `hurt/scared` | `顫抖` | 不用念了，喵。我懂，喵。 | No need to read it, meow. I understand, meow. |  |
| 05 | 旁白 | — | — | `平` | 黑色的蜘蛛用網子包住訊息，不讓它送到。 | A black spider wrapped the message in its web to stop it. | `shake` |

### 第 9 關

#### 第 9 關・開場　雞蛋護送隊　`c5-9a`

- **場景**：`c5` 深淵殿｜第 48 天・黃昏
- **站位**：左＝芙蕾｜右＝瑪莉亞、{HERO}、安娜
- **演出**：芙蕾與瑪莉亞帶著十二顆雞蛋趕來。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 瑪莉亞 `h9` | 右 | `win/happy` | `清脆` | 雞蛋，十二顆。一顆都沒有破。 | Twelve eggs. Not one is broken. |  |
| 02 | 芙蕾 `h6` | 左 | `idle/smug` | `清脆` | 全程冷藏。當然是我的功勞。 | Kept cold the whole way. Thanks to me, of course. |  |
| 03 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 瑪莉亞！芙蕾！ | Maria! Freya! |  |
| 04 | 芙蕾 `h6` | 左 | `idle/shy` | `輕柔` | 才不是擔心你們。是雞蛋很重。 | I wasn't worried about you. The eggs were just heavy. |  |
| 05 | 旁白 | — | — | `平` | 黑色的鐵螯蟹伸出大剪刀，對準了雞蛋。 | A black crab reached out its claws, aiming at the eggs. | `shake` |
| 06 | 安娜 `h2` | 右 | `attack/brave` | `急促` | 保護雞蛋！ | Protect the eggs! |  |

### 第 10 關（Boss）

#### 第 10 關・開場　朕不需要任何人　`c5-10a`

- **場景**：`c5` 深淵殿｜第 48 夜
- **站位**：左＝亞瑟、{HERO}、墮落・亞歷山大｜右＝墮落・亞歷山大、瑪莉亞
- **演出**：Boss：黑化的亞歷山大本人。王座、空蕩蕩的大廳，回音很重。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・亞歷山大 `h8!` | 右 | `idle/hollow` | `低沉` | 朕的王國……鴉雀無聲。很好。 | My kingdom... silent. Good. | `fog` |
| 02 | 亞瑟 `h1` | 左 | `attack/brave` | `急促` | 陛下！我是亞瑟！請您回去！ | Your Majesty! It's Arthur! Please come home! |  |
| 03 | 墮落・亞歷山大 `h8!` | 右 | `idle/corrupted` | `低沉` | 退下。朕，不需要任何人。 | Leave. I need no one. | `red` |
| 04 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 騙人！你需要雞蛋！ | Liar! You need eggs! |  |
| 05 | 瑪莉亞 `h9` | 右 | `idle/serious` | `低沉` | 陛下。王后託我帶話。 | Your Majesty. The queen asked me to tell you something. |  |
| 06 | 墮落・亞歷山大 `h8!` | 左 | `hurt/scared` | `顫抖` | …………王、后？ | ......The... queen? |  |

#### 第 10 關・戰後　回家吃飯　`c5-10b`

- **場景**：`c5` 深淵殿｜第 48 夜
- **站位**：左＝亞歷山大｜右＝瑪莉亞、{HERO}、安娜
- **演出**：喚醒詞 family。四個字的留言揭曉。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 瑪莉亞 `h9` | 右 | `idle/smug` | `清脆` | 「回家吃飯。」 | "Come home for dinner." | `white` |
| 02 | 亞歷山大 `h8` | 左 | `hurt/scared` | `顫抖` | 遵命！朕馬上回去！ | Yes, dear! Right away! | `clear` |
| 03 | {HERO} `h0` | 右 | `win/happy` | `清脆` | Family！家人！比我們的必殺技還有用！ | Family! That works better than our best attack! |  |
| 04 | 亞歷山大 `h8` | 左 | `idle/serious` | `低沉` | 咳。朕只是……尊重最高決策機關。 | Ahem. I simply... respect the highest authority. |  |
| 05 | 亞歷山大 `h8` | 左 | `idle/sad` | `輕柔` | 不過，還不能走。洛倫還在下面，替朕擋著霧。 | But I can't leave yet. Loren is below, holding back the fog for me. |  |
| 06 | 安娜 `h2` | 右 | `idle/serious` | `低沉` | 三年來，一直都是。 | Loren has been, for three years. |  |

### 第 11 關

#### 第 11 關・開場　不收外人的圖書館　`c5-11a`

- **場景**：`c5` 深淵殿｜第 49 天・清晨
- **站位**：左＝{HERO}｜右＝依娜
- **演出**：進入萬詞殿的書庫。安靜，灰塵很厚。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/surprised` | `急促` | 書庫！全世界的字，都從這裡來！ | The stacks! Every word in the world comes from here! |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 我背過的字，也在這裡嗎？ | Are the words I've learned here, too? |  |
| 03 | 依娜 `h3` | 右 | `win/happy` | `清脆` | 有喔。……你的那一櫃，借書卡換了十一張。 | They are. ...Your shelf is on its eleventh library card. |  |
| 04 | 旁白 | — | — | `平` | 黑色的殼蝸牛掛著牌子：「請保持安靜」。 | A black snail wore a sign that said, "Quiet, please." | `shake` |
| 05 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 噓——！這個我最不會！ | Shhh! This is what I'm worst at! |  |

### 第 12 關

#### 第 12 關・開場　會咬人的規定　`c5-12a`

- **場景**：`c5` 深淵殿｜第 49 天・上午
- **站位**：左＝{HERO}｜右＝安娜
- **演出**：借書規定牌：逾期一天，咬一口。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 「借書逾期，一天咬一口。」 | "Overdue books: one bite per day." |  |
| 02 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 我小時候借過一本，還沒還。 | I borrowed one when I was little. I never returned it. |  |
| 03 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | ……那要被咬四千口。 | ...That's four thousand bites. |  |
| 04 | 旁白 | — | — | `平` | 黑色的咬人書聽到了，舔了舔書角。 | A black book overheard and licked its corners. | `shake` |
| 05 | {HERO} `h0` | 左 | `lose/cry` | `顫抖` | 可以分期嗎！ | Can I pay in installments?! |  |

### 第 13 關

#### 第 13 關・開場　漏水的天花板　`c5-13a`

- **場景**：`c5` 深淵殿｜第 49 天・下午
- **站位**：左＝瑪莉亞｜右＝愛子、依娜
- **演出**：書庫漏雨，滴下來的是模糊的字。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `idle/confused` | `輕柔` | 天花板在滴水。滴下來的，是字。 | The ceiling is dripping. It's dripping words. |  |
| 02 | 瑪莉亞 `h9` | 左 | `idle/sad` | `輕柔` | 「對不起」「對不起」……都是同一句。 | "I'm sorry." "I'm sorry." ...They're all the same. |  |
| 03 | 依娜 `h3` | 右 | `idle/serious` | `低沉` | 沒說出口的話，會沉到這裡。原來是真的。 | Unspoken words sink down here. So it's true. |  |
| 04 | 旁白 | — | — | `平` | 黑色的破傘接住那些字，一句都不肯放開。 | A black umbrella caught the words and wouldn't let go of a single one. | `shake` |

### 第 14 關

#### 第 14 關・開場　熄燈的書庫　`c5-14a`

- **場景**：`c5` 深淵殿｜第 49 天・黃昏
- **站位**：左＝{HERO}｜右＝亞瑟、克洛
- **演出**：書庫深處的燈一盞盞熄滅，像有人在關燈。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/serious` | `低沉` | 燈在熄。從最裡面，一盞一盞。 | The lights are going out. One by one, from the inside. |  |
| 02 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 守燈姊姊……不在這裡嗎？ | Isn't the lamplighter here? |  |
| 03 | 克洛 `h10` | 右 | `idle/normal` | `輕柔` | 她在上面，很高的地方。我看過。 | She's above us. Somewhere very high. I've seen it. |  |
| 04 | 克洛 `h10` | 右 | `idle/serious` | `低沉` | 這邊的燈，得靠我們自己點。 | These lamps, we'll have to light ourselves. |  |
| 05 | 旁白 | — | — | `平` | 黑色的燈籠怪搖搖晃晃，把最後的光吞了下去。 | A black lantern swayed over and swallowed the last light. | `shake` |

### 第 15 關（Boss）

#### 第 15 關・開場　三年沒有人來借書　`c5-15a`

- **場景**：`c5` 深淵殿｜第 49 夜
- **站位**：左＝{HERO}、依娜｜右＝咬人書館長
- **演出**：Boss：咬人書館長，戴眼鏡、很有禮貌但會咬人。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 咬人書館長 `n12` | 右 | `idle/serious` | `低沉` | 歡迎光臨。請出示借書證。 | Welcome. Your library card, please. |  |
| 02 | {HERO} `h0` | 左 | `idle/shy` | `輕柔` | 我……忘記帶了。 | I... forgot it. |  |
| 03 | 咬人書館長 `n12` | 右 | `attack/angry` | `急促` | 三年！整整三年！終於有人來，竟然沒帶證件！ | Three years! Three whole years! Someone finally comes, without a card! |  |
| 04 | 依娜 `h3` | 左 | `idle/surprised` | `急促` | 三年，沒有人來借過書？ | Nobody's borrowed a book in three years? |  |
| 05 | 咬人書館長 `n12` | 右 | `idle/sad` | `輕柔` | 大家都說，字太難了，不看了。 | They all said words are too hard, and stopped reading. |  |
| 06 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 我看！我要借！先讓我過關！ | I'll read! I'll borrow one! Just let me through first! |  |

#### 第 15 關・戰後　第一位讀者　`c5-15b`

- **場景**：`c5` 深淵殿｜第 49 夜
- **站位**：左＝{HERO}、咬人書館長｜右＝咬人書館長、安娜
- **演出**：館長發出三年來第一張借書證。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 咬人書館長 `n12` | 右 | `idle/surprised` | `急促` | 你……真的要借？ | You... really want to borrow one? | `clear` |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 真的！這本！有圖的！ | Really! This one! With pictures! |  |
| 03 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 四千口的事，先不要提。 | Don't mention the four thousand bites. |  |
| 04 | 咬人書館長 `n12` | 左 | `win/happy` | `清脆` | 三年來，第一位讀者。這張，請收好。 | My first reader in three years. Please take good care of this. | `white` |
| 05 | 旁白 | — | — | `平` | 借書證上寫著：「{HERO}。不用還，記得回來看就好。」 | The card read, "{HERO}. No need to return it. Just come back and visit." |  |
| 06 | 咬人書館長 `n12` | 左 | `idle/serious` | `低沉` | 往下走，請小聲。那裡有個人，三年沒有說話了。 | Keep your voices down below. Someone there hasn't spoken in three years. |  |

### 第 16 關

#### 第 16 關・開場　站姿要正　`c5-16a`

- **場景**：`c5` 深淵殿｜第 50 天・清晨
- **站位**：左＝{HERO}、安娜｜右＝亞瑟、{HERO}
- **演出**：洛倫的營地：一個人的杯子，擦得很亮。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 只有一個杯子。一個人的份。 | Only one cup. Enough for one. |  |
| 02 | 亞瑟 `h1` | 右 | `idle/sad` | `輕柔` | 旁邊還放著兩個，沒有用過的。 | There are two more beside it. Never used. |  |
| 03 | 安娜 `h2` | 左 | `idle/normal` | `輕柔` | 牆上刻著：「站姿要正。」刻了一千多次。 | Carved on the wall: "Stand up straight." Over a thousand times. |  |
| 04 | 旁白 | — | — | `平` | 黑色的不倒翁站得筆直，一次都不肯倒。 | A black daruma stood perfectly straight and refused to fall. | `shake` |
| 05 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 不會倒的不倒翁，好可憐！讓它休息！ | A daruma that can't fall over? Poor thing! Let it rest! |  |

### 第 17 關

#### 第 17 關・開場　師父的腳印　`c5-17a`

- **場景**：`c5` 深淵殿｜第 50 天・上午
- **站位**：左＝{HERO}｜右＝安娜、亞瑟
- **演出**：福德比大家先到，留下燒焦的腳印。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | 地上有燒焦的腳印。很新。 | Scorched footprints. Fresh ones. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 是師父！他先下去了！ | That's Master! He went ahead! |  |
| 03 | 亞瑟 `h1` | 右 | `idle/serious` | `低沉` | 福德前輩，膝蓋不是很痛嗎…… | But Master Ford's knees were hurting... |  |
| 04 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 他每個月都走三天山路，來送茶葉。 | He's walked three days every month to bring that tea. |  |
| 05 | 旁白 | — | — | `平` | 黑色的狐火踩著腳印，想把它們弄亂。 | Black foxfire danced over the footprints to blur them. | `shake` |

### 第 18 關

#### 第 18 關・開場　劍痕　`c5-18a`

- **場景**：`c5` 深淵殿｜第 50 天・下午
- **站位**：左＝安娜、亞瑟｜右＝依娜、{HERO}
- **演出**：牆上三年的劍痕，越來越淺。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/serious` | `低沉` | 牆上的劍痕，越靠近裡面，越淺。 | The sword marks get shallower the deeper we go. |  |
| 02 | 安娜 `h2` | 左 | `idle/sad` | `輕柔` | 越來越沒有力氣了。 | Loren was running out of strength. |  |
| 03 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 洛倫！撐住！我帶了很吵的東西！ | Loren! Hang on! I've brought something very loud! |  |
| 04 | 亞瑟 `h1` | 左 | `idle/confused` | `輕柔` | 什麼東西？ | What is it? |  |
| 05 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 我！ | Me! |  |
| 06 | 旁白 | — | — | `平` | 黑色的長蛇被吵醒，捲住了整條走廊。 | The noise woke a long black snake, and it coiled around the whole hallway. | `shake` |

### 第 19 關

#### 第 19 關・開場　夾在劍鞘裡的紙　`c5-19a`

- **場景**：`c5` 深淵殿｜第 50 天・黃昏
- **站位**：左＝{HERO}｜右＝亞瑟、安娜
- **演出**：寶箱裡是劍鞘和福德的字條。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/surprised` | `急促` | 寶箱裡有劍鞘。裡面夾著紙條。 | There's a scabbard in the chest. With a note inside. |  |
| 02 | {HERO} `h0` | 左 | `idle/normal` | `輕柔` | 「站姿要正。吃飯要準時。……輸了，就回來。」 | "Stand up straight. Eat on time. ...If you lose, come home." |  |
| 03 | 安娜 `h2` | 右 | `idle/sad` | `輕柔` | 最後那句，被摺起來了。沒有看到吧。 | The last line was folded over. Loren probably never saw it. |  |
| 04 | 旁白 | — | — | `平` | 黑色的寶箱咬住紙條，不想讓人帶走。 | The black chest bit down on the note and wouldn't let it go. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 這是信！要送到的！ | It's a letter! It has to be delivered! |  |

### 第 20 關（Boss）

#### 第 20 關・開場　一個人就夠了　`c5-20a`

- **場景**：`c5` 深淵殿｜第 50 夜
- **站位**：左＝{HERO}、墮落・洛倫｜右＝墮落・洛倫、安娜
- **演出**：Boss：黑化的洛倫本人。玫瑰只剩花莖。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・洛倫 `h12!` | 右 | `idle/hollow` | `低沉` | ……後面，沒有人。所以，不能退。 | ...No one is behind me. So I can't fall back. | `fog` |
| 02 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 洛倫！後面有人了！一大堆！ | Loren! There's someone behind you now! A whole crowd! |  |
| 03 | 墮落・洛倫 `h12!` | 右 | `idle/corrupted` | `低沉` | 我 alone。一個人……就夠了。 | I'm alone. Alone... is enough. | `red` |
| 04 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | A loan？你欠誰錢啊？ | A loan? Who do you owe money to? |  |
| 05 | 安娜 `h2` | 右 | `idle/tired` | `低沉` | 現在不是背單字的時候。 | This is no time for vocabulary. |  |
| 06 | 墮落・洛倫 `h12!` | 左 | `attack/angry` | `急促` | …………吵死了！ | ......You're so loud! |  |

#### 第 20 關・戰後　夥伴　`c5-20b`

- **場景**：`c5` 深淵殿｜第 50 夜
- **站位**：左＝{HERO}、亞瑟｜右＝洛倫
- **演出**：喚醒詞 companion。洛倫聽到遲到三年的「辛苦了」。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `attack/brave` | `急促` | Companion！夥伴！這次我們有跟上！ | Companion! We caught up with you this time! | `white` |
| 02 | 洛倫 `h12` | 右 | `idle/tired` | `低沉` | ……慢死了。三年。 | ...You're slow. Three years. | `clear` |
| 03 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 還有信！「輸了，就回來。」 | And there's a letter! "If you lose, come home." |  |
| 04 | 洛倫 `h12` | 右 | `idle/surprised` | `急促` | ……師父的字。這裡，原來還有一行。 | ...Master's writing. There was one more line all along. |  |
| 05 | 亞瑟 `h1` | 左 | `win/happy` | `清脆` | 洛倫。這三年，辛苦了。 | Loren. Thank you for these three years. |  |
| 06 | 旁白 | — | — | `平` | 洛倫收起劍，轉過身去。肩膀，抖了很久。 | Loren sheathed the sword and turned away. Those shoulders shook for a long time. | `petal` |

### 第 21 關

#### 第 21 關・開場　一直都知道　`c5-21a`

- **場景**：`c5` 深淵殿｜第 51 天・清晨
- **站位**：左＝{HERO}｜右＝洛倫
- **演出**：洛倫說茶葉的事。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 洛倫 `h12` | 右 | `idle/normal` | `輕柔` | 茶葉，我知道是誰送的。 | The tea. I know who brought it. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 你早就知道了？ | You knew? |  |
| 03 | 洛倫 `h12` | 右 | `idle/shy` | `輕柔` | 那個人放完茶葉，都會在門口站很久。 | After leaving it, he'd stand at the door for a long time. |  |
| 04 | 洛倫 `h12` | 右 | `idle/sad` | `輕柔` | 我也站在門的這邊。……沒有開。 | I stood on this side of it, too. ...I never opened it. |  |
| 05 | 旁白 | — | — | `平` | 青綠色的史萊姆，把門縫黏得緊緊的。 | Teal slime had sealed the door shut. | `shake` |

### 第 22 關

#### 第 22 關・開場　熄掉的爐火　`c5-22a`

- **場景**：`c5` 深淵殿｜第 51 天・上午
- **站位**：左＝{HERO}、洛倫｜右＝洛倫、亞歷山大
- **演出**：蝙蝠帶來一塊冷掉的炭。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 洛倫 `h12` | 右 | `idle/serious` | `低沉` | 這是師父的炭。……冷的。 | This is Master's charcoal. ...It's cold. |  |
| 02 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 師父的火，從來沒有熄過！ | Master's fire has never gone out! |  |
| 03 | 亞歷山大 `h8` | 右 | `idle/serious` | `低沉` | 老友先去了最底下。朕攔不住他。 | My old friend went to the very bottom. I couldn't stop him. |  |
| 04 | 旁白 | — | — | `平` | 青綠色的蝙蝠飛過，翅膀上都是灰。 | Teal bats flew past, their wings covered in ash. | `shake` |
| 05 | 洛倫 `h12` | 左 | `attack/brave` | `急促` | 走。這次，我開門。 | Let's go. This time, I'll open the door. |  |

### 第 23 關

#### 第 23 關・開場　走慢一點　`c5-23a`

- **場景**：`c5` 深淵殿｜第 51 天・下午
- **站位**：左＝{HERO}｜右＝洛倫
- **演出**：洛倫實現第一章的約定：走慢一點等主角。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/tired` | `低沉` | 呼……呼……洛倫，你好快…… | Huff... huff... Loren, you're so fast... |  |
| 02 | 旁白 | — | — | `平` | 洛倫停下來，站在原地。 | Loren stopped and stood still. |  |
| 03 | 洛倫 `h12` | 右 | `idle/shy` | `輕柔` | ……說過了。下次，會走慢一點。 | ...I told you. Next time, I'd walk slower. |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 你記得！ | You remembered! |  |
| 05 | 旁白 | — | — | `平` | 青綠色的小幽靈追上來，學他們肩並肩走。 | Teal ghosts caught up and copied them, side by side. | `shake` |

### 第 24 關

#### 第 24 關・開場　三個人的份　`c5-24a`

- **場景**：`c5` 深淵殿｜第 51 天・黃昏
- **站位**：左＝{HERO}｜右＝洛倫
- **演出**：野營，泡了第一包茶葉。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 洛倫 `h12` | 右 | `idle/normal` | `輕柔` | 拆一包吧。茶葉。 | Let's open one. A pack of tea. |  |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 可以嗎？你留了三年耶！ | Are you sure? You've saved it for three years! |  |
| 03 | 洛倫 `h12` | 右 | `idle/shy` | `輕柔` | 本來就是……要大家一起喝的。 | It was always... meant to be shared. |  |
| 04 | 旁白 | — | — | `平` | 茶泡好了。青綠色的毒菇，在杯子邊排隊。 | The tea was ready. Teal mushrooms lined up by the cups. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 沒有你們的份！ | None for you! |  |

### 第 25 關（Boss）

#### 第 25 關・開場　三十年的那盤棋　`c5-25a`

- **場景**：`c5` 深淵殿｜第 52 天・清晨
- **站位**：左＝洛倫、{HERO}｜右＝亞歷山大
- **演出**：Boss：亞歷山大，切磋。替福德下完那盤棋。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞歷山大 `h8` | 右 | `idle/serious` | `低沉` | 那盤棋，三十年都沒有下完。 | That game has gone unfinished for thirty years. |  |
| 02 | 洛倫 `h12` | 左 | `idle/normal` | `輕柔` | 師父說，是陛下偷動了棋子。 | Master says you moved a piece, Your Majesty. |  |
| 03 | 亞歷山大 `h8` | 右 | `attack/angry` | `急促` | 是他先動的！朕是……還手！ | He moved one first! I was just... responding! |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 那我替師父下！ | Then I'll play for Master! |  |
| 05 | 亞歷山大 `h8` | 右 | `idle/smug` | `清脆` | 好。贏了朕，就告訴你們一條近路。 | Very well. Beat me, and I'll show you a shortcut. |  |

#### 第 25 關・戰後　朕偷動的那顆　`c5-25b`

- **場景**：`c5` 深淵殿｜第 52 天・清晨
- **站位**：左＝{HERO}、瑪莉亞｜右＝亞歷山大
- **演出**：國王承認自己偷動棋子。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞歷山大 `h8` | 右 | `idle/sad` | `輕柔` | ……其實，朕偷動的，是一顆小兵。 | ...To tell the truth, I did move one. A pawn. | `clear` |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 小兵？又不重要？ | A pawn? That's not important? |  |
| 03 | 亞歷山大 `h8` | 右 | `idle/shy` | `輕柔` | 朕把它往後移了一格。這樣，棋就下不完了。 | I moved it back one square. That way, the game would never end. |  |
| 04 | 瑪莉亞 `h9` | 左 | `win/happy` | `清脆` | 所以三十年來，都有理由再見面。 | So for thirty years, you had a reason to meet again. |  |
| 05 | 亞歷山大 `h8` | 右 | `idle/serious` | `低沉` | 這句，別告訴福德。……不，朕自己說。 | Don't tell Ford. ...No. I'll tell him myself. | `white` |

### 第 26 關

#### 第 26 關・開場　往下的近路　`c5-26a`

- **場景**：`c5` 深淵殿｜第 52 天・上午
- **站位**：左＝波波、芙蕾｜右＝亞歷山大、{HERO}
- **演出**：近路是廚房的送餐電梯。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞歷山大 `h8` | 右 | `idle/serious` | `低沉` | 近路，就是廚房的送餐電梯。 | The shortcut is the kitchen's food elevator. |  |
| 02 | 波波 `h7` | 左 | `idle/normal` | `輕柔` | 載重上限：一人，或三隻雞。 | Weight limit: one person, or three chickens. |  |
| 03 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 我們有十二個人！擠一下！ | There are twelve of us! Squeeze in! |  |
| 04 | 芙蕾 `h6` | 左 | `attack/angry` | `急促` | 誰踩到我的裙子！ | Who's stepping on my dress?! |  |
| 05 | 旁白 | — | — | `平` | 電梯門一開，青綠色的獨眼怪貼在門口往裡看。 | The door opened, and a teal eye was pressed up against it, peeking in. | `shake` |

### 第 27 關

#### 第 27 關・開場　底下的守衛　`c5-27a`

- **場景**：`c5` 深淵殿｜第 52 天・下午
- **站位**：左＝洛倫｜右＝依娜、{HERO}
- **演出**：骷髏守衛不是敵人，它們怕火熄了。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/confused` | `輕柔` | 這些骷髏，抱著木柴在哭？ | These skeletons are crying and holding firewood? |  |
| 02 | 洛倫 `h12` | 左 | `idle/serious` | `低沉` | 師父一個人，一直在燒火。燒給霧取暖。 | Master was here alone, feeding a fire. To keep the fog warm. |  |
| 03 | {HERO} `h0` | 右 | `idle/surprised` | `急促` | 給霧取暖？ | To keep the fog warm? |  |
| 04 | 旁白 | — | — | `平` | 青綠色的骷髏兵擦乾眼淚，擋住了路。 | The teal skeletons wiped their eyes and blocked the way. | `shake` |

### 第 28 關

#### 第 28 關・開場　最大的爐子　`c5-28a`

- **場景**：`c5` 深淵殿｜第 52 天・黃昏
- **站位**：左＝{HERO}｜右＝亞瑟、洛倫
- **演出**：巨大的爐子已經熄滅，石巨人坐在爐門前。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞瑟 `h1` | 右 | `idle/surprised` | `急促` | 好大的爐子。火，已經熄了。 | What a huge furnace. The fire's out. |  |
| 02 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 旁邊有三個杯子。都擦得好亮。 | There are three cups beside it. All polished. |  |
| 03 | 洛倫 `h12` | 右 | `idle/sad` | `輕柔` | 三個。……一直都是三個。 | Three. ...It was always three. |  |
| 04 | 旁白 | — | — | `平` | 青綠色的石巨人坐在爐門口，不讓冷風吹進去。 | A teal stone giant sat by the furnace door, keeping out the draft. | `shake` |

### 第 29 關

#### 第 29 關・開場　把火帶過來　`c5-29a`

- **場景**：`c5` 深淵殿｜第 52 夜
- **站位**：左＝{HERO}、亞歷山大｜右＝芙蕾
- **演出**：同伴們各自拿出能點火的東西。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 火熄了，就再點一次！ | If the fire's out, we light it again! |  |
| 02 | 芙蕾 `h6` | 右 | `idle/serious` | `低沉` | 我不能點火。但是，我可以擋風。 | I can't light fires. But I can block the wind. |  |
| 03 | 亞歷山大 `h8` | 左 | `idle/serious` | `低沉` | 朕的購物清單，拿去燒吧。朕背起來了。 | Burn my shopping list. I know it by heart. |  |
| 04 | 旁白 | — | — | `平` | 青綠色的食人花把木柴叼走，以為是點心。 | A teal flower snatched the firewood, thinking it was a snack. | `shake` |

### 第 30 關（Boss）

#### 第 30 關・開場　火熄了　`c5-30a`

- **場景**：`c5` 深淵殿｜第 53 天・清晨
- **站位**：左＝{HERO}、墮落・福德、洛倫｜右＝墮落・福德、洛倫、{HERO}
- **演出**：Boss：黑化的福德本人。灰燼慢慢飄下，像下雪。兩個徒弟第一次並肩。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・福德 `h11!` | 右 | `idle/hollow` | `低沉` | 火熄了……徒弟，也散了。 | The fire's out... My apprentices are gone, too. | `fog` |
| 02 | {HERO} `h0` | 左 | `lose/cry` | `顫抖` | 師父！ | Master! |  |
| 03 | 洛倫 `h12` | 右 | `idle/serious` | `低沉` | 師父。……我回來了。 | Master. ...I'm back. |  |
| 04 | 墮落・福德 `h11!` | 左 | `idle/hollow` | `低沉` | 你們是……哪家的孩子？ | Whose... children are you? |  |
| 05 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 你家的！ | Yours! |  |
| 06 | 洛倫 `h12` | 左 | `attack/brave` | `急促` | 你家的。 | Yours. |  |
| 07 | 墮落・福德 `h11!` | 右 | `idle/corrupted` | `低沉` | 老夫的爐子……已經沒有人要喝茶了！ | My furnace... No one wants my tea anymore! | `red` |

#### 第 30 關・戰後　第三個杯子　`c5-30b`

- **場景**：`c5` 深淵殿｜第 53 天・清晨
- **站位**：左＝{HERO}、洛倫｜右＝福德
- **演出**：喚醒詞 ember。三杯茶終於都有人喝。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `attack/brave` | `急促` | Ember！餘燼！最下面，還是紅的！ | Ember! At the very bottom, it's still red! | `white` |
| 02 | 旁白 | — | — | `平` | 灰燼底下，一點紅光亮了起來。 | Beneath the ashes, a spot of red began to glow. |  |
| 03 | 福德 `h11` | 右 | `idle/surprised` | `急促` | ……哼。顧成這樣？鍋子都燒黑了！ | ...Hmph. Is this how you look after it? The pot's burnt black! | `clear` |
| 04 | 洛倫 `h12` | 左 | `idle/shy` | `輕柔` | 師父。茶……很好喝。三十六包，都是。 | Master. The tea... was good. All thirty-six packs. |  |
| 05 | 福德 `h11` | 右 | `lose/cry` | `顫抖` | 騙人。你一包都沒拆。老夫看得到。 | Liar. You never opened one. I could see. |  |
| 06 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 前天拆了！三個人的份！ | We opened one the other day! Enough for three! |  |
| 07 | 旁白 | — | — | `平` | 三個杯子，三杯熱茶。這次，三個人都在。 | Three cups, three hot teas. This time, all three were there. |  |

### 第 31 關

#### 第 31 關・開場　霧也會冷　`c5-31a`

- **場景**：`c5` 深淵殿｜第 53 天・上午
- **站位**：左＝依娜、瑪莉亞｜右＝福德
- **演出**：福德說出霧的真相一半。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 福德 `h11` | 右 | `idle/serious` | `低沉` | 老夫坐在這裡聽了很久。霧，會說夢話。 | I sat here and listened for a long time. The fog talks in its sleep. |  |
| 02 | 依娜 `h3` | 左 | `idle/surprised` | `急促` | 說什麼？ | What does it say? |  |
| 03 | 福德 `h11` | 右 | `idle/sad` | `輕柔` | 「謝謝。」「對不起。」「我會想你。」 | "Thank you." "I'm sorry." "I'll miss you." |  |
| 04 | 瑪莉亞 `h9` | 左 | `idle/sad` | `輕柔` | 是大家，沒有說出口的話…… | The things people never said... |  |
| 05 | 旁白 | — | — | `平` | 青綠色的蜘蛛把那些話，一句一句織成網。 | A teal spider was weaving those words into its web, one by one. | `shake` |

### 第 32 關

#### 第 32 關・開場　字都住在哪裡　`c5-32a`

- **場景**：`c5` 深淵殿｜第 53 天・下午
- **站位**：左＝克洛、{HERO}｜右＝依娜、亞瑟
- **演出**：最深處的門在前方，門上沒有字。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/serious` | `低沉` | 萬詞殿的最深處。門上，一個字都沒有。 | The deepest part of the Hall of Words. There's nothing written on the door. |  |
| 02 | 克洛 `h10` | 左 | `hurt/scared` | `顫抖` | ……就是這裡。九十九次，都是這裡。 | ...This is it. All ninety-nine times, it was here. |  |
| 03 | 亞瑟 `h1` | 右 | `idle/serious` | `低沉` | 第一百頁。不准一個人走。 | Page one hundred. Nobody goes alone. |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 記得啦！我有背！ | I remember! I memorized it! |  |
| 05 | 旁白 | — | — | `平` | 青綠色的鐵螯蟹從門縫鑽出來，剪斷了火把。 | A teal crab squeezed out from under the door and snipped the torch. | `shake` |

### 第 33 關

#### 第 33 關・開場　師父的最後一課　`c5-33a`

- **場景**：`c5` 深淵殿｜第 53 天・黃昏
- **站位**：左＝洛倫、{HERO}｜右＝福德
- **演出**：福德考主角跟洛倫一起擋。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 福德 `h11` | 右 | `idle/smug` | `清脆` | 兩個都過來。最後一課。 | Both of you, come here. One last lesson. |  |
| 02 | 洛倫 `h12` | 左 | `idle/tired` | `低沉` | 現在？ | Now? |  |
| 03 | 福德 `h11` | 右 | `idle/serious` | `低沉` | 一個太衝，一個太悶。合起來，剛剛好。 | One's too wild, one's too quiet. Put you together, and it's just right. |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 我們是，剛剛好！ | We're just right! |  |
| 05 | 旁白 | — | — | `平` | 青綠色的殼蝸牛慢慢滾來，像一塊大石頭。 | A teal snail came rolling slowly toward them like a boulder. | `shake` |

### 第 34 關

#### 第 34 關・開場　自己的那一頁　`c5-34a`

- **場景**：`c5` 深淵殿｜第 53 夜
- **站位**：左＝{HERO}｜右＝依娜、安娜
- **演出**：借來的書原來是一本空白的書，封面是主角的名字。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 館長借我的書，後面都是空白的。 | The book I borrowed is blank after page one. |  |
| 02 | 依娜 `h3` | 右 | `idle/normal` | `輕柔` | 書名是……《{HERO}》。 | The title is... "{HERO}." |  |
| 03 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 有我的書？ | There's a book about me? |  |
| 04 | 安娜 `h2` | 右 | `idle/smug` | `清脆` | 第一頁寫著：「很吵。」 | Page one says, "Very loud." |  |
| 05 | 旁白 | — | — | `平` | 青綠色的咬人書撲過來，想搶走那本書。 | A teal book lunged at them to steal it. | `shake` |

### 第 35 關（Boss）

#### 第 35 關・開場　同門對決　`c5-35a`

- **場景**：`c5` 深淵殿｜第 54 天・清晨
- **站位**：左＝福德、洛倫｜右＝洛倫、{HERO}
- **演出**：Boss：洛倫，切磋。福德泡茶當裁判。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 洛倫 `h12` | 右 | `idle/smug` | `清脆` | 最後一戰之前，比一場。拿出全力。 | One match before the final battle. Give it everything. |  |
| 02 | 福德 `h11` | 左 | `win/happy` | `清脆` | 老夫當裁判！輸的洗杯子！ | I'll be the judge! Loser washes the cups! |  |
| 03 | {HERO} `h0` | 右 | `attack/brave` | `急促` | 我這三年，也沒有偷懶喔！ | I haven't been slacking these three years, either! |  |
| 04 | 洛倫 `h12` | 左 | `idle/normal` | `輕柔` | 我知道。……你的單字簿，翻到封面都掉了。 | I know. ...You've used your word book until the cover fell off. |  |
| 05 | {HERO} `h0` | 右 | `idle/surprised` | `急促` | 你怎麼知道！ | How do you know that?! |  |
| 06 | 洛倫 `h12` | 左 | `idle/shy` | `輕柔` | ……聽說的。 | ...I heard. |  |

#### 第 35 關・戰後　洗杯子　`c5-35b`

- **場景**：`c5` 深淵殿｜第 54 天・清晨
- **站位**：左＝{HERO}｜右＝洛倫、福德
- **演出**：兩人一起洗杯子。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 洛倫 `h12` | 右 | `win/happy` | `清脆` | ……輸了。心服口服。 | ...I lost. Fair and square. | `clear` |
| 02 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 洛倫笑了！這次沒有風！ | Loren smiled! And there's no wind this time! |  |
| 03 | 洛倫 `h12` | 右 | `idle/shy` | `輕柔` | 杯子，我洗。 | I'll wash the cups. |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 我幫你！兩個人洗比較快！ | I'll help! It's faster with two! |  |
| 05 | 福德 `h11` | 右 | `lose/cry` | `顫抖` | 咳、咳。……今天的煙，特別多。 | Cough, cough. ...Awfully smoky today. |  |
| 06 | 旁白 | — | — | `平` | 洗好的三個杯子，並排放在爐火旁邊。 | Three clean cups sat side by side near the fire. | `white` |

### 第 36 關

#### 第 36 關・開場　門後的風　`c5-36a`

- **場景**：`c5` 深淵殿｜第 54 天・上午
- **站位**：左＝芙蕾｜右＝波波、亞瑟
- **演出**：門開了一條縫，霧一口氣衝出來。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 沒有字的門，自己開了一條縫。 | The door with no words opened a crack on its own. | `fog` |
| 02 | 波波 `h7` | 右 | `idle/serious` | `低沉` | 警告。霧濃度，超出測量範圍。 | Warning. Fog density is off the scale. |  |
| 03 | 芙蕾 `h6` | 左 | `hurt/scared` | `顫抖` | 連我的冰，都擋不住……！ | Even my ice can't hold it...! |  |
| 04 | 旁白 | — | — | `平` | 青綠色的破傘全部打開，被風吹得滿天飛。 | Teal umbrellas all burst open and flew everywhere in the wind. | `shake` |
| 05 | 亞瑟 `h1` | 右 | `attack/brave` | `急促` | 全部站到我後面！ | Everyone, get behind me! |  |

### 第 37 關

#### 第 37 關・開場　一個接一個忘記　`c5-37a`

- **場景**：`c5` 深淵殿｜第 54 天・下午
- **站位**：左＝喵丸、{HERO}｜右＝瑪莉亞、安娜
- **演出**：大家開始忘詞。先好笑再可怕。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 瑪莉亞 `h9` | 右 | `idle/confused` | `輕柔` | 剛剛要唱……唱什麼？ | I was going to sing... What was it? |  |
| 02 | 喵丸 `h4` | 左 | `hurt/scared` | `顫抖` | 我的名字，後面是丸，前面是……？ | My name ends in "maru," and starts with...? |  |
| 03 | 安娜 `h2` | 右 | `hurt/scared` | `顫抖` | {HERO}，大家開始忘詞了！ | {HERO}, everyone's losing their words! |  |
| 04 | {HERO} `h0` | 左 | `hurt/scared` | `顫抖` | 不行……再這樣下去，大家都會…… | No... If this goes on, everyone will... |  |
| 05 | 旁白 | — | — | `平` | 青綠色的燈籠怪飄過來，吞掉一個又一個字。 | A teal lantern drifted by, swallowing one word after another. | `shake` |

### 第 38 關

#### 第 38 關・開場　快要倒下的人　`c5-38a`

- **場景**：`c5` 深淵殿｜第 54 天・黃昏
- **站位**：左＝{HERO}｜右＝亞瑟
- **演出**：亞瑟的盾裂了，主角看著盾上最舊的字。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 亞瑟的盾，裂開了一條縫。 | A crack ran down Arthur's shield. | `shake` |
| 02 | 亞瑟 `h1` | 右 | `idle/tired` | `低沉` | 沒事……我還可以…… | I'm fine... I can still... |  |
| 03 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 亞瑟，你連手都在抖。 | Arthur, even your hands are shaking. |  |
| 04 | 旁白 | — | — | `平` | 青綠色的不倒翁一個個倒下。這次，沒有站起來。 | The teal darumas fell one by one. This time, they didn't get back up. |  |
| 05 | {HERO} `h0` | 左 | `idle/serious` | `低沉` | …………對不起。第一條，我要犯規了。 | ......I'm sorry. I'm going to break rule one. |  |

### 第 39 關

#### 第 39 關・開場　往前一步　`c5-39a`

- **場景**：`c5` 深淵殿｜第 54 夜
- **站位**：左＝{HERO}、克洛｜右＝亞瑟、{HERO}
- **演出**：主角把所有霧吸到自己身上。慢動作，回到序幕的構圖：這次換主角站在盾前面。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 亞瑟。這次，換我站前面。 | Arthur. This time, I'll stand in front. |  |
| 02 | 亞瑟 `h1` | 右 | `hurt/scared` | `顫抖` | 不要！{HERO}！ | No! {HERO}! |  |
| 03 | 旁白 | — | — | `平` | {HERO}張開雙手。整片霧，一口氣湧了過去。 | {HERO} spread both arms. All of the fog rushed in at once. | `fog` |
| 04 | 克洛 `h10` | 左 | `lose/cry` | `顫抖` | 不要……第一百次，還是…… | No... Even the hundredth time... |  |
| 05 | {HERO} `h0` | 右 | `idle/hollow` | `低沉` | 先衝……再……再……後面，是什麼？ | Charge first... then... then... What comes next? | `red` |
| 06 | 旁白 | — | — | `平` | 青綠色的狐火，一盞一盞熄滅了。 | The teal foxfire went out, one flame at a time. | `dim` |

### 第 40 關（Boss）

#### 第 40 關・開場　為什麼往前衝　`c5-40a`

- **場景**：`c5` 深淵殿｜第 55 天・凌晨
- **站位**：左＝墮落・{HERO}、安娜、亞瑟｜右＝亞瑟、墮落・{HERO}、安娜
- **演出**：Boss：黑化的主角。這一關由亞瑟站前面，玩家替夥伴把主角叫回來。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 墮落・{HERO} `h0!` | 左 | `idle/hollow` | `低沉` | …………你們，是誰？ | ......Who are you? | `fog` |
| 02 | 亞瑟 `h1` | 右 | `lose/cry` | `顫抖` | 我是亞瑟。你的保母。 | I'm Arthur. Your babysitter. |  |
| 03 | 安娜 `h2` | 左 | `idle/serious` | `低沉` | 我是安娜。從小到大，都在找你的那個人。 | I'm Anna. The one who's been finding you since we were kids. |  |
| 04 | 墮落・{HERO} `h0!` | 右 | `idle/corrupted` | `低沉` | 我……為什麼要，往前衝？ | Why... was I always charging ahead? | `red` |
| 05 | 亞瑟 `h1` | 左 | `attack/brave` | `急促` | 因為你後面，一直有我們！ | Because you always had us behind you! |  |
| 06 | 安娜 `h2` | 右 | `attack/brave` | `急促` | 全部的人，喊{HERO}的名字！喊到聽見為止！ | Everybody, shout {HERO}'s name! Until we get an answer! |  |

#### 第 40 關・戰後　一直喊你的名字　`c5-40b`

- **場景**：`c5` 深淵殿｜第 55 天・凌晨
- **站位**：左＝亞瑟、安娜、{HERO}｜右＝波波、{HERO}、克洛
- **演出**：喚醒詞 courage。十二個人一起喊玩家的名字。全作情感最高點。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 波波 `h7` | 右 | `attack/brave` | `急促` | 播放「無用雜訊」。音量：最大。 | Playing "Useless Noise." Volume: maximum. |  |
| 02 | 旁白 | — | — | `平` | 「先衝再說！」「再一次！」「我超會忘的！」 | "Charge first, talk later!" "Again!" "I'm great at forgetting!" |  |
| 03 | 亞瑟 `h1` | 左 | `attack/brave` | `急促` | Courage！勇氣！這個字，你教我的！ | Courage! You taught me that word! | `white` |
| 04 | 旁白 | — | — | `平` | 所有人一起喊：「{HERO}——！」 | Everyone shouted together. "{HERO}--!" |  |
| 05 | {HERO} `h0` | 右 | `lose/cry` | `顫抖` | ……好吵喔。這個音量，只會是你們。 | ...You're so loud. It could only be you guys. | `clear` |
| 06 | 安娜 `h2` | 左 | `lose/cry` | `顫抖` | ……笨蛋。找到了。 | ...Dummy. Found you. |  |
| 07 | 克洛 `h10` | 右 | `lose/cry` | `顫抖` | 回來了。第一百次……回來了…… | You came back. The hundredth time... you came back... |  |
| 08 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 我沒有迷路喔！是霧迷路了！ | I wasn't lost! The fog was! |  |

### 第 41 關

#### 第 41 關・開場　在霧裡聽到的　`c5-41a`

- **場景**：`c5` 深淵殿｜第 55 天・清晨
- **站位**：左＝{HERO}｜右＝依娜
- **演出**：主角說在霧裡聽到的聲音。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | {HERO} `h0` | 左 | `idle/serious` | `低沉` | 我在霧裡面，聽到有人在哭。 | Inside the fog, I heard someone crying. |  |
| 02 | 依娜 `h3` | 右 | `idle/surprised` | `急促` | 是霧自己？ | The fog itself? |  |
| 03 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 嗯。它一直問：「有人要聽嗎？」 | Yeah. It kept asking, "Is anyone listening?" |  |
| 04 | 旁白 | — | — | `平` | 青綠色的長蛇繞在門口。眼睛，也是濕的。 | A teal snake lay coiled at the door. Its eyes were wet, too. | `shake` |

### 第 42 關

#### 第 42 關・開場　裝滿話的箱子　`c5-42a`

- **場景**：`c5` 深淵殿｜第 55 天・上午
- **站位**：左＝喵丸、安娜｜右＝愛子、亞瑟
- **演出**：寶箱裡全是沒寄出的話。每個人找到自己的一張。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 愛子 `h5` | 右 | `idle/surprised` | `急促` | 箱子裡都是紙條！有我的字！ | This chest is full of notes! One's in my handwriting! |  |
| 02 | 喵丸 `h4` | 左 | `idle/shy` | `輕柔` | ……也有我的，喵。不准看。 | ...Mine, too, meow. Don't look. |  |
| 03 | 亞瑟 `h1` | 右 | `hurt/scared` | `顫抖` | 我、我的那張呢？誰拿走了？ | W-where's mine? Who took it? |  |
| 04 | 安娜 `h2` | 左 | `idle/smug` | `無聲` | ………… | ...... |  |
| 05 | 旁白 | — | — | `平` | 青綠色的寶箱慢慢打開，像在請人把話帶走。 | The teal chest slowly opened, as if asking them to take the words home. | `shake` |

### 第 43 關

#### 第 43 關・開場　最開始的史萊姆　`c5-43a`

- **場景**：`c5` 深淵殿｜第 55 天・下午
- **站位**：左＝{HERO}｜右＝安娜、亞瑟
- **演出**：綠色史萊姆，跟第 1 關一模一樣。主角成長的對照。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/surprised` | `急促` | 這隻史萊姆……跟第一天的一樣。 | This slime... looks just like the one from day one. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 是你！吃「麵包」的那個！ | It's you! The one who ate "Bread"! |  |
| 03 | 亞瑟 `h1` | 右 | `win/happy` | `清脆` | 那時候，你連一個字都念不出來。 | Back then, you couldn't even get one word out. |  |
| 04 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 現在，可以念一整本了！ | Now I can read a whole book! |  |

### 第 44 關

#### 第 44 關・開場　四個聲音　`c5-44a`

- **場景**：`c5` 深淵殿｜第 55 天・黃昏
- **站位**：左＝{HERO}｜右＝依娜
- **演出**：黑暗裡傳來熟悉的四個聲音。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 黑暗裡，傳來四個很熟的聲音。 | In the dark came four familiar voices. | `fog` |
| 02 | {HERO} `h0` | 左 | `idle/confused` | `輕柔` | 「算了」、「隨便」、「明天再說」、「我不行」…… | "Never mind," "whatever," "maybe tomorrow," "I can't"... |  |
| 03 | 依娜 `h3` | 右 | `idle/serious` | `低沉` | 是我們說過的話。它們，都是從這裡出來的。 | Those are things we said. This is where they came from. |  |
| 04 | 旁白 | — | — | `平` | 蝙蝠叼著灰色的泡泡，往最深處飛去。 | Bats carried gray bubbles toward the deepest part. | `shake` |

### 第 45 關（Boss）

#### 第 45 關・開場　魔王大集合　`c5-45a`

- **場景**：`c5` 深淵殿｜第 55 夜
- **站位**：左＝{HERO}、愛子｜右＝魔王大集合、芙蕾、依娜
- **演出**：Boss：四個放棄魔王的殘影合體。每人一句，節奏要快，喜劇。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 魔王大集合 `n13` | 右 | `idle/smug` | `清脆` | 算了。隨便。明天再說。你不行的。 | Never mind. Whatever. Maybe tomorrow. You can't. | `fog` |
| 02 | {HERO} `h0` | 左 | `attack/angry` | `急促` | 四個一起來，很擠耶！ | Four at once? It's crowded in here! |  |
| 03 | 芙蕾 `h6` | 右 | `attack/brave` | `急促` | 「隨便」交給我。我要草莓口味的，不准隨便。 | I'll take "Whatever." I want strawberry. Not "whatever." |  |
| 04 | 愛子 `h5` | 左 | `attack/brave` | `急促` | 「明天」交給我！作業，今天寫完了！ | I'll take "Tomorrow"! I finished my homework today! |  |
| 05 | 依娜 `h3` | 右 | `attack/brave` | `急促` | 「我不行」交給我。我是還不行！ | I'll take "I Can't." I can't *yet*! |  |
| 06 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 那「算了」是我的！再一次！ | Then "Never Mind" is mine! Again! |  |

#### 第 45 關・戰後　四個老朋友　`c5-45b`

- **場景**：`c5` 深淵殿｜第 55 夜
- **站位**：左＝{HERO}｜右＝魔王大集合
- **演出**：殘影散開，露出後面小小的霧。四位魔王本人在遠方過得很好。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 旁白 | — | — | `平` | 四個影子互相看了看，不好意思地縮小了。 | The four shadows looked at each other and shrank in embarrassment. | `clear` |
| 02 | 魔王大集合 `n13` | 右 | `idle/shy` | `輕柔` | 本人現在，在賣麵包啦。 | The real one sells bread now, you know. |  |
| 03 | 魔王大集合 `n13` | 右 | `win/happy` | `清脆` | 我在點心鋪上班。今天也有開喔。 | I work at the sweet shop. Open today, too. |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 大家都過得很好嘛！ | Sounds like you're all doing great! |  |
| 05 | 魔王大集合 `n13` | 右 | `idle/serious` | `低沉` | 裡面那個……沒有人教過它別的話。 | The one inside... nobody ever taught it any other words. |  |
| 06 | 魔王大集合 `n13` | 右 | `idle/sad` | `輕柔` | 拜託你們了。 | Please take care of it. | `white` |

### 第 46 關

#### 第 46 關・開場　小小的哭聲　`c5-46a`

- **場景**：`c5` 深淵殿｜第 56 天・清晨
- **站位**：左＝{HERO}｜右＝瑪莉亞、克洛
- **演出**：最後一段路，敵人都不兇了。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 瑪莉亞 `h9` | 右 | `idle/sad` | `輕柔` | 前面有哭聲。很小，很小的。 | I hear crying ahead. Very, very soft. |  |
| 02 | {HERO} `h0` | 左 | `idle/sad` | `輕柔` | 它一個人，在這裡哭了多久？ | How long has it been crying here alone? |  |
| 03 | 克洛 `h10` | 右 | `idle/sad` | `輕柔` | 從第一句「算了」開始。 | Since the very first "never mind." |  |
| 04 | 旁白 | — | — | `平` | 小幽靈提著燈，想帶路，又不太敢。 | Little ghosts held up lamps. They wanted to lead the way but were too shy. | `shake` |

### 第 47 關

#### 第 47 關・開場　準備要說的話　`c5-47a`

- **場景**：`c5` 深淵殿｜第 56 天・上午
- **站位**：左＝洛倫｜右＝亞歷山大、{HERO}
- **演出**：大家各自在練習，蘑菇當聽眾。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞歷山大 `h8` | 右 | `hurt/scared` | `顫抖` | 老、老婆……咳。朕再練一次。 | H-honey... Ahem. Let me practice once more. |  |
| 02 | 洛倫 `h12` | 左 | `idle/tired` | `低沉` | …………（在背後默念） | ......(whispering behind everyone's back) |  |
| 03 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 大家都在練習！好像要上台！ | Everyone's practicing! It's like a school play! |  |
| 04 | 旁白 | — | — | `平` | 毒菇們排排坐好當觀眾，還噴出了掌聲的粉。 | The mushrooms sat in rows as the audience and puffed out powder for applause. | `shake` |

### 第 48 關

#### 第 48 關・開場　天上的光　`c5-48a`

- **場景**：`c5` 深淵殿｜第 56 天・下午
- **站位**：左＝亞瑟｜右＝依娜、{HERO}
- **演出**：日文版第五章的燈透下來。雙服同步。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 依娜 `h3` | 右 | `idle/surprised` | `急促` | 頭頂上有光！這裡明明是地底！ | There's light above us! But we're deep underground! |  |
| 02 | 亞瑟 `h1` | 左 | `idle/confused` | `輕柔` | 一盞、兩盞……好像有人在天上點燈。 | One, two... It's as if someone's lighting lamps in the sky. |  |
| 03 | {HERO} `h0` | 右 | `win/happy` | `清脆` | 是守燈姊姊！一定是！ | It's the lamplighter! It has to be! |  |
| 04 | 旁白 | — | — | `平` | 獨眼怪抬頭看著光，看到忘了眨眼。 | The eye looked up at the light and forgot to blink. | `shake` |

### 第 49 關

#### 第 49 關・開場　最後一扇門前　`c5-49a`

- **場景**：`c5` 深淵殿｜第 56 天・黃昏
- **站位**：左＝{HERO}｜右＝安娜、亞瑟
- **演出**：所有人排成一排。回到第 1 關的節奏。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 安娜 `h2` | 右 | `idle/normal` | `輕柔` | 鞋帶。 | Shoelaces. |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 綁好了！ | Tied! |  |
| 03 | 亞瑟 `h1` | 右 | `idle/surprised` | `急促` | 自己綁的？……我有點想哭。 | All by yourself? ...I might cry. |  |
| 04 | 旁白 | — | — | `平` | 最後的骷髏兵立正站好，替他們推開了門。 | The last skeleton stood at attention, then pushed the door open for them. | `shake` |
| 05 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 大家，一起進去！ | Everybody, together! |  |

### 第 50 關（Boss）

#### 第 50 關・開場　詞窮之霧　`c5-50a`

- **場景**：`c5` 深淵殿｜第 56 夜
- **站位**：左＝{HERO}｜右＝詞窮之霧
- **演出**：最終完結 Boss：詞窮之霧。不是咆哮，是很多人的聲音疊在一起，很小聲。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 詞窮之霧 `fog` | 右 | `idle/hollow` | `低沉` | 說不出口的話……都歸我。 | The words you can't say... are mine. | `fog` |
| 02 | {HERO} `h0` | 左 | `idle/normal` | `輕柔` | 你好。我是{HERO}。 | Hello. I'm {HERO}. |  |
| 03 | 詞窮之霧 `fog` | 右 | `idle/confused` | `輕柔` | ……你不怕我？ | ...You're not afraid of me? |  |
| 04 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 怕啊！但是，你哭得比較大聲。 | I am! But you're crying louder than I am. |  |
| 05 | 詞窮之霧 `fog` | 右 | `idle/sad` | `輕柔` | 算了……沒有人會想聽的…… | Never mind... No one wants to hear them... |  |
| 06 | {HERO} `h0` | 左 | `attack/brave` | `急促` | 我們想！大家，把話還給它！一句一句說！ | We do! Everybody, say your words! One at a time! | `white` |

#### 第 50 關・戰後　說不出口的話　`c5-50b`

- **場景**：`c5` 深淵殿｜第 56 夜
- **站位**：左＝洛倫、芙蕾、安娜、詞窮之霧｜右＝亞歷山大、福德、亞瑟、{HERO}
- **演出**：每說一句，畫面就亮一點，地底和天空的燈同時點亮。最後一句留給霧。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 亞歷山大 `h8` | 右 | `attack/brave` | `急促` | 老婆！對不起！我很想你！ | Honey! I'm sorry! I miss you! | `white` |
| 02 | 洛倫 `h12` | 左 | `idle/shy` | `輕柔` | 師父……我一直，很想回家。 | Master... I always wanted to come home. |  |
| 03 | 福德 `h11` | 右 | `lose/cry` | `顫抖` | 老夫也是！每天都在等你們喝茶！ | So did I! I waited every day to have tea with you two! |  |
| 04 | 芙蕾 `h6` | 左 | `idle/shy` | `輕柔` | ……城堡很大。我一個人，很寂寞。 | ...My castle is big. I'm lonely there by myself. |  |
| 05 | 亞瑟 `h1` | 右 | `attack/brave` | `急促` | 安娜！圍巾！是因為我喜歡你！ | Anna! The scarf! It's because I like you! | `petal` |
| 06 | 安娜 `h2` | 左 | `idle/shy` | `輕柔` | ……笨蛋。我等了一年。 | ...Dummy. I waited a whole year. |  |
| 07 | {HERO} `h0` | 右 | `lose/cry` | `顫抖` | 謝謝你們。每次，都回頭找我。 | Thank you, everyone. For always coming back to find me. | `white` |
| 08 | 詞窮之霧 `fog` | 左 | `lose/cry` | `顫抖` | ……我……也有一句。……謝謝你，聽我說。 | ...I... have one, too. ...Thank you for listening. | `clear` |

#### 第 50 關・章末動畫　還沒說　`c5-50c`

- **場景**：`c5` 深淵殿｜第 57 天・日出
- **站位**：左＝{HERO}、克洛｜右＝詞窮之霧、安娜、亞瑟
- **演出**：最終完結動畫。萬詞殿的燈全亮，牆上多一行字。最後一顆鏡頭回到麵包店門口。

| # | 角色 | 站位 | 動作／表情 | 滴滴聲 | 中文 | 英文 | 特效 |
|---|---|---|---|---|---|---|---|
| 01 | 詞窮之霧 `fog` | 右 | `idle/sad` | `輕柔` | 我沒有名字。大家都叫我，詞窮。 | I don't have a name. Everyone calls me "Wordless." |  |
| 02 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 你才不是詞窮！你只是「還沒說」！ | You're not wordless! You're just "Not Said Yet"! |  |
| 03 | 詞窮之霧 `fog` | 右 | `idle/surprised` | `急促` | 還沒說……原來，我也有名字。 | Not Said Yet... So I do have a name. | `white` |
| 04 | 旁白 | — | — | `平` | 萬詞殿的燈，全亮了。頭頂的天空，也全亮了。 | Every lamp in the Hall of Words lit up. So did the whole sky above. | `lights` |
| 05 | 旁白 | — | — | `平` | 牆上多了一行字：「忘記也沒關係，再記一次就好。」 | A new line appeared on the wall. "It's okay to forget. Just learn it one more time." |  |
| 06 | 克洛 `h10` | 左 | `win/happy` | `清脆` | 早安。這個明天……我第一次來。 | Good morning. This is my first time... in this tomorrow. |  |
| 07 | 安娜 `h2` | 右 | `idle/smug` | `清脆` | 走吧，回家。……前面換你帶路。 | Let's go home. ...You lead the way. |  |
| 08 | {HERO} `h0` | 左 | `idle/surprised` | `急促` | 我？真的可以嗎？ | Me? Are you sure? |  |
| 09 | 亞瑟 `h1` | 右 | `win/happy` | `清脆` | 迷路也沒關係。我們都在後面。 | It's fine if we get lost. We're right behind you. |  |
| 10 | {HERO} `h0` | 左 | `win/happy` | `清脆` | 好！先衝再說——！ | Okay! Charge first, talk later! | `petal` |
| 11 | 旁白 | — | — | `平` | 老闆，來十個麵包。……不對，十三個！ | "Ten breads, please! ...No, make that thirteen!" |  |
| 12 | 旁白 | — | — | `平` | 全劇　完。……霧小聲說：「再一次？」 | The End. ...The fog whispered, "Again?" | `dim` |
