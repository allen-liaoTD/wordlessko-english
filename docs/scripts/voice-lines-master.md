# ElevenLabs 配音總表：13 位角色 × 5 句

> 共 65 組，英日各一份＝130 個音檔。劇情長對話的配音在兩份劇本的「配音」欄：[英文版](en-chapter1-script.md)、[日文版](jp-chapter1-script.md)。

## 1. 使用方法

1. 模型選 **Eleven v3**。`[excited]` 這種情緒標籤只有 v3 看得懂，舊模型可能會直接唸出來。
2. 每位角色先固定一個聲音，5 句都用同一個，英文和日文也盡量用同一個。
3. 把英文或日文台詞**整格貼上**，方括號要一起貼。
4. 短句的結果比較不穩定，每句多生成幾次，再挑最好的。
5. 照「檔名」欄存檔：英文放 `assets/voices/en/`，日文放 `assets/voices/ja/`，**兩邊檔名一樣**。
6. 只用 ElevenLabs 內建、自己設計或有授權的聲音，不要複製真人聲優。

全部生成一次大約要用：英文 2783 字元、日文 1594 字元（含標籤）。

## 2. 檔名要注意

這份表照指定用 `appear` 當登場的檔名，但遊戲目前讀的是 `enter`（見分支 `claude/vn-story-bg-voice` 的 `assets/voices/README.md`）。放進遊戲前，在 `en/` 和 `ja/` 各執行一次：

```bash
for f in h*_appear_*.mp3; do mv "$f" "${f/_appear_/_enter_}"; done
```

其他四種（`attack`、`hurt`、`win`、`lose`）不用改名。

中文翻譯欄**直接用遊戲裡 `data/hero-voices.json` 每種情境的第 1 句**，所以聲音和畫面上的字會對得上，不用改遊戲文字。目前只配第 1 句；遊戲隨機抽到第 2 句以後時，會只有文字和音效。

## 3. 總表

### `h0` 梅拉（Mera／メラ）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h0_appear_1.mp3` | [excited] My turn! This time, I'm winning for sure! | [excited] 出番だ！今度こそ、絶対に勝つ！ | 換我上場了，這次一定要贏！ | 熱血少年音、偏亮、語速略快、句尾上揚 |
| `h0_attack_1.mp3` | [shouting] Take this! | [shouting] くらえーっ！ | 看劍！ | 熱血少年音、偏亮、語速略快、句尾上揚 |
| `h0_hurt_1.mp3` | [pained] Ow, ow, ow! I'm fine! Still standing! | [pained] いたたた……平気！まだ立てる！ | 痛痛痛，沒事，還站得住！ | 熱血少年音、偏亮、語速略快、句尾上揚 |
| `h0_win_1.mp3` | [laughing] We won! Dinner's on me tonight! | [laughing] やったー！今日の晩ごはん、おごるよ！ | 贏了！今天的晚餐我請客！ | 熱血少年音、偏亮、語速略快、句尾上揚 |
| `h0_lose_1.mp3` | [sighs] We lost, huh... [cheerful] It's okay! We'll try again tomorrow! | [sighs] 負けちゃったか…… [cheerful] 大丈夫、また明日！ | 輸了啊……沒關係，明天再來！ | 熱血少年音、偏亮、語速略快、句尾上揚 |

### `h1` 亞瑟（Arthur／アーサー）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h1_appear_1.mp3` | [calm] Knight in position. Please, stay behind me. | [calm] 騎士、配置につきました。私の後ろへ。 | 騎士就位，請站到我身後。 | 沉穩青年音、中低音、語速偏慢、咬字清楚有禮 |
| `h1_attack_1.mp3` | [determined] By my honor as a knight! | [determined] 騎士の名にかけて！ | 以騎士之名！ | 沉穩青年音、中低音、語速偏慢、咬字清楚有禮 |
| `h1_hurt_1.mp3` | [strained] This is nothing. My shield still holds. | [strained] この程度、盾はまだ持ちます。 | 這點程度，盾牌還撐得住。 | 沉穩青年音、中低音、語速偏慢、咬字清楚有禮 |
| `h1_win_1.mp3` | [relieved] Mission complete. Everyone is safe. | [relieved] 任務完了。みんな、無事ですね。 | 任務完成，大家都平安。 | 沉穩青年音、中低音、語速偏慢、咬字清楚有禮 |
| `h1_lose_1.mp3` | [regretful] I should have protected you better. I'm sorry. | [regretful] 守りきれませんでした……すみません。 | 是我守得不夠好，抱歉。 | 沉穩青年音、中低音、語速偏慢、咬字清楚有禮 |

