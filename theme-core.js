/* 詞窮必敗・節日主題核心（獨立檔，沒有自動啟用）。四套主題 theme-cny／sakura／summer／halloween 都靠這個檔擺放背景。
   載入順序：theme-core.css → theme-xxx.css → theme-core.js → theme-xxx.js
   用法：
   - HX_THEME.on('cny')            開啟：自動把背景放進主畫面 .home 和對戰 .arena，遊戲重畫後會自己補回去
   - HX_THEME.on('summer','aqua')  第二個參數是版本（目前只有 summer 有 beach／aqua）
   - HX_THEME.off()                關掉，完全恢復原本的背景和配色
   - HX_THEME.mount(el,'sakura')   只放進指定的方框（日文版、預覽頁可用）；HX_THEME.unmount(el) 拿掉
   - HX_THEME.list()／.current     主題清單／目前開啟的主題
   - 每套主題有 season(date)，回傳現在是不是檔期；核心不會自己呼叫，要不要自動開由遊戲決定

   怎麼避開聖誕版的三個問題：
   1. 遮擋文字：整層背景（包含飄落的花瓣）都排在文字和按鈕後面，而且 pointer-events:none。
   2. 底部露綠邊：地面往左右和下方多畫 2000 以上的單位，底色也改用主題自己的地面顏色。
   3. 月亮裁半：月亮／太陽是獨立的一張圖，依「資訊列到按鈕圈之間的空位」決定大小和位置；空位不夠就不顯示，不會被切。 */
