# 聖誕主視覺「洛倫 對 福德」使用說明（給 C：配對等待畫面）

圖上沒有字，英、日兩版共用；兩個 repo 都放在同一個相對路徑：

| 用途 | 路徑 | 尺寸 |
|---|---|---|
| 配對等待、橫幅 | `assets/xmas/showdown-landscape.jpg` | 1920×1080，約 300 KB |
| 全螢幕載入（手機直向） | `assets/xmas/showdown-portrait.jpg` | 1080×1920，約 270 KB |

已經用在：`gacha.js` 的聖誕限定分頁（`.gc-show`）。

## 配對等待畫面怎麼接（還沒改，留給 C）

等待畫面是 `HX_LOAD.html()` 畫的，所以只要改 `hx-loading.js` 三處，`battle-intro.js` 不用動。英、日兩版改法一樣，已在兩版 390px 實測可用。

1. `html()` 第一行：

```js
const x = xmas(), v = x && o.vs, a = v ? '' : get(L.art);
```

2. 同一個函式的回傳字串：外框 class 加上 `${v ? ' vs' : ''}`；背景改成

```js
${v ? '<img src="assets/xmas/showdown-landscape.jpg" alt="">' : x ? HX_XMAS.bg : get(L.bg)}
```

3. `CSS` 字串裡，加在 `.hxL::after` 前面：

```css
.hxL.vs{height:auto;aspect-ratio:16/9}
.hxL.vs>.b img{display:block;width:100%;height:100%;object-fit:cover}
```

然後只在等對手的地方傳 `{vs:1}`：

- `index.html` 的 `ldH('正在找對手…')` → `HX_LOAD.html('正在找對手…',{vs:1})`
- `cross-battle.js` 的 `stage === 'wait'` 那一段（這一處還沒實測）

注意：

- 文字、進度條沿用原本的 `.hxL .t`，底部的深色漸層已經夠清楚，不用另外寫疊字樣式。
- `vs` 時不放跳動的出戰角色，不然會擋住主角。
- `xmas()` 在活動結束後會變成 false，自動換回原本的背景，不用另外處理日期。
- `staging/` 測試版的圖片路徑前面要加 `../`。
- 真人對戰只等幾秒：開啟網頁後先 `new Image().src = 'assets/xmas/showdown-landscape.jpg'` 預先載入比較保險。

若要做全螢幕直式版，標題可放上方 0～16%，進度條放下方 5% 左右，這兩區沒有角色。