### `h2` 安娜（Anna／杏奈）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h2_appear_1.mp3` | [whispers] Shh. The target's right ahead. | [whispers] しっ……獲物は、すぐそこ。 | 噓，獵物就在前面。 | 冷靜清亮、中音、音量小、句子短而乾脆 |
| `h2_attack_1.mp3` | [focused] Whoosh. Bullseye! | [focused] ひゅっ……命中！ | 咻，中！ | 冷靜清亮、中音、音量小、句子短而乾脆 |
| `h2_hurt_1.mp3` | [annoyed] Tch. They found me. | [annoyed] ちっ、見つかったか。 | 嘖，被發現位置了。 | 冷靜清亮、中音、音量小、句子短而乾脆 |
| `h2_win_1.mp3` | [satisfied] Bow away. That was a good hunt. | [satisfied] 弓はおしまい。今日は大猟。 | 收弓，今天滿載而歸。 | 冷靜清亮、中音、音量小、句子短而乾脆 |
| `h2_lose_1.mp3` | [calm] Quiver's empty. Let's fall back. | [calm] 矢が切れた。いったん、ひこう。 | 箭袋空了，先撤退吧。 | 冷靜清亮、中音、音量小、句子短而乾脆 |

### `h3` 依娜（Ena／イナ）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h3_appear_1.mp3` | [excited] The stars say something good will happen today! | [excited] お星さまがね、今日はいいことあるって！ | 星星說，今天會有好事發生喔！ | 活潑少女音、高音、語速快、有點睏但很亢奮 |
| `h3_attack_1.mp3` | [playful] Go, little stars! | [playful] お星さま、いっけー！ | 星星飛過去！ | 活潑少女音、高音、語速快、有點睏但很亢奮 |
| `h3_hurt_1.mp3` | [surprised] Waah! My hat's all crooked! | [surprised] うわぁ、帽子がずれちゃった！ | 嗚哇，我的帽子歪掉了！ | 活潑少女音、高音、語速快、有點睏但很亢奮 |
| `h3_win_1.mp3` | [laughing] Huge success! The stars are extra bright tonight! | [laughing] 大成功！今夜の星空、とくべつキラキラ！ | 大成功！今晚的星空特別亮！ | 活潑少女音、高音、語速快、有點睏但很亢奮 |
| `h3_lose_1.mp3` | [yawns] All out of magic... I'm so sleepy... | [yawns] 魔力、すっからかん……ねむーい…… | 魔力用光光了，好想睡覺喔。 | 活潑少女音、高音、語速快、有點睏但很亢奮 |

### `h4` 喵丸（Nekomaru／ネコマル）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h4_appear_1.mp3` | [deadpan] ...I've been here the whole time, meow. | [deadpan] ……ずっと、ここにいたにゃ。 | ……我早就在這裡了，喵。 | 冷淡嘴硬、偏高的少年音、氣音多、句尾「喵」輕輕帶過 |
| `h4_attack_1.mp3` | [sharp] Shuriken! | [sharp] 手裏剣！ | 手裡劍！ | 冷淡嘴硬、偏高的少年音、氣音多、句尾「喵」輕輕帶過 |
| `h4_hurt_1.mp3` | [yelps] Mrrow! | [yelps] にゃうっ！ | 喵嗚！ | 冷淡嘴硬、偏高的少年音、氣音多、句尾「喵」輕輕帶過 |
| `h4_win_1.mp3` | [smug] Mission over. Hand over the dried fish. | [smug] 任務完了。煮干し、よこすにゃ。 | 任務結束，小魚乾拿來。 | 冷淡嘴硬、偏高的少年音、氣音多、句尾「喵」輕輕帶過 |
| `h4_lose_1.mp3` | [embarrassed] Retreating is a ninja art too, meow. | [embarrassed] 撤退も、忍術のうちにゃ。 | 撤退也是忍術的一種，喵。 | 冷淡嘴硬、偏高的少年音、氣音多、句尾「喵」輕輕帶過 |

