/* 詞窮必敗・農曆新年主題（2027 羊年）＋2 套新年永久造型草稿。要先載入 theme-core.js；造型另外需要 hero-art.js、hero-poses.js。
   - 背景：HX_THEME.on('cny')
   - 造型：HX_CNYSKIN('cny_h8'|'cny_h5', state)，state 同 HX_POSE（idle／attack／hurt／win／lose） */
(function () {
'use strict';
if (window.HX_THEME) {
const { land, at, rep } = HX_THEME.kit;
const lantern = (s = '福', b = '') => `<g class="sway ${b}"><path d="M0-22v8" stroke="#fbbf24" stroke-width="1.6"/><rect x="-7" y="-16" width="14" height="4" rx="1.5" fill="#fbbf24"/><ellipse rx="17" ry="13" fill="#dc2626"/><path d="M-9-11q-6 11 0 22M9-11q6 11 0 22M0-13v26" stroke="#f87171" stroke-width="1.2" fill="none"/><circle r="7.5" fill="#fde68a"/><text y="3.8" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b" font-family="'Noto Sans TC',sans-serif">${s}</text><rect x="-7" y="12" width="14" height="4" rx="1.5" fill="#fbbf24"/><path d="M-3 16v9M0 16v11M3 16v9" stroke="#fbbf24" stroke-width="1.6"/></g>`;
const goat = (scarf) => `<ellipse cx="0" cy="30" rx="30" ry="5" fill="#000" opacity=".25"/><path d="M-13 12v16M-5 14v15M8 14v15M15 12v16" stroke="#5b4636" stroke-width="5" stroke-linecap="round"/><g fill="#fffaf0"><circle cx="-14" cy="4" r="10"/><circle cx="-4" cy="-3" r="11"/><circle cx="8" cy="-2" r="11"/><circle cx="15" cy="6" r="10"/><ellipse cy="8" rx="20" ry="11"/></g><path d="M-22 0q-6-4-7 2q3 4 8 3z" fill="#fffaf0"/><path d="M12-8q8 8 18 2" stroke="${scarf}" stroke-width="7" stroke-linecap="round" fill="none"/><ellipse cx="22" cy="-16" rx="11" ry="12" fill="#f7dcc0"/><g fill="#fffaf0"><circle cx="16" cy="-26" r="5"/><circle cx="23" cy="-28" r="5.5"/></g><path d="M12-22q-9-4-9 5q1 6 6 4M30-24q8-4 9 4q-1 6-6 4" stroke="#d99a0b" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="20" cy="-16" rx="1.8" ry="2.4" fill="#2a1a12"/><ellipse cx="28" cy="-16" rx="1.8" ry="2.4" fill="#2a1a12"/><circle cx="17" cy="-11" r="2.4" fill="#ff8a80" opacity=".6"/><circle cx="31" cy="-11" r="2.4" fill="#ff8a80" opacity=".6"/><path d="M22-10q2 2 4 0" stroke="#7a3b1f" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
const ingot = '<path d="M-14-3q3 11 14 11t14-11q-5 4-8 1q-2-7-6-7t-6 7q-3 3-8-1z" fill="#fbbf24" stroke="#a16207" stroke-width="1.4"/><ellipse cy="-4" rx="5" ry="3.4" fill="#fef08a"/>';
const tree = `<ellipse cy="36" rx="22" ry="4" fill="#000" opacity=".25"/><path d="M-13 14h26l-4 22h-18z" fill="#b91c1c" stroke="#fbbf24" stroke-width="1.6"/><rect x="-7" y="19" width="14" height="12" rx="2" fill="#fbbf24"/><text x="0" y="29" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b" font-family="'Noto Sans TC',sans-serif">吉</text><g fill="#1f7a3f"><circle cx="-9" cy="4" r="12"/><circle cx="10" cy="4" r="12"/><circle cy="-8" r="14"/><circle cy="-22" r="9"/></g><g fill="#fb923c">${[[-12, 2], [2, 6], [13, 3], [-5, -9], [8, -10], [0, -22], [-14, 11], [15, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4"/>`).join('')}</g>`;
const firework = (c, b = '') => `<g class="tw ${b}" stroke="${c}" stroke-width="2" stroke-linecap="round">${rep(10, i => `<path transform="rotate(${i * 36})" d="M0-9v-${i % 2 ? 9 : 15}"/>`)}</g><circle r="2.5" fill="${c}"/>`;
const cloud = c => `<path d="M-26 6h50q8-1 7-8t-10-6q-2-9-12-8q-8 1-9 8q-5-4-11-1t-4 8q-9-1-11 7z" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round"/>`;
/* 牌樓：站在主角後面；柱子拉開，不會被名字牌蓋住 */
const roof = (w, y, h) => `<path d="M${200 - w - 12} ${y}q14-2 20-${h}h${2 * w - 16}q6 ${h - 2} 20 ${h}z" fill="#7a1420"/><path d="M${200 - w - 14} ${y}q-3-6-9-7q8 10 14 10H${200 + w + 12}q8-1 15-10q-6 1-9 7z" fill="#fbbf24"/><path d="M${200 - w + 8} ${y - h}h${2 * w - 16}" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>`;
const scene = `<g fill="#6d1220" opacity=".9">${land(236, 'Q60 180 120 222T250 214T400 232', 236, '#6d1220')}</g>
${at(60, 118, .9, firework('#fde047'))}${at(338, 100, 1.1, firework('#fda4af', 'b'))}${at(300, 158, .6, firework('#fdba74'))}
<g fill="#48101c"><path d="M-10 262v-34h14l-6-6h50l-6 6h12v34zM346 262v-30h12l-6-6h50l-6 6h20v30z"/><path d="M-14 230q20-3 26-15h20q6 12 26 15zM342 234q20-3 26-15h20q6 12 26 15z"/></g><g fill="#fde047" opacity=".85"><rect x="8" y="238" width="8" height="10"/><rect x="28" y="238" width="8" height="10"/><rect x="366" y="242" width="8" height="10"/><rect x="384" y="242" width="8" height="10"/></g>
${land(262, 'Q200 250 400 262', 262, '#8a1c22')}
<g transform="translate(0 -18)"><rect x="112" y="150" width="13" height="156" fill="#c2222c"/><rect x="275" y="150" width="13" height="156" fill="#c2222c"/><path d="M115 150v156M278 150v156" stroke="#ef4444" stroke-width="2"/><path d="M108 298h21v12h-21zM271 298h21v12h-21z" fill="#d9c3a0"/><rect x="100" y="162" width="200" height="16" fill="#1e5b63"/><path d="M104 170h192" stroke="#fbbf24" stroke-width="2" stroke-dasharray="8 5"/>${roof(100, 150, 18)}${roof(56, 134, 20)}<rect x="160" y="138" width="80" height="26" rx="2" fill="#1f2f63" stroke="#fbbf24" stroke-width="2.4"/><text x="200" y="157" text-anchor="middle" font-size="17" font-weight="800" fill="#fde68a" letter-spacing="3" font-family="'Noto Sans TC',sans-serif">新春大吉</text></g>
${land(290, 'Q200 280 400 290', 290, '#6b1420')}<ellipse cx="200" cy="302" rx="92" ry="17" fill="#a3262c" stroke="#fbbf24" stroke-width="2"/><ellipse cx="200" cy="302" rx="78" ry="12" fill="none" stroke="#fbbf24" stroke-width="1" opacity=".7"/>
${land(400, 'Q200 384 400 400', 400, '#571019')}<g opacity=".38">${at(60, 380, 1, cloud('#fbbf24'))}${at(340, 392, 1, cloud('#fbbf24'))}${at(200, 440, 1.1, cloud('#fbbf24'))}</g>
${at(26, 320, .95, tree)}${at(374, 320, .95, tree)}
${at(92, 512, 1.15, goat('#dc2626'))}${at(312, 520, -1, `<g transform="scale(1.05 -1.05)">${goat('#f59e0b')}</g>`)}
<ellipse cx="204" cy="552" rx="46" ry="6" fill="#000" opacity=".25"/>${at(186, 544, 1.1, ingot)}${at(222, 544, 1.1, ingot)}${at(204, 530, 1.2, ingot)}
<g opacity=".3">${at(60, 612, 1.2, cloud('#fbbf24'))}${at(330, 640, 1.2, cloud('#fbbf24'))}</g>`;
HX_THEME.add('cny', {
  name: '農曆新年', icon: '🧧', when: '2027/1/28～2/20（初一 2/6，元宵 2/20）',
  season: d => { d = d || new Date(); return d.getFullYear() === 2027 && d >= new Date(2027, 0, 28) && d < new Date(2027, 1, 21); },
  orb: '<circle cx="50" cy="50" r="49" fill="#ffe9a8" opacity=".16"/><circle cx="50" cy="50" r="40" fill="#ffe9a8" opacity=".2"/><circle cx="50" cy="50" r="32" fill="#fff1c2"/><g fill="#f3d58a" opacity=".6"><circle cx="40" cy="42" r="6"/><circle cx="61" cy="58" r="8"/><circle cx="58" cy="34" r="3.5"/></g>',
  scene,
  hang: (w, n) => `<path d="M0 6${rep(n, i => `Q${(i + .5) * w / n} 22 ${(i + 1) * w / n} 6`)}" stroke="#7a4a12" stroke-width="2" fill="none"/>${rep(n, i => at((i + .5) * w / n, 36, .92, lantern('福春羊吉'[i % 4], i % 2 ? 'b' : '')))}`,
  fall: { n: 14, sec: 13, size: 12, art: ['<circle r="6" fill="#fbbf24" stroke="#a16207"/><rect x="-2" y="-2" width="4" height="4" fill="#a16207"/>', '<path d="M-6-3L5-5L6 3L-5 5z" fill="#ef4444"/>', '<path d="M-5 0q5-7 10 0q-5 6-10 0z" fill="#fda4af"/>'] }
});
}

/* ---------- 新年永久造型草稿（動作、盾牌、表情全部共用 hero-poses.js） ---------- */
if (!window.HX_POSE) return;
const K = HX_POSE.kit, G = '#fbbf24', D = '#92400e';
const SKINS = {
  /* 財神國王：官帽＋長鬚＋金元寶紅袍，手拿玉如意 */
  cny_h8: { hk: 'h8', name: '亞歷山大・財神駕到', ov: { c1: '#b3121d', c2: '#ef4444', hair: '#2a1a12', cape: '#7a0d16', em: G, acc: '' }, meta: { a: 4, atk: 'cast', fx: 'gold', em: 'gold', my: 67 },
    mod(p) {
      p.back = p.back + `<path d="M36 122q24 8 48 0" stroke="${G}" stroke-width="3" fill="none"/>`;
      p.torso += `<path d="M39 76q21-10 42 0l-5 8q-16-6-32 0z" fill="${G}" stroke="${D}" stroke-width="1"/><circle cx="60" cy="92" r="8.5" fill="#7a0d16" stroke="${G}" stroke-width="2"/><path d="M53.5 91q1.5 5 6.5 5t6.5-5q-2.5 2-4 .5q-1-3-2.5-3t-2.5 3q-1.5 1.5-4-.5z" fill="${G}"/><path d="M35 107q25 9 50 0" stroke="${G}" stroke-width="3.4" fill="none"/>`;
      p.acc = `<path d="M44 60q8-5 16 0q8-5 16 0q-7 6-16 1.500q-9 4.5-16-1.500z" fill="#2a1a12"/><path d="M53 74q7 5 14 0q1 14-7 25q-8-11-7-25z" fill="#2a1a12"/><path d="M36 60q-3 12 0 22M84 60q3 12 0 22" stroke="#2a1a12" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M32 27q-12-8-18 0q5 8 18 6zM88 27q12-8 18 0q-5 8-18 6z" fill="#b3121d" stroke="${G}" stroke-width="2"/><path d="M36 26V14q0-9 24-10q24 1 24 10v12z" fill="#b3121d" stroke="${D}" stroke-width="1"/><path d="M42 12q18-7 36 0" stroke="${G}" stroke-width="2" fill="none"/><rect x="31" y="24" width="58" height="9" rx="4" fill="${G}" stroke="${D}" stroke-width="1.2"/><circle cx="60" cy="19" r="6" fill="#22a06b" stroke="${G}" stroke-width="2"/><circle cx="58.5" cy="17.5" r="1.6" fill="#fff" opacity=".8"/>`;
      p.wpn = `<path d="M94 108Q90 78 98 46" stroke="#0f766e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M94 108Q90 78 98 46" stroke="#5eead4" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M84 40q-2-12 9-12q2-8 10-6q8 2 6 9q7 4 2 11q-5 6-13 3q-10 4-14-5z" fill="#2dd4bf" stroke="#0f766e" stroke-width="1.8"/><circle cx="98" cy="35" r="4" fill="${G}" stroke="${D}"/><path d="M94 104l-5 12M94 104l3 13" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>`;
    } },
  /* 愛子・小羊新春：雙包頭＋羊角髮飾＋紅旗袍，手拿糖葫蘆 */
  cny_h5: { hk: 'h5', name: '愛子・小羊賀歲', ov: { c1: '#c8102e', c2: '#ff6b7a', em: G, acc: '', long: 0, skirt: 1, nocape: 1 }, meta: { a: 6, atk: 'cast', fx: 'petals', em: 'sakura' },
    mod(p) {
      p.torso += `<path d="M60 72q-4 12 8 16t12 14" stroke="${G}" stroke-width="2" fill="none"/><circle cx="67" cy="87" r="2.2" fill="${G}"/><path d="M38 73l10-5 12 7 12-7 10 5-5 8-17-5-17 5z" fill="#fff7ed" stroke="#e7d9c4" stroke-width="1.2"/>${K.flower(47, 92, .8, '#fde68a', '#b45309')}`;
      p.legs += `<path d="M31 116q29 5 58 0" stroke="#fff7ed" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
      const bun = (x, f) => `<circle cx="${x}" cy="20" r="11" fill="#2a1a12"/><path d="M${x - 7} 16q7-6 14 0" stroke="#5a3824" stroke-width="1.6" fill="none"/><g transform="translate(${x + f * 3} 27) scale(${f} 1)"><path d="M0-3q11-9 14 1q0 9-8 7" stroke="${D}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M0-3q11-9 14 1q0 9-8 7" stroke="#fcd34d" stroke-width="3.8" fill="none" stroke-linecap="round"/></g><path d="M${x} 29l-6 12M${x} 29l5 12" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="29" r="3.4" fill="#dc2626" stroke="${G}"/>`;
      p.acc = bun(35, -1) + bun(85, 1) + K.flower(60, 22, .9, '#fda4af', '#fbbf24');
      p.wpn = `<path d="M94 112L98 28" stroke="#c08a4a" stroke-width="3.2" stroke-linecap="round"/>${[[98, 34], [97.4, 47], [96.8, 60], [96, 73]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.6" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/><path d="M${x - 4} ${y - 2}q1-4 5-3.5" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".9"/>`).join('')}`;
    } }
};
window.HX_CNYSKIN = function (id, state) { const s = SKINS[id]; if (!s) return ''; try { return HX_POSE.build(null, s.hk, state, s); } catch (e) { console.warn('HX_CNYSKIN', e); return ''; } };
window.HX_CNYSKIN.skins = SKINS;
})();
