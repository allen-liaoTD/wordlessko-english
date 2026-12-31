# 單字主題標籤清理：審查摘要（還沒改正式版）

> 只有這份摘要和兩個名單檔。兩個遊戲的字庫、`index.html`、版號、公告、SQL 都沒有動。
> 單字的順序和考試標籤（統測、多益、GRE、JLPT…）不會動，只改主題標籤。

## 1. 為什麼選「旅行」會跳出 mortality

原因有兩個，要一起修：

1. **篩選預設是「符合任一個」**：同時選「學測＋交通旅遊」，會出現 6,176 個字，包含 mortality。改成「符合考試，而且符合主題」只剩 204 個，mortality 就不見了。mortality 本身沒有貼交通旅遊標籤，所以**只清標籤修不好這個問題**。
2. **標籤貼太寬**：交通旅遊裡有 diesel（柴油）、freight（貨運）、west（西方）、spacecraft（太空船）這類字。這份名單處理的是這一項。

建議給 A 的改法（`index.html` 的 `inTarget`）：考試之間、主題之間各自「符合任一個」，考試和主題之間「都要符合」。

## 2. 各主題字數

| 主題 | 英文版 前 → 後 | 日文版 前 → 後 |
|---|---|---|
| 交通旅遊 | 205 → 134 | 277 → 145 |
| 飲食 | 277 → 149 | 247 → 149 |
| 購物消費（新） | 0 → 95 | 0 → 108 |
| 醫療健康（新） | 0 → 123 | 0 → 122 |
| 職場工作 | 368 → 118 | 404 → 143 |
| 校園學習 | 257 → 142 | 352 → 147 |
| 生活用品 | 286 → 148 | 424 → 149 |
| 情緒與動作 | 464 → 149 | 531 → 147 |
| 動物（併入海洋生物） | 149 → 132 | 64 → 50 |
| **英文版有主題的字** | 1931 → 1167（全部 6748） | |
| **日文版有主題的字** | | 2233 → 1152（全部 8404） |

- 目標是每個主題 80～150 字。日文版動物只有 50 個左右，因為字庫裡就只有這些，不硬湊。
- 海洋生物太少（英 17、日 4），併進動物。
- 「日常高頻」是整份基礎字庫的標籤，不是場景主題，沒有動。

## 3. 每個主題隨機抽 20 字

### 英文版