(function () {
'use strict';
const DEF = {}, GY = 300, layers = new Set();
let cur = null, variant = '', mo = null, raf = 0;

/* ---------- 給主題用的畫圖小工具 ---------- */
/* 地面：中間 0～400 用 d 畫起伏，左右和下面自動延伸，寬螢幕和長螢幕都不會露底 */
const land = (y0, d, y1, c, x = '') => `<path d="M-3000 ${y0}H0${d}L400 ${y1}H3400V2400H-3000z" fill="${c}"${x}/>`;
const at = (x, y, s, inner, r) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s !== 1 ? ` scale(${s})` : ''}">${inner}</g>`;
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const parts = (t, v) => Object.assign({}, t, t.variants && t.variants[v] || {});

function layerHTML(t) {
  const fall = t.fall ? rep(t.fall.n, i => `<i style="left:${(i * 61 + 7) % 100}%;--d:${(t.fall.sec || 12) + i * 37 % 7}s;--w:${-((i * 53) % 190) / 10}s;--x:${(i * 29) % 60 - 30}px"><svg viewBox="-10 -10 20 20" width="${t.fall.size + i % 3 * 3}" height="${t.fall.size + i % 3 * 3}">${t.fall.art[i % t.fall.art.length]}</svg></i>`) : '';
  return `<div class="hxt-sky"></div>${t.orb ? `<svg class="hxt-orb" viewBox="0 0 100 100">${t.orb}</svg>` : ''}<svg class="hxt-scene" viewBox="0 0 400 450">${t.scene}</svg><div class="hxt-fall${t.fall && t.fall.up ? ' up' : ''}">${fall}</div>${t.hang ? '<svg class="hxt-hang"></svg>' : ''}`;
}
/* 依主角的腳和按鈕圈的實際位置擺放，不用固定數字 */
function layout(el) {
  const L = el.querySelector(':scope>.hxt'); if (!L || !L._t) return;
  const R = el.getBoundingClientRect(), W = R.width, H = R.height; if (!W || !H) return;
  const t = L._t, k = W / (el.offsetWidth || W), w = W / k, h = H / k, y = r => (r - R.top) / k;
  const foot = el.querySelector('#heroB,.herob,.ft .fig'), ringEl = el.querySelector('.ring'), hd = el.classList.contains('home') && (el.querySelector('header') || document.querySelector('body.homev>header'));
  let fy = h * .72; if (foot) { const f = (foot.querySelector('svg') || foot).getBoundingClientRect(); fy = foot.id === 'heroB' || foot.classList.contains('herob') ? y(foot.getBoundingClientRect().top) + foot.offsetHeight * 131 / 140 : y(f.top) + f.height / k * 131 / 140; }
  const top = hd ? Math.max(0, y(hd.getBoundingClientRect().bottom)) : 0, small = h < 330;
  const hang = L.querySelector('.hxt-hang'), hh = hang && !small ? Math.min(64, Math.max(40, w / 7)) : 0;
  /* 風景縮放：高的建築（牌樓、城堡）頂端留在掛飾下面，不會被裁掉 */
  const fit = (fy - top - hh) / 208, sc = small ? fit : Math.min(Math.max(w / 400, .8), Math.max(fit, .7)), S = L.querySelector('.hxt-scene').style;
  S.width = 400 * sc + 'px'; S.height = 450 * sc + 'px'; S.left = (w - 400 * sc) / 2 + 'px'; S.top = fy - GY * sc + 'px';
  if (hang) { hang.style.display = hh ? '' : 'none'; hang.style.top = top + 'px'; hang.style.height = hh + 'px'; if (hh && hang._w !== w + ':' + hh) { hang._w = w + ':' + hh; const n = Math.max(6, Math.round(w / 58)); hang.setAttribute('viewBox', `0 0 ${w * 64 / hh} 64`); hang.innerHTML = t.hang(w * 64 / hh, n); } }
  const orb = L.querySelector('.hxt-orb');
  if (orb) { const ry = ringEl ? y(ringEl.getBoundingClientRect().top) : small ? 74 : Math.min(fy - 130 * sc, top + hh + 140), gap = ry - top - hh, d = Math.min(small ? 46 : 118, gap - 10, w * .3); orb.style.display = d < 34 || small && !t.orbSmall ? 'none' : ''; Object.assign(orb.style, { width: d + 'px', height: d + 'px', left: Math.max(8, small ? w / 2 - d / 2 : w * .27 - d / 2) + 'px', top: top + hh + Math.max(4, (gap - d) / 2) + 'px' }); }
  L.style.setProperty('--h', h + 60 + 'px');
}
const ro = window.ResizeObserver ? new ResizeObserver(es => es.forEach(e => layout(e.target))) : null;

function mount(el, id, v) {
  const t = DEF[id]; if (!el || !t) return false;
  unmount(el);
  const L = document.createElement('div'); L.className = 'hxt hxt-' + id + (v ? ' hxt-v-' + v : ''); L.setAttribute('aria-hidden', 'true');
  L._t = parts(t, v || t.def); if (!v && t.def) L.classList.add('hxt-v-' + t.def);
  L.innerHTML = layerHTML(L._t); el.classList.add('hxt-on'); el.prepend(L); el.style.setProperty('--hxt-floor', getComputedStyle(L).getPropertyValue('--hxt-floor')); layers.add(el); layout(el); if (ro) ro.observe(el);
  return true;
}
function unmount(el) { const L = el && el.querySelector(':scope>.hxt'); if (L) L.remove(); if (el) { el.classList.remove('hxt-on'); el.style.removeProperty('--hxt-floor'); layers.delete(el); if (ro) ro.unobserve(el); } }

function scan() { raf = 0; if (!cur) return; for (const e of layers) if (!e.isConnected) { layers.delete(e); if (ro) ro.unobserve(e); } document.querySelectorAll('.home,.arena').forEach(e => { if (!e.querySelector(':scope>.hxt')) mount(e, cur, variant); }); }
function on(id, v) {
  if (!DEF[id]) return false; off(); cur = id; variant = v || ''; document.body.dataset.hxt = id; scan();
  mo = new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(scan); }); mo.observe(document.body, { childList: true, subtree: true }); return true;
}
function off() { if (mo) mo.disconnect(); mo = null; if (raf) cancelAnimationFrame(raf); raf = 0; cur = null; delete document.body.dataset.hxt; [...layers].forEach(unmount); }

window.HX_THEME = {
  add: (id, t) => { DEF[id] = t; }, get: id => DEF[id], on, off, mount, unmount,
  list: () => Object.keys(DEF).map(id => ({ id, name: DEF[id].name, icon: DEF[id].icon, when: DEF[id].when, variants: DEF[id].variants ? Object.keys(DEF[id].variants).map(k => [k, DEF[id].variants[k].name]) : [] })),
  get current() { return cur; }, relayout: () => layers.forEach(layout), kit: { land, at, rep }
};
})();