### `h5` 愛子（Aiko／アイコ）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h5_appear_1.mp3` | [cheerful] Good morning! The breeze smells like cherry blossoms today. | [cheerful] おはよう。今日の風、桜のにおいがするね。 | 早安，今天的風有櫻花的味道呢。 | 溫柔高中女生、偏高、軟而甜、語速中等 |
| `h5_attack_1.mp3` | [excited] Dance, cherry blossoms! | [excited] 桜、舞って！ | 櫻花飛舞！ | 溫柔高中女生、偏高、軟而甜、語速中等 |
| `h5_hurt_1.mp3` | [startled] Eek! I got mud on my skirt! | [startled] きゃっ、スカートに泥がついちゃった！ | 呀，裙襬沾到泥巴了！ | 溫柔高中女生、偏高、軟而甜、語速中等 |
| `h5_win_1.mp3` | [excited] We won, we won! Quick, let's take a picture! | [excited] 勝った勝った！ねえ、記念写真とろうよ！ | 贏了贏了，快來拍張紀念照！ | 溫柔高中女生、偏高、軟而甜、語速中等 |
| `h5_lose_1.mp3` | [sniffles] Let me cry for three seconds... [cheerful] Okay! Let's go! | [sniffles] うぅ……三秒だけ泣かせて。 [cheerful] よし、つづき！ | 嗚……借我哭三秒，好了，繼續！ | 溫柔高中女生、偏高、軟而甜、語速中等 |

### `h6` 芙蕾（Freya／フレイヤ）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h6_appear_1.mp3` | [haughty] The frost has arrived. Move aside. | [haughty] 寒波のお出ましよ。道をあけなさい。 | 寒氣降臨，還不快讓路。 | 高冷公主、中高音、語速慢、每個字都抬著下巴說 |
| `h6_attack_1.mp3` | [cold] Freeze. | [cold] 凍りなさい。 | 凍結吧。 | 高冷公主、中高音、語速慢、每個字都抬著下巴說 |
| `h6_hurt_1.mp3` | [offended] How dare you crack my ice! | [offended] よくも、わたくしの氷にひびを！ | 竟敢弄裂我的冰晶。 | 高冷公主、中高音、語速慢、每個字都抬著下巴說 |
| `h6_win_1.mp3` | [smug] Naturally. What did you expect? | [smug] 当然の結果ね。 | 理所當然的結果。 | 高冷公主、中高音、語速慢、每個字都抬著下巴說 |
| `h6_lose_1.mp3` | [pouting] The snow melted, that's all. That's not losing. | [pouting] 雪がとけただけ。負けじゃないわ。 | 只是雪融化了而已，不算輸。 | 高冷公主、中高音、語速慢、每個字都抬著下巴說 |

### `h7` 波波（Bobo(B-07)／ボボ）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h7_appear_1.mp3` | [monotone] System online. Battery at one hundred percent. | [monotone] システム起動。バッテリー、百パーセント。 | 系統啟動，電量百分之百。 | 中性機械音、平板無起伏、偏低、每句間隔固定 |
| `h7_attack_1.mp3` | [monotone] Fire. | [monotone] 発射。 | 發射。 | 中性機械音、平板無起伏、偏低、每句間隔固定 |
| `h7_hurt_1.mp3` | [monotone] Warning. Outer shell damaged. | [monotone] 警告。外装に損傷。 | 警告，外殼受損。 | 中性機械音、平板無起伏、偏低、每句間隔固定 |
| `h7_win_1.mp3` | [deadpan] Battle over. We win. Playing victory sound. | [deadpan] 戦闘終了。勝利。お祝いの音を再生します。 | 戰鬥結束，勝利，播放慶祝音效。 | 中性機械音、平板無起伏、偏低、每句間隔固定 |
| `h7_lose_1.mp3` | [slowly] Battery low. Entering sleep mode. | [slowly] バッテリー低下。スリープに、入ります…… | 電量不足，即將進入休眠。 | 中性機械音、平板無起伏、偏低、每句間隔固定 |

