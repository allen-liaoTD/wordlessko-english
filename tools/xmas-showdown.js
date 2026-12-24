/* 聖誕主視覺「洛倫 對 福德」產圖腳本：node tools/xmas-showdown.js（需要 playwright）
   角色用遊戲定案的畫法（xmas-skins.js、hero-expr.js），這裡只重擺主角姿勢、畫背景和燈光。
   輸出到 assets/xmas/：直式、橫式各有 JPG（一般用）、@2x JPG（兩倍大，宣傳用）、SVG（可編輯原稿）。 */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'assets/xmas');

function scene(V) {                                              // 在瀏覽器裡執行，V＝版面設定
  const { W, H, id } = V; let sd = 7; const R = (a = 1, b = 0) => { sd = (sd * 16807) % 2147483647; return b + (sd / 2147483647) * (a - b); }, n1 = x => Math.round(x * 10) / 10, rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const must = (s, a, b) => { if (!(a instanceof RegExp ? a.test(s) : s.includes(a))) throw new Error('找不到零件 ' + a); return s.replace(a, b); };
  const K = '#2a1a12';
  /* ---- 主角：拆下定案造型的身體，換掉武器手、視線和嘴 ---- */
  const lead = (hk, reach, tilt) => {
    let s = HX_XSKIN('xmas_' + hk, 'attack'); const defs = s.match(/<defs>.*?<\/defs>/s)[0];
    s = s.slice(s.indexOf('<g transform="rotate(5 60 130)')).replace(/<\/svg>\s*$/, ''); s = s.replace(/^<g transform="[^"]*">/, '').replace(/<\/g>\s*$/, '');
    const i = s.indexOf('<g transform="rotate(42 88 94)">'); let w = s.slice(i), b = s.slice(0, i);
    w = must(w, /<ellipse cx="86" cy="88" rx="7"[^>]*>/, ''); const [hx, hy] = reach, c = hk === 'h12' ? ['#b91c1c', '#8f1414'] : ['#8b1e2d', '#6b1420'];
    w = must(w, 'rotate(42 88 94)', `translate(${hx - 88} ${hy - 94}) rotate(${tilt} 88 94)`);
    const ang = Math.atan2(hy - 84, hx - 78) * 180 / Math.PI;
    const arm = `<path d="M84 85L${hx - 3} ${hy}" stroke="${c[1]}" stroke-width="15" stroke-linecap="round"/><path d="M80 84L${hx - 3} ${hy - .8}" stroke="${c[0]}" stroke-width="12.5" stroke-linecap="round"/><g transform="translate(${hx - 5} ${hy - .4}) rotate(${ang})"><rect x="-4" y="-8.5" width="8" height="17" rx="4" fill="#fff7ed" stroke="#e7d9c4"/></g>`;
    /* 眼睛只畫一組：深色眼珠＋往對手方向的高光 */
    const eye = x => `<ellipse cx="${x}" cy="51" rx="4.7" ry="5.4" fill="${K}"/><circle cx="${x + 2}" cy="48.900" r="1.7" fill="#fff"/><circle cx="${x + 2.3}" cy="53.3" r=".9" fill="#fff" opacity=".7"/>`;
    b = must(b, /<ellipse cx="49" cy="51"[^>]*><ellipse cx="71" cy="51"[^>]*><circle cx="50.5"[^>]*><circle cx="72.5"[^>]*>/, `<g class="eyes" transform="translate(4 0)">${eye(49)}${eye(71)}</g>`);
    const shift = (re, d) => { b = must(b, re, m => `<g transform="translate(${d} 0)">${m}</g>`); };
    shift(/<path d="M42 40l12 5M78 40[^>]*>/, 4); shift(/<ellipse cx="42" cy="5[89]"[^>]*><ellipse cx="78" cy="5[89]"[^>]*>/, 3);
    if (hk === 'h12') b = must(b, /<path d="M53 62h14[^>]*><path d="M55 62\.5[^>]*>/, '<path d="M57 63.500q6 3.800 12.500-2.200" stroke="#7a2b1f" stroke-width="2.4" fill="none" stroke-linecap="round"/>');
    else { shift(/<path d="M53 68h14[^>]*><path d="M55 68\.5[^>]*>/, 4); shift(/<path d="M44 61q8-6 16 0[^>]*>\s*<ellipse cx="60" cy="58\.5"[^>]*>/, 4); shift(/<path d="M37 57q4 38[^>]*>/, 1.5); }
    /* 被風吹起的披風（同色、加長） */
    const cape = hk === 'h12' ? '<path d="M44 74Q18 78 2 100Q-14 118-34 112Q-22 124-26 134Q-6 138 8 128Q8 136 4 142Q34 140 48 122z" fill="#7f1d1d"/><path d="M44 78Q24 88 12 108Q-2 124-18 124" stroke="#5f1212" stroke-width="3" fill="none"/><path d="M-34 112Q-22 124-26 134Q-6 138 8 128Q8 136 4 142Q34 140 48 122" stroke="#fbbf24" stroke-width="2.2" fill="none" stroke-linejoin="round"/>' : '<path d="M44 74Q16 78 0 98Q-14 114-32 106Q-24 120-30 130Q-10 136 4 126Q6 134 0 140Q32 140 48 122z" fill="#5c1420"/><path d="M44 78Q22 86 10 106Q-4 122-20 120" stroke="#430d16" stroke-width="3" fill="none"/><path d="M-32 106Q-24 120-30 130Q-10 136 4 126Q6 134 0 140Q32 140 48 122" stroke="#fff7ed" stroke-width="4.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
    return [defs + cape + b, arm + w];
  };
  const [lx, rx, F, sc] = V.lead, tL = V.tilt, reach = [99, 87];
  const LEAN = 3, put = (g, x, flip, f, sh) => `<g transform="translate(${x} ${F}) scale(${flip ? -sc : sc} ${sc}) translate(-60 -131)">${sh ? '<ellipse cx="58" cy="132" rx="46" ry="6.5" fill="#1b2350" opacity=".38"/>' : ''}<g filter="url(#${f})"><g transform="rotate(${LEAN} 60 130)">${g}</g></g></g>`;
  const cx = (lx + rx) / 2, a7 = LEAN * Math.PI / 180, dx = reach[0] - 60, dy = reach[1] - 130, hX = lx + (dx * Math.cos(a7) - dy * Math.sin(a7)) * sc, hY = F + (-1 + dx * Math.sin(a7) + dy * Math.cos(a7)) * sc, cy = hY - (cx - hX) / Math.tan((tL + LEAN) * Math.PI / 180);   // 兩把武器真正交叉的點

  const A = lead('h11', reach, tL), B = lead('h12', reach, tL - 16);
  /* 雪花、花瓣、火星不要落在臉上 */
  const faces = [[lx, F - 85 * sc, 36 * sc], [rx, F - 85 * sc, 36 * sc], ...V.fans.map(f => [f[3], f[4] - 85 * f[5], 33 * f[5]])], clear = (x, y, r = 0) => faces.every(f => Math.hypot(x - f[0], y - f[1]) > f[2] + r);

  /* ---- 應援角色 ---- */
  const flagEm = { rose: '<g transform="scale(1.15)"><circle r="4.6" fill="#e11d48"/><path d="M-2.700-1q2.700-3.200 5.400 0q-1 3.200-2.700 1.600q-1.700 1.600-2.700-1.600z" fill="#9f1239"/><path d="M-2.200 4.200l-4 4 5-1zM2.200 4.200l4 4-5-1z" fill="#15803d"/></g>', flame: '<path d="M0-8.500q7.500 6 4.600 12q-1.800 3.800-4.600 3.800t-4.600-3.800q-1.800-5 2.200-7.500q0 2 1.600 2.500q-1.200-3.500.8-7z" fill="#ff7b00"/><path d="M0-.500q3.300 2.700 1.700 5.700h-3.400q-1.700-3 1.700-5.700z" fill="#ffd166"/>' };
  const flag = (em, x, y) => `<g transform="translate(${x} ${y}) rotate(-7)"><path d="M0 12V-92" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/><circle cy="-93" r="2.600" fill="#fbbf24"/><path d="M0-90Q18-96 40-84Q30-76 38-62Q18-70 0-62z" fill="${em === 'rose' ? '#eaf2ff' : '#7f1d1d'}" stroke="#fbbf24" stroke-width="1.4" stroke-linejoin="round"/><g transform="translate(16 -78)">${flagEm[em]}</g></g><circle cx="${x}" cy="${y}" r="7" fill="#fbd2ac" stroke="rgba(0,0,0,.2)"/>`;
  const fan = ([hk, ex, pose, x, y, s, em]) => { let a = HX_EXPR(hk, ex, { pose }); if (hk === 'h7') a = a.replace(/(<g class="hx-face".*?<\/g><\/g>)(?:<(?:path|circle|rect)[^>]*>)+(?=<\/g>)/s, '$1');   // 波波舉手時，原本的 LED 笑臉要拿掉
     const vb = a.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''); return `<g class="fan" data-h="${hk}" transform="translate(${x} ${y}) scale(${s}) translate(-60 -131)"><g filter="url(#rimB${id})">${vb}${em ? flag(em, 20, 66) : ''}</g></g>`; };

  /* ---- 背景零件 ---- */
  const star = () => { const y = R(V.ground * .75); return `<circle cx="${n1(R(W))}" cy="${n1(y)}" r="${n1(R(3, 1))}" fill="#fff" opacity="${n1(R(.9, .3))}"/>`; };
  const fir = (x, y, s, c, snow) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-12" width="10" height="16" fill="#3a2a3f"/><path d="M0-120L26-78H14L38-44H22L48-8H-48L-22-44H-38L-14-78H-26z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>${snow ? `<path d="M0-122L15-98Q6-92 0-99Q-8-90-15-98zM-29-51Q-18-66-13-75Q0-68 13-75Q18-64 30-50Q18-46 10-54Q0-42-10-53Q-20-46-29-51zM-40-15Q-28-30-23-40Q-8-32 2-40Q14-32 23-40Q30-28 40-14Q28-8 16-18Q4-6-8-17Q-24-7-40-15z" fill="#eaf2ff" opacity="${snow}"/>` : ''}</g>`;
  const BC = ['#ff5d5d', '#ffd84d', '#5de08a', '#6cc6ff', '#ff9ad5'];
  const bigTree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="-70" rx="105" ry="120" fill="url(#gl${id})" opacity=".55"/>${fir(0, 0, 1.35, '#14532d', 0)}<g transform="scale(1.35)"><path d="M0-122L26-78H14L38-44H22L48-8H-48" fill="#0f3f23" opacity=".35"/><path d="M-13-82Q4-70 20-84M-22-50Q4-34 31-54M-34-18Q4 0 42-20" stroke="#ffe08a" stroke-width="2" fill="none"/>${[[-9, -80], [3, -76], [14, -80], [-16, -47], [-4, -42], [9, -42], [23, -49], [-28, -14], [-14, -9], [2, -8], [18, -9], [33, -15], [-3, -98], [6, -60], [-12, -62], [12, -28], [-20, -30], [0, -26]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="5.500" fill="${BC[i % 5]}" opacity=".28"/><circle cx="${a}" cy="${b}" r="2.900" fill="${BC[i % 5]}"/>`).join('')}<g transform="translate(0 -127)"><circle r="17" fill="#ffe9a8" opacity=".35"/><path d="M0-12l3.500 8 8.500.800-6.500 5.600 2 8.400L0 6.400-7.500 10.800l2-8.400L-12-3.200l8.500-.8z" fill="#ffd84d" stroke="#f59e0b"/></g></g></g>`;
  const win = (x, y, w = 9, h = 14) => `<path d="M${x} ${y + h}v-${h - w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z" fill="#ffd98a"/>`;
  const castle = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g fill="#4c4a86"><path d="M-84 0V-92h30V0zM54 0V-92h30V0zM-24 0V-140h48V0z"/><path d="M-60 0V-66h120V0z" fill="#5a5796"/></g><path d="M-90-90L-69-134-48-90zM48-90L69-134 90-90zM-31-138L0-196 31-138z" fill="#8c3a5a"/><path d="M-90-90L-69-134Q-60-104-69-98Q-78-104-90-90zM48-90L69-134Q78-104 69-98Q60-104 48-90zM-31-138L0-196Q14-150 0-146Q-14-154-31-138z" fill="#eaf2ff" opacity=".9"/><path d="M-60-66h12v-9h12v9h12v-9h12v9h12v-9h12v9h12v-9h12v9h12v-9h12v9h6v7h-126v-7z" fill="#eaf2ff" opacity=".8"/>${win(-73, -72)}${win(64, -72)}${win(-5, -118, 10, 18)}${win(-42, -44)}${win(32, -44)}${win(-14, -30, 28, 30)}<path d="M0-196v-18l16 6-16 6" fill="#dc2626" stroke="#fbbf24" stroke-width="1.5"/></g>`;
  const gift = (x, y, w, h, c, r) => `<g transform="translate(${x} ${y})"><ellipse cx="${w / 2}" cy="2" rx="${w * .62}" ry="${h * .1}" fill="#1b2350" opacity=".3"/><rect y="${-h}" width="${w}" height="${h}" rx="7" fill="${c}"/><path d="M${w * .72} ${-h}h${w * .28 - 7}q7 0 7 7v${h - 14}q0 7-7 7h-${w * .28 - 7}z" fill="#000" opacity=".12"/><path d="M${w * .5} ${-h}V0M0 ${-h * .55}H${w}" stroke="${r}" stroke-width="${w * .13}"/><g transform="translate(${w / 2} ${-h}) scale(${w / 100})"><path d="M0 0Q-44-42-34-8Q-30 6 0 0Q44-42 34-8Q30 6 0 0z" fill="${r}" stroke="rgba(0,0,0,.18)" stroke-width="2"/><circle r="8" fill="${r}"/></g><path d="M4 ${-h + 1}q${w * .16}-13 ${w * .3}-4q${w * .12}-9 ${w * .2} 4z" fill="#fff"/></g>`;
  const snowman = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="2" rx="44" ry="7" fill="#1b2350" opacity=".3"/><circle cy="-30" r="34" fill="#f8fbff"/><path d="M28-49A34 34 0 0 1-22-4Q18-6 28-49z" fill="#b9cdf0" opacity=".6"/><circle cy="-80" r="24" fill="#f8fbff"/><path d="M-22-62q22 13 44 0l2 9q-24 13-48 0z" fill="#16a34a"/><path d="M12-56l6 26 10-3-6-26z" fill="#16a34a"/><circle cx="-8" cy="-84" r="3" fill="#2a1a12"/><circle cx="8" cy="-84" r="3" fill="#2a1a12"/><path d="M0-78l17 4-17 3z" fill="#fb923c"/><path d="M-8-69q8 5 15 0" stroke="#2a1a12" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cy="-38" r="3" fill="#2a1a12"/><circle cy="-24" r="3" fill="#2a1a12"/><path d="M-22-98q22-10 44 0l-2 7q-20-8-40 0z" fill="#1f2a5a"/><path d="M-14-99l2-24h24l2 24q-14-5-28 0z" fill="#1f2a5a"/><path d="M-13.500-104q13-4 27 0v5q-14-5-28 0z" fill="#dc2626"/></g>`;

  /* ---- 交鋒特效 ---- */
  const rays = rep(26, i => { const a = (i + R(.6)) * Math.PI * 2 / 26, r0 = R(130, 90) * V.fx, r1 = R(520, 260) * V.fx, w = R(.034, .014); if (Math.sin(a) < -.62) return ''; const p = (r, t) => `${n1(cx + r * Math.cos(t))} ${n1(cy + r * Math.sin(t))}`; return `<path d="M${p(r0, a - w)}L${p(r1, a)}L${p(r0, a + w)}z" fill="${Math.cos(a) < 0 ? '#cfeaff' : '#ffdf9a'}" opacity="${n1(R(.9, .5))}"/>`; });
  const spark = (r, k, o) => `<path d="${rep(k * 2, i => { const a = i * Math.PI / k - Math.PI / 2, q = i % 2 ? r * .34 : r * (i % 4 ? .74 : 1); return `${i ? 'L' : 'M'}${n1(cx + q * Math.cos(a))} ${n1(cy + q * Math.sin(a))}`; })}z" ${o}/>`;
  const bits = rep(34, () => { const a = R(Math.PI * 2), r = R(330, 90) * V.fx, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a) * .8, L = x < cx, s = R(9, 4); return !clear(x, y, 8) ? '' : L ? `<path transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(R(90))})" d="M0-${n1(s)}l${n1(s * .45)} ${n1(s)}-${n1(s * .45)} ${n1(s)}-${n1(s * .45)}-${n1(s)}z" fill="#e6f6ff"/>` : `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(s * .55)}" fill="${R() > .5 ? '#ffb02e' : '#ffe08a'}"/>`; });
  const petal = rep(V.petals * 2, () => { const x = R(cx * .82), y = R(F + 20, V.ground - 260); return !clear(x, y, 14) ? '' : `<path transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(R(360))}) scale(${n1(R(1.900, .9))})" d="M0-8q8 4 5 12q-5 5-10 0q-3-8 5-12z" fill="${R() > .5 ? '#e11d48' : '#fb7185'}" opacity=".9"/>`; });
  const ember = rep(V.petals * 2, () => { const x = R(W, cx * 1.18), y = R(F, V.ground - 300), r = R(6, 2); return !clear(x, y, 14) ? '' : `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r * 2.4)}" fill="#ff8a1f" opacity=".22"/><circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="#ffc45a"/>`; });
  const snow = (n, a, b, o, blur) => `<g fill="#fff" opacity="${o}"${blur ? ` filter="url(#bl${id})"` : ''}>${rep(n, () => { const x = R(W), y = R(H), r = R(b, a); return !clear(x, y, r + 4) ? '' : `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}"/>`; })}</g>`;
  const rim = (nm, c1, dx, c2) => `<filter id="${nm}" x="-40%" y="-20%" width="180%" height="150%" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dx="${dx}" dy="1.400" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="r"/><feGaussianBlur in="r" stdDeviation=".55" result="r1"/><feFlood flood-color="${c1}"/><feComposite in2="r1" operator="in" result="c"/><feOffset in="SourceAlpha" dx="${-dx * 3}" dy="-2" result="p"/><feComposite in="SourceAlpha" in2="p" operator="out" result="q"/><feGaussianBlur in="q" stdDeviation="3" result="q1"/><feFlood flood-color="${c2}" flood-opacity=".22"/><feComposite in2="q1" operator="in" result="d"/><feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="d"/><feMergeNode in="c"/></feMerge><feComposite in="m" in2="SourceAlpha" operator="in"/></filter>`;
  const g = V.ground, M = V.moon;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="聖誕雪夜，洛倫與福德武器交鋒，梅拉、亞瑟、波波、安娜、喵丸在後方應援"><defs>
<linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset=".45" stop-color="#26246a"/><stop offset="1" stop-color="#6a4a9c"/></linearGradient>
<linearGradient id="cold${id}" x1="0" x2="1"><stop offset="0" stop-color="#1c7fd6" stop-opacity=".62"/><stop offset=".5" stop-color="#1c7fd6" stop-opacity="0"/></linearGradient>
<linearGradient id="warm${id}" x1="1" x2="0"><stop offset="0" stop-color="#e2501c" stop-opacity=".62"/><stop offset=".5" stop-color="#e2501c" stop-opacity="0"/></linearGradient>
<radialGradient id="gl${id}"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
<radialGradient id="hit${id}"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".55" stop-color="#ffc65a" stop-opacity=".4"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<radialGradient id="mo${id}"><stop offset="0" stop-color="#fffbe6"/><stop offset="1" stop-color="#ffe7a3"/></radialGradient>
<radialGradient id="vg${id}" cy=".55" r=".75"><stop offset=".62" stop-color="#070a22" stop-opacity="0"/><stop offset="1" stop-color="#070a22" stop-opacity=".62"/></radialGradient>
<linearGradient id="sn${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f8ff"/><stop offset="1" stop-color="#8fa9dd"/></linearGradient>
<linearGradient id="s2${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3d5f5"/><stop offset="1" stop-color="#7d93cd"/></linearGradient>
<filter id="bl${id}"><feGaussianBlur stdDeviation="3.500"/></filter><filter id="b2${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
${rim('rimL' + id, '#fff0c2', -1.5, '#1b2a7a')}${rim('rimR' + id, '#d9f1ff', -1.5, '#3b0a1e')}${rim('rimW' + id, '#fff3c4', 0, '#1b2a7a')}${rim('rimB' + id, '#dce9ff', 0, '#1d2460')}
</defs>
<rect width="${W}" height="${H}" fill="url(#sky${id})"/>${rep(V.stars, star)}
<g filter="url(#b2${id})" opacity=".5"><path d="M${-W * .1} ${g * .5}Q${W * .2} ${g * .2} ${W * .45} ${g * .42}T${W * 1.1} ${g * .3}v${g * .13}Q${W * .8} ${g * .5} ${W * .5} ${g * .55}T${-W * .1} ${g * .68}z" fill="#3ddbb0" opacity=".55"/></g>
<circle cx="${M[0]}" cy="${M[1]}" r="${M[2] * 2.3}" fill="url(#gl${id})" opacity=".6"/><circle cx="${M[0]}" cy="${M[1]}" r="${M[2]}" fill="url(#mo${id})"/><g fill="#f3d58a" opacity=".55"><circle cx="${M[0] - M[2] * .45}" cy="${M[1] - M[2] * .35}" r="${M[2] * .15}"/><circle cx="${M[0] + M[2] * .5}" cy="${M[1] - M[2] * .3}" r="${M[2] * .1}"/><circle cx="${M[0] + M[2] * .3}" cy="${M[1] - M[2] * .66}" r="${M[2] * .07}"/></g>
<path d="M0 ${g - 70}Q${W * .16} ${g - 190} ${W * .34} ${g - 90}T${W * .7} ${g - 110}T${W} ${g - 130}V${H}H0z" fill="#7f8fcb"/>
${castle(...V.castle)}${V.firs.map(f => fir(...f)).join('')}${bigTree(...V.tree)}
<rect width="${W}" height="${H}" fill="url(#cold${id})"/><rect width="${W}" height="${H}" fill="url(#warm${id})"/>
<path d="M0 ${g - 34}Q${W * .25} ${g - 74} ${W * .5} ${g - 40}T${W} ${g - 44}V${H}H0z" fill="url(#s2${id})"/>
${snow(V.snow, 2, 5, .7)}
${V.fans.map(fan).join('')}
<path d="M0 ${V.floor}Q${W * .22} ${V.floor - 46} ${W * .5} ${V.floor + 14}T${W} ${V.floor - 14}V${H}H0z" fill="url(#sn${id})"/><path d="M${W * .06} ${F + 60}q${W * .12}-16 ${W * .25} 0M${W * .62} ${F + 78}q${W * .14}-18 ${W * .28} 2M${W * .36} ${F + 118}q${W * .1}-12 ${W * .2} 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
<ellipse cx="${cx}" cy="${F + 12}" rx="${W * .4}" ry="60" fill="#ffd27a" opacity=".22" filter="url(#b2${id})"/>
${V.props.map(p => p[0] === 'g' ? gift(...p.slice(1)) : snowman(...p.slice(1))).join('')}
<g opacity=".9">${rays}</g><circle cx="${cx}" cy="${cy}" r="${330 * V.fx}" fill="url(#hit${id})" opacity=".7"/>
${put(A[0], rx, 1, 'rimR' + id, 1)}${put(B[0], lx, 0, 'rimL' + id, 1)}${put(A[1], rx, 1, 'rimW' + id)}${put(B[1], lx, 0, 'rimW' + id)}
<g transform="translate(0 0)"><circle cx="${cx}" cy="${cy}" r="${105 * V.fx}" fill="url(#hit${id})"/>${spark(74 * V.fx, 8, 'fill="#ffd84d" stroke="#fff" stroke-width="5" stroke-linejoin="round"')}${spark(40 * V.fx, 8, 'fill="#fff"')}</g>${bits}
${petal}${ember}
<rect width="${W}" height="${H}" fill="url(#vg${id})"/>
${snow(V.near, 7, 15, .5, 1)}${snow(V.snow * .5, 3, 6, .85)}
</svg>`;
}

const LAY = {
  portrait: { id: 'P', W: 1080, H: 1920, ground: 960, floor: 1130, moon: [540, 500, 165], lead: [238, 842, 1610, 4.75], tilt: 27, fx: 1, stars: 110, snow: 70, near: 16, petals: 12, castle: [175, 880, 1.75], tree: [900, 890, 1.75], firs: [[40, 900, 1.2, '#2f3f7c', .8], [330, 890, .95, '#34457f', .8], [742, 885, .85, '#4a3f78', .8], [1052, 910, 1.1, '#5a3a68', .8]],
    fans: [['h7', 'surprised', 'win', 540, 950, 2.4], ['h1', 'brave', 'win', 335, 965, 2.5, 'rose'], ['h2', 'smug', 'idle', 742, 965, 2.5], ['h0', 'happy', 'win', 135, 1000, 2.6, 'rose'], ['h4', 'happy', 'win', 938, 1000, 2.6, 'flame']],
    props: [['s', 88, 1240, 1.15], ['g', 24, 1760, 120, 100, '#16a34a', '#ffd84d'], ['g', 128, 1800, 92, 84, '#2563eb', '#fff'], ['g', 928, 1765, 122, 104, '#f8fafc', '#dc2626'], ['g', 850, 1806, 90, 78, '#7c3aed', '#ffd84d']] },
  landscape: { id: 'L', W: 1920, H: 1080, ground: 640, floor: 800, moon: [960, 270, 150], lead: [625, 1295, 1000, 5], tilt: 29, fx: 1, stars: 120, snow: 80, near: 18, petals: 13, castle: [330, 590, 1.75], tree: [1600, 600, 1.8], firs: [[60, 610, 1.3, '#2f3f7c', .8], [560, 580, 1, '#34457f', .8], [700, 575, .75, '#3b4a86', .8], [1240, 575, .8, '#4a3f78', .8], [1380, 585, 1, '#523c72', .8], [1850, 620, 1.35, '#5a3a68', .8]],
    fans: [['h7', 'surprised', 'win', 960, 596, 2.2], ['h1', 'brave', 'win', 385, 740, 2.8, 'rose'], ['h2', 'smug', 'idle', 1530, 740, 2.8], ['h0', 'happy', 'win', 165, 790, 3, 'rose'], ['h4', 'happy', 'win', 1745, 790, 3, 'flame']],
    props: [['s', 62, 925, 1.1], ['g', 60, 1040, 120, 100, '#16a34a', '#ffd84d'], ['g', 172, 1056, 92, 84, '#2563eb', '#fff'], ['g', 1730, 1036, 126, 106, '#f8fafc', '#dc2626'], ['g', 1640, 1056, 92, 80, '#7c3aed', '#ffd84d']] }
};

(async () => {
  const b = await chromium.launch(), only = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
  for (const [name, V] of Object.entries(LAY)) {
    if (only && only !== name) continue;
    const mk = async dpr => { const p = await b.newPage({ viewport: { width: V.W, height: V.H }, deviceScaleFactor: dpr }); await p.setContent('<body style="margin:0"></body>'); for (const f of ['hero-art.js', 'hero-poses.js', 'hero-expr.js', 'xmas-skins.js']) await p.addScriptTag({ path: path.join(ROOT, f) }); const svg = await p.evaluate(`(${scene})(${JSON.stringify(V)})`); await p.evaluate(s => { document.body.innerHTML = s; document.body.firstChild.style.display = 'block'; }, svg); return [p, svg]; };
    const f = path.join(OUT, 'showdown-' + name), [p, svg] = await mk(1);
    await p.screenshot({ path: f + '.jpg', type: 'jpeg', quality: 90 }); fs.writeFileSync(f + '.svg', svg.replace(/\n\s*/g, '\n'));
    const [q] = await mk(2); await q.screenshot({ path: f + '@2x.jpg', type: 'jpeg', quality: 92 }); await p.close(); await q.close();
  }
  await b.close();
})();