| 主題 | 抽查 20 字 | 拿掉的例子 |
|---|---|---|
| 交通旅遊 | port 港口、lane 小路、intersection 交叉路口、baggage 行李、ticket 車票、destination 目的地、hike 健行、railroad 鐵路、yacht 遊艇、wharf 碼頭、commute 通勤、route 路線、timetable 時刻表、passport 護照、tour 觀光旅遊、metro 捷運、van 廂型車、underpass 地下道、station 車站、customs 海關 | fuel 燃料、outing 郊遊、petrol 汽油、auto 汽車、suite 套房、wagon 旅行車 貨運馬車 |
| 飲食 | supper 晚餐 晚飯、rice 稻、noodle 麵條、juice 果汁、cookie 餅乾、nutrition 營養、sauce 醬、cabbage 高麗菜、beef 牛肉、poultry 家禽、cracker 餅乾、ketchup 番茄醬、biscuit 餅乾、bun 小圓麵包、potato 馬鈴薯、shrimp 蝦子、celery 芹菜、chocolate 巧克力、watermelon 西瓜、mint 薄荷 | utensil 器具、bar 酒吧、lid 蓋子、plum 李子、mug 馬克杯、cater 提供餐飲 |
| 購物消費 | auction 拍賣、gift 禮物、wholesale 批發的、goods 商品、exchange 交換、return 歸還、salesperson 售貨員、pay 付錢、commodity 商品、expensive 昂貴的、discount 折扣、buy 購買、budget 預算、fit 適合、deliver 遞送、luxury 奢侈品、order 點餐、market 市場、economical 節約的、trademark 商標 | — |
| 醫療健康 | diet 飲食 日常飲食、physician 內科醫師、pill 藥丸、eye 眼睛、remedy 治療、therapy 治療、germ 細菌、heal 治癒、wrist 腕、dose (藥物等的)一劑、healthy 健康的、muscle 肌肉、vein 靜脈、trauma 創傷、prescribe 開(藥方)、sanitation 公共衛生、blood 血液、medicine 藥、liver 肝臟、headache 頭痛 | — |
| 職場工作 | partner 夥伴、operator 接線生、entrepreneur 企業家、adviser 顧問、occupation 工作、contract 契約、enterprise 企業、overwork 過度工作、committee 委員會、recruit 徵募(新兵)、personnel (總稱)人員、shareholder 股東、promotion 宣傳、profit 利潤、file 把文件…歸檔 正式提出、consultant 顧問、promote 促進、invest 投資、corporation 法人、corporate 企業的 | hunter 獵人、skillful 熟練的、janitor 工友、chairman 主席、appoint 任命、historian 歷史學家 |
| 校園學習 | revision 修訂、class 班級、classmate 同學、eraser 橡皮擦、text 正文、faculty 全體教員、mathematics 數學、experiment 實驗、school 學校、stationery 文具、geometry 幾何學、essay 短文、freshman 新鮮人、college 學院、recite 背誦、graduation 畢業、flunk 考試不及格、blackboard 黑板、history 歷史、literature 文學 | example 例子、philosophical 哲學的、examiner 主考人、dialogue 對話、intelligent 有才智的、concentrate 集中 專注 |
| 生活用品 | brush 刷、boot (長筒)靴、pocket 口袋、cap 帽子、thermometer 溫度計、earring 耳環、razor 剃刀、wardrobe 衣櫥、desk 書桌、battery 電池、jacket 夾克、sneakers 運動鞋、lamp 燈、mop 拖把、table 桌子、basket 籃子、bed 床、chair 椅子、mug 馬克杯、ribbon 緞帶 | vase 花瓶、seat 座位、clothing (總稱)衣服、button 鈕扣、glass 玻璃、utensil 器具 |
| 情緒與動作 | frighten 驚嚇、eager 熱心的、grief 悲痛、pessimistic 悲觀的、compassion 同情心、dislike 不喜愛、shame 羞恥心 羞愧感、hopeful 抱有希望的、grieve 哀悼、miserable 痛苦的、cheerful 開朗的、rush 衝進 奔、mad 生氣的、fury 狂怒、curiosity 好奇心、gratitude 感激、sob 啜泣、bow 鞠躬、gloomy 陰沉的、anger 憤怒 | dig 挖、terrible 可怕的、comfortable 舒適的、mourn 哀悼、lift 舉起、shrug 聳肩 |
| 動物 | horn 角、tuna 鮪魚、clam 蛤蜊、shark 鯊魚、creature 生物、hive 蜂巢、mammal 哺乳動物、donkey 驢子、goat 山羊、tortoise 陸龜、fur 獸類毛皮、dinosaur 恐龍、cat 貓、hawk 鷹、wolf 狼、squirrel 松鼠、bug 蟲子、dragonfly 蜻蜓、bee 蜜蜂、sparrow 麻雀 | circus 馬戲團、gallop 疾馳、poultry 家禽、pest 害蟲、cock 公雞、fowl 家禽 |

### 日文版

