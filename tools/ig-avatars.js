/* IG 頭像產圖腳本：node tools/ig-avatars.js（需要 playwright）
   角色直接用遊戲定案的畫法（hero-expr.js），這裡只負責構圖、背景和「KO」字樣。
   輸出 assets/ig/avatar-a|b|c.png（1080×1080）。IG 會裁成圓形，臉和字都放在直徑 864（80%）的圓裡。 */
const { chromium } = require('playwright'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'assets/ig');

function make(kind) {                                            // 在瀏覽器裡執行
  /* 角色：去掉外框、腳下影子；noW＝不拿武器 */
  const hero = (h, ex, noW) => {
    let s = HX_EXPR(h, ex, { pose: 'idle' }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<ellipse cx="60" cy="133"[^>]*>/, '');
    if (noW) { const n = s.length; s = s.replace(/<g transform="rotate\([-\d.]+ 95 93\)">.*?(?=<circle cx="88" cy="94")/s, ''); if (s.length === n) throw new Error('找不到武器 ' + h); }
    return s;
  };
  /* 把角色的 (60,46)＝頭的中心，放到 (x,y) */
  const put = (s, x, y, k, rot = 0, f = 'out') => `<g filter="url(#${f})"><g transform="translate(${x} ${y}) rotate(${rot}) scale(${k}) translate(-60 -46)">${s}</g></g>`;
  const star = (x, y, r, c = '#fff', o = 1) => `<path d="M${x} ${y - r}Q${x + r * .16} ${y - r * .16} ${x + r} ${y}Q${x + r * .16} ${y + r * .16} ${x} ${y + r}Q${x - r * .16} ${y + r * .16} ${x - r} ${y}Q${x - r * .16} ${y - r * .16} ${x} ${y - r}z" fill="${c}" opacity="${o}"/>`;
  const defs = `<defs>
    <filter id="out" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="11" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feGaussianBlur in="d" stdDeviation="16"/><feOffset dy="10"/><feComponentTransfer result="s"><feFuncA type="linear" slope=".4"/></feComponentTransfer><feColorMatrix in="s" values="0 0 0 0 .05 0 0 0 0 .04 0 0 0 0 .15 0 0 0 1 0" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <clipPath id="cut"><path d="M0 0H1080V850H0z"/></clipPath>
    <linearGradient id="or" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffc24a"/><stop offset="1" stop-color="#f2600f"/></linearGradient>
    <linearGradient id="bl" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#58c4ff"/><stop offset="1" stop-color="#1746c0"/></linearGradient>
    <radialGradient id="ni" cx=".5" cy=".46" r=".72"><stop stop-color="#3c55b4"/><stop offset=".55" stop-color="#1e2a72"/><stop offset="1" stop-color="#10153f"/></radialGradient>
    <radialGradient id="gl"><stop stop-color="#ffd98a" stop-opacity=".95"/><stop offset=".62" stop-color="#ffb347" stop-opacity=".42"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
    <radialGradient id="ic" cx=".5" cy=".36" r=".8"><stop stop-color="#5b7cff"/><stop offset=".6" stop-color="#2b3bb5"/><stop offset="1" stop-color="#171c66"/></radialGradient>
    <linearGradient id="ko" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff3a6"/><stop offset=".5" stop-color="#ffcf2e"/><stop offset="1" stop-color="#ff8a1f"/></linearGradient></defs>`;
  let b = '';
  if (kind === 'a') {
    b = `<rect width="1080" height="1080" fill="url(#or)"/><path d="M640 0H1080V1080H440z" fill="url(#bl)"/><path d="M640 0L440 1080" stroke="#fff" stroke-width="16"/>`
      + put(hero('h1', 'brave', 1), 704, 522, 6.5, 4) + put(hero('h0', 'happy', 1), 374, 522, 6.5, -4)
      + star(548, 222, 72) + star(632, 300, 22, '#fff', .9) + star(452, 276, 20, '#fff', .9);
  } else if (kind === 'b') {
    const S = [[150, 200, 20], [262, 108, 13], [905, 176, 24], [820, 92, 12], [976, 380, 15], [98, 420, 14], [120, 690, 10], [966, 640, 11], [420, 60, 9], [668, 58, 11]];
    b = `<rect width="1080" height="1080" fill="url(#ni)"/><circle cx="540" cy="500" r="530" fill="url(#gl)"/>` + S.map(([x, y, r]) => star(x, y, r, '#ffe9b8', .95)).join('') + put(hero('h0', 'happy', 1), 540, 528, 11.3);
  } else {
    const rays = Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI / 7, p = t => `${540 + 900 * Math.cos(t)} ${430 + 900 * Math.sin(t)}`; return `<path d="M540 430L${p(a)}L${p(a + .22)}z" fill="#fff" opacity=".09"/>`; }).join('');
    /* KO：自己畫的粗體字，不靠字型 */
    const K = 'M0 0H70V78L132 0H222L136 104L228 220H136L70 134V220H0z', O = 'M352 -4C432 -4 480 42 480 110S432 224 352 224S224 178 224 110S272 -4 352 -4zM352 64C318 64 298 82 298 110S318 156 352 156S406 138 406 110S386 64 352 64z';
    const ko = a => `<path d="${K}" ${a}/><path transform="translate(18 0)" d="${O}" fill-rule="evenodd" ${a}/>`;
    b = `<rect width="1080" height="1080" fill="url(#ic)"/>${rays}` + '<g clip-path="url(#cut)">' + put(hero('h7', 'happy'), 286, 402, 4.4, -13) + put(hero('h0', 'brave'), 530, 400, 6, 0) + '</g>'
      + `<g transform="translate(300 640) skewX(-6)"><g stroke-linejoin="round">${ko('fill="#141243" stroke="#141243" stroke-width="64"')}${ko('fill="#fff" stroke="#fff" stroke-width="34"')}${ko('fill="#c2410c" stroke="#c2410c" stroke-width="12"')}</g>${ko('fill="url(#ko)"')}</g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">${defs}${b}</svg>`;
}

(async () => {
  const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1080 } });
  await p.setContent('<style>body{margin:0}svg{display:block}</style><body></body>');
  for (const f of ['hero-art.js', 'hero-poses.js', 'hero-expr.js']) await p.addScriptTag({ path: path.join(ROOT, f) });
  for (const k of ['a', 'b', 'c']) {
    const n = await p.evaluate(([f, k]) => { document.body.innerHTML = (0, eval)('(' + f + ')')(k); return [document.querySelectorAll('.hx-face').length, [...document.querySelectorAll('.hx-eyes')].filter(e => e.childNodes.length).length]; }, [make.toString(), k]);
    await p.screenshot({ path: path.join(OUT, `avatar-${k}.png`) }); console.log(k, '角色', n[0], '組眼睛', n[1]);
  }
  await br.close();
})();