### `h8` 亞歷山大（Alexander／アリク）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h8_appear_1.mp3` | [booming] Well? Welcome your king! | [booming] 何をしておる！王のおなりであるぞ！ | 還不快迎接你們的國王！ | 渾厚中年男低音、威嚴誇張、一慌就破功變尖 |
| `h8_attack_1.mp3` | [commanding] By royal decree! | [commanding] 勅命である！ | 接旨！ | 渾厚中年男低音、威嚴誇張、一慌就破功變尖 |
| `h8_hurt_1.mp3` | [outraged] Treason! Treason! How dare you strike the king! | [outraged] 無礼者！王をぶつとは、何ごとか！ | 反了反了，竟敢打國王！ | 渾厚中年男低音、威嚴誇張、一慌就破功變尖 |
| `h8_win_1.mp3` | [jolly] Spread the word! A holiday for the whole kingdom! | [jolly] ふれを出せ！国じゅう、一日休みじゃ！ | 傳令下去，全國放假一天！ | 渾厚中年男低音、威嚴誇張、一慌就破功變尖 |
| `h8_lose_1.mp3` | [nervous] I... I merely came down for a stroll. | [nervous] よ、余は……ちと、散歩に来ただけじゃ。 | 朕……朕只是下來走走。 | 渾厚中年男低音、威嚴誇張、一慌就破功變尖 |

### `h9` 瑪莉亞（Maria／マリヤ）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h9_appear_1.mp3` | [dreamy] Can you hear it? The tide is singing. | [dreamy] 聞こえますか？潮が、歌っていますよ。 | 聽見了嗎？海潮正在唱歌。 | 溫柔歌姬、中高音、語速慢、尾音拉長帶一點旋律 |
| `h9_attack_1.mp3` | [playful] Here comes the wave! | [playful] 波がいきますよ！ | 浪來了喔！ | 溫柔歌姬、中高音、語速慢、尾音拉長帶一點旋律 |
| `h9_hurt_1.mp3` | [startled] Oh! I lost a scale. | [startled] きゃっ、うろこが一枚……。 | 呀，鱗片掉了一片。 | 溫柔歌姬、中高音、語速慢、尾音拉長帶一點旋律 |
| `h9_win_1.mp3` | [warmly] Tonight, the moon will lay a path of light across the sea for you. | [warmly] 今夜の月は、あなたのために、海に光の道をしきます。 | 今晚的月光，會為你鋪在海上。 | 溫柔歌姬、中高音、語速慢、尾音拉長帶一點旋律 |
| `h9_lose_1.mp3` | [softly] The tide is going out. Let's go home. | [softly] 潮がひきました。さあ、おうちへ帰りましょう。 | 退潮了，我們先回家吧。 | 溫柔歌姬、中高音、語速慢、尾音拉長帶一點旋律 |

### `h10` 克洛（Chronos／クロノス）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h10_appear_1.mp3` | [calm] You're right on time. Not a second off. | [calm] ちょうどいい。一秒の狂いもないね。 | 你來得正好，一秒不差。 | 從容神祕、中音偏低、語速慢、句中多停頓 |
| `h10_attack_1.mp3` | [mysterious] It's time. | [mysterious] 時は来た。 | 時候到了。 | 從容神祕、中音偏低、語速慢、句中多停頓 |
| `h10_hurt_1.mp3` | [surprised] That one... I didn't see coming. | [surprised] この一撃は……見えていなかった。 | 這一擊，我竟然沒有預見。 | 從容神祕、中音偏低、語速慢、句中多停頓 |
| `h10_win_1.mp3` | [serene] And so it ends, just as I remember. | [serene] 結末は、記憶のとおりだ。 | 結局揭曉，和我記得的一樣。 | 從容神祕、中音偏低、語速慢、句中多停頓 |
| `h10_lose_1.mp3` | [thoughtful] It seems the future changed this time. | [thoughtful] どうやら、今回の未来は変わったようだ。 | 看來，這一次的未來改變了。 | 從容神祕、中音偏低、語速慢、句中多停頓 |

