/* IG 頭像產圖腳本：node tools/ig-avatars.js（需要 playwright）
   角色直接用遊戲定案的畫法（hero-expr.js），這裡只負責構圖、背景和「KO」字樣。
   輸出 assets/ig/（1080×1080）：avatar-ko＝定案頭像、avatar-a|b|c＝當初的 3 個選項、highlight-*＝限時動態精選封面。IG 會裁成圓形，臉和字都放在直徑 864（80%）的圓裡。 */
const { chromium } = require('playwright'), path = require('path');
const NAME = k => (/^(ko|a|b|c)$/.test(k) ? 'avatar-' : 'highlight-') + k + '.png';
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'assets/ig');

function make(kind) {                                            // 在瀏覽器裡執行
  /* 角色：去掉外框、腳下影子；noW＝不拿武器 */
  const hero = (h, ex, noW) => {
    let s = HX_EXPR(h, ex, { pose: 'idle' }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<ellipse cx="60" cy="133"[^>]*>/, '');
    const W = { h2: '<path d="M100 28q22', h4: '<g transform="translate(97 90)">', h5: '<path d="M90 108q6', h7: '<rect x="92" y="30"' }[h] || '<g transform="rotate(';   // 武器從哪裡開始
    if (noW) { const e = s.lastIndexOf('<circle cx="88" cy="94"'), a = s.indexOf(W, s.indexOf('hx-mouth')); if (a < 0 || e < a) throw new Error('找不到武器 ' + h); s = s.slice(0, a) + s.slice(e); }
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
  /* KO：自己畫的粗體字，不靠字型 */
  const K = 'M0 0H70V78L132 0H222L136 104L228 220H136L70 134V220H0z', O = 'M352 -4C432 -4 480 42 480 110S432 224 352 224S224 178 224 110S272 -4 352 -4zM352 64C318 64 298 82 298 110S318 156 352 156S406 138 406 110S386 64 352 64z';
  const ko = a => `<path d="${K}" ${a}/><path transform="translate(18 0)" d="${O}" fill-rule="evenodd" ${a}/>`;
  const KO = `<g transform="translate(300 640) skewX(-6)"><g stroke-linejoin="round">${ko('fill="#141243" stroke="#141243" stroke-width="64"')}${ko('fill="#fff" stroke="#fff" stroke-width="34"')}${ko('fill="#c2410c" stroke="#c2410c" stroke-width="12"')}</g>${ko('fill="url(#ko)"')}</g>`;
  /* 限時動態封面共用的背景：橘藍斜切＋星光 */
  const split = `<rect width="1080" height="1080" fill="url(#or)"/><path d="M640 0H1080V1080H440z" fill="url(#bl)"/><path d="M640 0L440 1080" stroke="#fff" stroke-width="16"/>`;
  const K1 = '#2a1a4a', sticker = g => `<g filter="url(#out)">${g}</g>`;
  let b = '';
  if (kind === 'a') {
    b = `<rect width="1080" height="1080" fill="url(#or)"/><path d="M640 0H1080V1080H440z" fill="url(#bl)"/><path d="M640 0L440 1080" stroke="#fff" stroke-width="16"/>`
      + put(hero('h1', 'brave', 1), 704, 522, 6.5, 4) + put(hero('h0', 'happy', 1), 374, 522, 6.5, -4)
      + star(548, 222, 72) + star(632, 300, 22, '#fff', .9) + star(452, 276, 20, '#fff', .9);
  } else if (kind === 'b') {
    const S = [[150, 200, 20], [262, 108, 13], [905, 176, 24], [820, 92, 12], [976, 380, 15], [98, 420, 14], [120, 690, 10], [966, 640, 11], [420, 60, 9], [668, 58, 11]];
    b = `<rect width="1080" height="1080" fill="url(#ni)"/><circle cx="540" cy="500" r="530" fill="url(#gl)"/>` + S.map(([x, y, r]) => star(x, y, r, '#ffe9b8', .95)).join('') + put(hero('h0', 'happy', 1), 540, 528, 11.3);
  } else if (kind === 'ko') {                                    // 定案頭像：雙主角＋KO
    b = split + '<g clip-path="url(#cut)">' + put(hero('h1', 'brave', 1), 694, 404, 5.9, 4) + put(hero('h0', 'happy', 1), 386, 404, 5.9, -4) + '</g>'
      + star(540, 176, 58) + star(612, 236, 18, '#fff', .9) + star(462, 226, 16, '#fff', .9) + KO;
  } else if (kind === 'update') {                                // 更新日誌：波波從打開的日誌後面探頭
    const ln = (x, y, w, c = '#c9b796') => `<path d="M${x} ${y}h${w}" stroke="${c}" stroke-width="20" stroke-linecap="round"/>`;
    b = split + star(250, 350, 46) + star(838, 320, 34) + star(792, 246, 18)
      + '<g transform="translate(540 556) scale(.92) translate(-540 -540)"><g clip-path="url(#cut)">' + put(hero('h7', 'happy', 1), 540, 372, 6.6) + '</g>'
      + sticker(`<path d="M196 590Q370 530 540 606Q710 530 884 590V872Q710 816 540 890Q370 816 196 872z" fill="#7a3b12"/><path d="M222 578Q380 528 540 600V862Q380 796 222 846z" fill="#fff8e8"/><path d="M858 578Q700 528 540 600V862Q700 796 858 846z" fill="#fdeecf"/><path d="M540 600V862" stroke="#d9bf92" stroke-width="8"/><g transform="rotate(6 380 680)">${ln(290, 640, 180, '#f2600f')}${ln(290, 700, 170)}${ln(290, 760, 180)}</g><g transform="rotate(-6 700 680)">${ln(610, 700, 90)}${ln(610, 640, 180, '#1f6fe0')}${ln(610, 760, 60)}</g>`)
      + sticker(`<g transform="translate(772 742) rotate(38)"><path d="M-26 -190H26V50L0 104L-26 50z" fill="#ffcf2e" stroke="${K1}" stroke-width="9" stroke-linejoin="round"/><path d="M-26 50L0 104L26 50z" fill="#ffe3c4" stroke="${K1}" stroke-width="9" stroke-linejoin="round"/><path d="M-9 84L0 104L9 84z" fill="${K1}"/><path d="M-26 -190H26V-142H-26z" fill="#ff7a8a" stroke="${K1}" stroke-width="9"/></g>`) + '</g>';
  } else if (kind === 'heroes') {                                // 角色介紹：喵丸在前，安娜、愛子在後
    b = split + star(540, 176, 44)
      + put(hero('h2', 'smug', 1), 350, 366, 4.9, -5) + put(hero('h5', 'happy', 1), 730, 366, 4.9, 5) + put(hero('h4', 'happy', 1), 540, 690, 5.6);
  } else if (kind === 'battle') {                                // 玩法／對戰：盾牌＋交叉雙劍
    const sword = (c, d) => `<path d="M-32 -400L0 -466L32 -400V96H-32z" fill="#eef3fa" stroke="${K1}" stroke-width="12" stroke-linejoin="round"/><path d="M0 -440V90H26V-396z" fill="#b9c6d8"/><rect x="-104" y="92" width="208" height="44" rx="20" fill="${c}" stroke="${K1}" stroke-width="12"/><rect x="-22" y="136" width="44" height="104" rx="12" fill="${d}" stroke="${K1}" stroke-width="12"/><circle cy="254" r="32" fill="${c}" stroke="${K1}" stroke-width="12"/>`;
    const at = (a, g) => sticker(`<g transform="translate(540 560) rotate(${a}) scale(.98) translate(0 92)">${g}</g>`);
    b = split + sticker(`<g transform="translate(540 556) scale(1.12) translate(-540 -587)"><path d="M540 352L716 414V580Q716 736 540 822Q364 736 364 580V414z" fill="#ffcf2e" stroke="${K1}" stroke-width="12" stroke-linejoin="round"/><path d="M540 398L672 446V580Q672 700 540 770z" fill="#2f7df0"/><path d="M540 398L408 446V580Q408 700 540 770z" fill="#ff8a1f"/></g>`)
      + at(-45, sword('#ff8a1f', '#8a3b0b')) + at(45, sword('#3f9bff', '#163a8a')) + star(540, 196, 44);
  } else if (kind === 'xmas') {                                  // 聖誕活動：福德和洛倫的聖誕造型＋雪花
    const xs = id => HX_XSKIN(id, 'idle').replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<ellipse cx="60" cy="133"[^>]*>/, '');
    const flake = (x, y, r) => `<g transform="translate(${x} ${y})" stroke="#fff" stroke-width="${r * .17}" stroke-linecap="round">${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0 ${-r}V${r}M${-r * .3} ${-r * .82}L0 ${-r * .52}L${r * .3} ${-r * .82}M${-r * .3} ${r * .82}L0 ${r * .52}L${r * .3} ${r * .82}" fill="none"/>`).join('')}</g>`;
    b = split + flake(300, 214, 50) + flake(792, 200, 44) + flake(130, 560, 34) + flake(952, 600, 34) + star(540, 170, 40)
      + put(xs('xmas_h12'), 366, 470, 5.3, -4) + put(xs('xmas_h11'), 664, 470, 5.3, 2);
  } else {
    const rays = Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI / 7, p = t => `${540 + 900 * Math.cos(t)} ${430 + 900 * Math.sin(t)}`; return `<path d="M540 430L${p(a)}L${p(a + .22)}z" fill="#fff" opacity=".09"/>`; }).join('');
    b = `<rect width="1080" height="1080" fill="url(#ic)"/>${rays}` + '<g clip-path="url(#cut)">' + put(hero('h7', 'happy'), 286, 402, 4.4, -13) + put(hero('h0', 'brave'), 530, 400, 6, 0) + '</g>'
      + KO;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">${defs}${b}</svg>`;
}

(async () => {
  const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1080 } });
  await p.setContent('<style>body{margin:0}svg{display:block}</style><body></body>');
  for (const f of ['hero-art.js', 'hero-poses.js', 'hero-expr.js', 'xmas-skins.js']) await p.addScriptTag({ path: path.join(ROOT, f) });
  for (const k of ['ko', 'a', 'b', 'c', 'update', 'heroes', 'battle', 'xmas']) {
    const n = await p.evaluate(([f, k]) => { document.body.innerHTML = (0, eval)('(' + f + ')')(k); return [document.querySelectorAll('.hx-face').length, [...document.querySelectorAll('.hx-eyes')].filter(e => e.childNodes.length).length]; }, [make.toString(), k]);
    await p.screenshot({ path: path.join(OUT, NAME(k)) }); console.log(k, '角色', n[0], '組眼睛', n[1]);
  }
  await br.close();
})();