| 主題 | 抽查 20 字 | 拿掉的例子 |
|---|---|---|
| 交通旅遊 | 宿泊 住宿、鉄道 鐵路、飛行機 飛機、高速 高速、通勤 通勤、座席 座位、遠足 遠足、切符 車票、ハイキング 健行、日帰り 當天來回、運河 運河、準急 準快車、乗車 上車、回数券 回數票、インターチェンジ 交流道、飛行場 機場、ガソリンスタンド 加油站、神社 神社、ヨット 帆船、地図 地圖 | 丁目 （町的）街區、出掛ける 出門、見晴らし 眺望、西 西、幹線 幹線、運搬 搬運 |
| 飲食 | 茹でる 煮、飲む 喝、お菓子 點心、炒める 炒、バター 奶油、ソース 醬汁、酸っぱい 酸的、お弁当 便當、粥 粥、飯 飯、飴 糖果、ビタミン 維他命、飲み物 飲料、果物 水果、昼食 午餐、オレンジ 柳橙、お茶 茶、召し上がる 吃、米 米、フォーク 叉子 | 腐る 腐爛、剥く 剝、稲 稻子、すっぱい 酸的、台所 廚房、渋い 澀的 |
| 購物消費 | 消費 消費、市場 市場、包装 包裝、税金 稅金、宣伝 宣傳、料金 費用、品 物品、送料 運費、支払 支付、高価 高價、受取 收據、会計 會計、支払う 支付、代金 貨款、包み 包裹、安い 便宜的、節約 節約、値打ち 價值、現金 現金、貯金 存款 | — |
| 醫療健康 | 喉 喉嚨、のど 喉嚨、睡眠 睡眠、体操 體操、出血 出血、病む 患病、休養 休養、吐く 吐出、腹 肚子、妊娠 懷孕、筋肉 肌肉、退院 出院、苦痛 痛苦、罹る 患、看病 看護、痒い 癢的、痛み 疼痛、体 身體、消化 消化、症状 症狀 | — |
| 職場工作 | 部長 部長、連絡 聯絡、産休 產假、業者 業者、役目 任務、採用 錄用、営む 經營、職業 職業、出張 出差、経営 經營、社宅 員工宿舍、工場 工廠、企画 企劃、志望 志願、職務 職務、支店 分店、人材 人才、資金 資金、製造 製造、履歴 履歷 | 医師 醫師、とこや 理髮店、商人 商人、商業 商業、紙幣 紙幣、話合い 商量 |
| 校園學習 | 研究 研究、試験 考試、スクール 學校、解答 解答、学年 學年、童話 童話、受験 應考、登校 上學、レッスン 課程、地理 地理、点数 分數、算数 算數、講堂 禮堂、夏休み 暑假、研究室 研究室、教科書 教科書、科目 科目、発音 發音、塾 補習班、敬語 敬語 | 漢和 漢日、同級 同年級、数字 數字、正方形 正方形、プリント 講義、習字 習字 |
| 生活用品 | パジャマ 睡衣、ドレス 洋裝、ロッカー 置物櫃、口紅 口紅、団扇 團扇、冷蔵庫 冰箱、箒 掃帚、ベンチ 長椅、カメラ 相機、ハンドバッグ 手提包、眼鏡 眼鏡、ネックレス 項鍊、コンピューター 電腦、衣服 衣服、ジーパン 牛仔褲、本棚 書架、電話 電話、ラジオ 收音機、スカーフ 圍巾、着物 和服 | 椀 木碗、羊毛 羊毛、スタンド 看台、掃除（そうじ） 打掃、ベル 鈴、オーバーコート 大衣 |
| 情緒與動作 | 興奮 興奮、慌てる 慌張、懐かしい 懷念的、喜び 喜悅、愛情 愛情、睨む 瞪、抱く 懷抱、困る 困擾、友情 友情、残念 可惜、泣く 哭、にっこり 微笑、走る 跑、夢中 熱衷、不満 不滿、悩む 煩惱、いらいら 焦躁、微笑 微笑、心配 擔心、感動 感動 | 辛い（つらい） 痛苦的、結ぶ 綁、捨てる 丟棄、情け 同情、あきれる 吃驚、おどおど 戰戰兢兢 |
| 動物 | 猫 貓、飼育 飼養、牧場 牧場、貝殻 貝殼、魚 魚、貝 貝殼、象 大象、尻尾 尾巴、猿 猴子、尾 尾巴、巣 巢、生き物 生物、餌 飼料、生物 生物、雄 雄性、獲物 獵物、鳴く （動物）叫；鳴、羽根 羽毛、犬 狗、雛 雛鳥 | 嘴 鳥喙、鼠（ねず） 老鼠、遊牧 遊牧、畜生 畜生、捕鯨 捕鯨、酪農 酪農 |

## 4. 同意之後要做的事

1. 依名單改兩版字庫的 `tags`（只動主題，不動順序和考試標籤）。
2. `index.html` 的主題清單加「購物消費」「醫療健康」，拿掉「海洋生物」，並改上面的篩選規則。
3. 稱號不受影響：兩版的稱號只用考試標籤（統測、多益、JLPT…），沒有用到主題標籤。

完整名單：`topics-core-en.json`、`topics-core-jp.json`。