### `h11` 福德（Ford／フク爺）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h11_appear_1.mp3` | [chuckles] Well now, time to get these old bones moving. | [chuckles] やれやれ、この老骨、もうひと働きするかのう。 | 哎呀，老骨頭又要動一動囉。 | 豪爽老爺爺、低沉沙啞、中氣足、笑聲多 |
| `h11_attack_1.mp3` | [shouting] Fireball, coming through! | [shouting] 火の玉、いくぞい！ | 火球來囉！ | 豪爽老爺爺、低沉沙啞、中氣足、笑聲多 |
| `h11_hurt_1.mp3` | [groans] Oof! My poor old back! | [groans] あいたたた、腰が、腰が！ | 哎喲，我的老腰！ | 豪爽老爺爺、低沉沙啞、中氣足、笑聲多 |
| `h11_win_1.mp3` | [laughs] Ha! I feel thirty years younger! | [laughs] 痛快、痛快！三十は若返ったわい！ | 痛快！老夫年輕了三十歲！ | 豪爽老爺爺、低沉沙啞、中氣足、笑聲多 |
| `h11_lose_1.mp3` | [sighs] The fire's low, but the coals are still red. | [sighs] 火は小さくなったが、炭はまだ赤いぞ。 | 火小了點，不過炭還是紅的。 | 豪爽老爺爺、低沉沙啞、中氣足、笑聲多 |

### `h12` 洛倫（Loren／ローレン）

| 檔名 | 英文台詞 | 日文台詞 | 中文翻譯（＝遊戲字幕） | 建議音色特徵 |
|---|---|---|---|---|
| `h12_appear_1.mp3` | [politely] Before I draw my blade, allow me to bow. | [politely] 剣を抜く前に、まずは一礼を。 | 拔劍之前，先向你行禮。 | 冷靜優雅、中音偏低、字句收得很乾淨、帶距離感 |
| `h12_attack_1.mp3` | [focused] First form. | [focused] 一の型。 | 第一式。 | 冷靜優雅、中音偏低、字句收得很乾淨、帶距離感 |
| `h12_hurt_1.mp3` | [calm] Only a petal has fallen. | [calm] 花びらが、一枚落ちただけです。 | 花瓣落了一片而已。 | 冷靜優雅、中音偏低、字句收得很乾淨、帶距離感 |
| `h12_win_1.mp3` | [gracious] I sheathe my blade. Well fought. | [gracious] 剣を収めます。よい勝負でした。 | 收劍，承讓了。 | 冷靜優雅、中音偏低、字句收得很乾淨、帶距離感 |
| `h12_lose_1.mp3` | [humbly] I still have much to learn. You win. | [humbly] 私の未熟です。参りました。 | 是我學藝不精，甘拜下風。 | 冷靜優雅、中音偏低、字句收得很乾淨、帶距離感 |

## 4. 最容易配錯的 5 個地方

| 角色 | 容易變成 | 應該是 |
|---|---|---|
| 安娜 `h2` | 兇、生氣 | 冷靜、懶得多說，其實很關心 |
| 喵丸 `h4` | 可愛賣萌的貓 | 嘴硬的忍者，「喵」是不小心漏出來的 |
| 芙蕾 `h6` | 真的討厭人 | 在害羞，句尾會稍微變軟 |
| 波波 `h7` | 有感情的配音 | 完全平板，越平越好笑 |
| 亞歷山大 `h8` | 壞國王 | 架子很大的好爸爸，一慌就破功 |
