/* 造型自動檢查：node tools/check-skins.cjs [輸出總覽圖的資料夾]
   檢查每張 SVG 的 XML 語法、id 不重複、url(#…) 都找得到、沒有 undefined／NaN，並實際畫出來量有沒有超出 120×140 的畫布。 */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..'), OUT = process.argv[2];   // 造型包清單在下面的 addScriptTag，之後有 pack3 就加在那裡
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 900 } }), warn = [];
  p.on('console', m => ['warning', 'error'].includes(m.type()) && warn.push(m.text())); p.on('pageerror', e => warn.push(String(e)));
  await p.setContent('<style>body{margin:0;background:#ffe2b8;font:700 13px sans-serif}.hx-eH,.hx-eW,.hx-mo,.hx-ml,.hx-ms{display:none}</style><div id="o"></div>');
  for (const f of ['hero-art.js', 'hero-poses.js', 'skins-pack1.js', 'skins-pack2.js']) if (fs.existsSync(path.join(ROOT, f))) await p.addScriptTag({ path: path.join(ROOT, f) });
  const r = await p.evaluate(async () => {
    const ST = HX_POSE.states.map(x => x[0]), hks = Object.keys(HX_POSE.heroes), items = [], bad = [], over = [];
    for (const h of hks) { for (const a of ST) items.push({ n: `${h}/原版/${a}`, base: 1, a, h, s: HX_POSE(null, h, a) }); for (const k of HX_SKIN.listFor(h)) for (const a of ST) items.push({ n: `${h}/${k.id}/${a}`, id: k.id, h, a, own: !k.shared, s: HX_SKIN(k.id, h, a) }); }
    const seen = new Map();
    for (const t of items) {
      if (!t.s) { bad.push(t.n + '：沒有輸出'); continue; }
      const d = new DOMParser().parseFromString(t.s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '), 'image/svg+xml');
      if (d.querySelector('parsererror')) bad.push(t.n + '：XML 語法錯誤 ' + d.querySelector('parsererror').textContent.slice(0, 90));
      if (/undefined|NaN|\[object/.test(t.s)) bad.push(t.n + '：含 undefined／NaN');
      const ids = [...t.s.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
      for (const i of ids) { if (seen.has(i)) bad.push(`${t.n}：id ${i} 和 ${seen.get(i)} 重複`); seen.set(i, t.n); }
      for (const m of t.s.matchAll(/url\(#([^)]+)\)/g)) if (!ids.includes(m[1])) bad.push(`${t.n}：找不到 #${m[1]}`);
      for (const e of d.querySelectorAll('path')) if (!CSS.supports('d', `path("${e.getAttribute('d')}")`)) bad.push(`${t.n}：path 錯誤 ${e.getAttribute('d').slice(0, 60)}`);
    }
    const M = 24, Z = 2, cv = Object.assign(document.createElement('canvas'), { width: (120 + M * 2) * Z, height: (140 + M * 2) * Z }), g = cv.getContext('2d', { willReadFrequently: true });
    for (const t of items) if (t.s) {
      const img = new Image(); img.src = 'data:image/svg+xml,' + encodeURIComponent(t.s.replace('<svg viewBox="0 0 120 140"', `<svg xmlns="http://www.w3.org/2000/svg" width="${cv.width}" height="${cv.height}" viewBox="${-M} ${-M} ${120 + M * 2} ${140 + M * 2}"`).replace(/(<[^>]*class="hx-(?:eH|eW|mo|ml|ms)")/g, '$1 display="none"'));
      try { await img.decode(); } catch (e) { bad.push(t.n + '：畫不出來'); continue; }
      g.clearRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0); const px = g.getImageData(0, 0, cv.width, cv.height).data; let L = 120, R = 0, T = 140, B = 0, out = 0;
      for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) if (px[(y * cv.width + x) * 4 + 3] > 60) { const X = x / Z - M, Y = y / Z - M; if (X < L) L = X; if (X > R) R = X; if (Y < T) T = Y; if (Y > B) B = Y; if (X < 0 || X >= 120 || Y < 0 || Y >= 140) out++; }
      t.o = Math.max(-L, R - 119.5, -T, B - 139.5); if (t.o > 0) over.push({ n: t.n, key: t.h + t.a, base: !!t.base, px: +t.o.toFixed(1), area: out / Z / Z });
    }
    window.IT = items;
    for (const h of hks) if (HX_SKIN.listFor(h).filter(k => !k.shared).length < 2) bad.push(h + '：專屬造型不到 2 套');
    const S = items.filter(t => !t.base);
    return { bad, over, svg: S.length, ids: seen.size, themes: Object.keys(HX_SKIN.themes).length, own: Object.keys(HX_SKIN.skins).length, looks: S.length / 5 };
  });
  if (OUT) { fs.mkdirSync(OUT, { recursive: true });
    const groups = await p.evaluate(() => [...Object.keys(HX_SKIN.themes), 'own']);
    for (const k of groups) { await p.evaluate(k => { const L = IT.filter(t => !t.base && (k === 'own' ? t.own : t.id === k)); document.getElementById('o').innerHTML = `<div style="display:grid;grid-template-columns:repeat(10,120px)">${L.map(t => `<div>${t.s}<br>${t.n}</div>`).join('')}</div>`; }, k); await p.locator('#o').screenshot({ path: path.join(OUT, k + '.png') }); } }
  await b.close();
  const mine = r.over.filter(x => !x.base), LIMIT = 1;
  console.log(`共用主題 ${r.themes} 套、專屬造型 ${r.own} 套；角色×造型 ${r.looks} 組，SVG ${r.svg} 張，漸層 id ${r.ids} 個`);
  console.log(`語法／id 問題 ${r.bad.length}`, r.bad.slice(0, 20)); console.log(`超出畫布：造型 ${mine.length} 張（原版角色 ${r.over.length - mine.length} 張）`, mine.map(x => `${x.n} ${x.px}px（原版 ${(r.over.find(o => o.base && o.key === x.key) || { px: 0 }).px}）`)); if (warn.length) console.log('警告', warn.slice(0, 5));
  process.exit(r.bad.length || warn.length || mine.some(x => x.px > LIMIT) ? 1 : 0);
})();
