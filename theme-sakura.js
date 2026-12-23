/* 詞窮必敗・春季櫻花主題（日文版也適用：HX_THEME.mount(方框, 'sakura')）。要先載入 theme-core.js。用法：HX_THEME.on('sakura') */
(function () {
'use strict';
if (!window.HX_THEME) return;
const { land, at, rep } = HX_THEME.kit;
const blossom = (s = 1, c = '#ffb3cc', d = '#e0487f') => `<g transform="scale(${s})">${rep(5, i => `<path transform="rotate(${i * 72})" d="M0-1q-6-5-3-11l3 2.5 3-2.500q3 6-3 11z" fill="${c}"/>`)}<circle r="2" fill="${d}"/></g>`;
const petal = '<path d="M0-8q8 5 5 12l-5 4-5-4q-3-7 5-12z" fill="#ff9dbd"/>';
/* 櫻花樹：樹幹＋三層花團 */
const tree = `<path d="M-7 96q3-40-2-70h12q-1 40 6 70z" fill="#6b4230"/><path d="M0 50q-14-10-22-26M2 44q12-8 20-24" stroke="#6b4230" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#f78fb3"><circle cx="-34" cy="14" r="24"/><circle cx="34" cy="12" r="25"/><circle cx="0" cy="22" r="22"/></g><g fill="#ffb3cc"><circle cx="-22" cy="-6" r="28"/><circle cx="22" cy="-8" r="29"/><circle cx="0" cy="-26" r="26"/></g><g fill="#ffd3e0"><circle cx="-14" cy="-22" r="15"/><circle cx="18" cy="-24" r="14"/><circle cx="-36" cy="4" r="10"/></g><g>${[[-30, -4], [-8, -34], [14, -10], [34, 8], [-14, 10], [26, -28]].map(([x, y]) => at(x, y, 1, blossom(.62, '#fff', '#f472a0'))).join('')}</g>`;
const toro = `<ellipse cy="34" rx="16" ry="4" fill="#7c3a55" opacity=".25"/><path d="M-13 34h26l-4-7h-18z" fill="#8d8f9e"/><rect x="-4" y="4" width="8" height="24" fill="#a7a9b7"/><path d="M-13 5h26l-3-5h-20z" fill="#8d8f9e"/><rect x="-9" y="-14" width="18" height="14" fill="#a7a9b7"/><rect x="-5.5" y="-11" width="11" height="9" rx="1" fill="#ffe08a"/><path d="M-18-13q12-3 18-13q6 10 18 13z" fill="#7b7d8d"/><circle cy="-27" r="3" fill="#7b7d8d"/>`;
const dango = `<path d="M-26 0H30" stroke="#c08a4a" stroke-width="3" stroke-linecap="round"/><circle cx="-14" r="8.5" fill="#f9a8c4"/><circle cx="1" r="8.5" fill="#fffaf0"/><circle cx="16" r="8.5" fill="#a3cf7a"/>`;
const scene = `${land(236, 'Q90 224 200 236T400 232', 232, '#c9d8f2')}
<path d="M64 238L166 122q6-6 14 0q8-4 20-4t20 4q8-6 14 0L336 238z" fill="#8ea6d8"/><path d="M129 164L166 122q6-6 14 0q8-4 20-4t20 4q8-6 14 0L271 164q-12 8-20-3q-10 14-22 1q-12 16-28 0q-14 15-26 0q-10 11-22 2q-10 8-24 0z" fill="#fff"/>
${land(244, 'Q60 226 130 242T270 240T400 238', 238, '#e7a9c2')}${land(262, 'Q100 246 200 260T400 256', 256, '#f3bfd2')}
<path d="M-3000 270H3400v26H-3000z" fill="#9cc7ea"/><g stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75"><path d="M20 280h34M84 288h22M296 282h30M352 290h28"/></g>
<g fill="#d8442f"><path d="M128 168h9l5 124h-14zM263 168h9l0 124h-14z"/><rect x="118" y="182" width="164" height="10"/><path d="M100 150q100 14 200 0l4 9q-104 16-208 0z"/></g><path d="M96 142q104 18 208 0l2 9q-106 16-212 0z" fill="#3a2a3a"/><rect x="190" y="162" width="20" height="24" rx="2" fill="#3a2a3a" stroke="#fbbf24" stroke-width="1.6"/><path d="M127 284h16v9h-16zM257 284h16v9h-16z" fill="#3a2a3a"/>
${land(292, 'Q200 280 400 292', 292, '#f7cbd9')}<ellipse cx="200" cy="302" rx="92" ry="17" fill="#fbe3ea"/><path d="M150 312Q120 420 60 720H340Q280 420 250 312z" fill="#fdeef2" opacity=".75"/>
${at(8, 214, 1.05, tree)}${at(392, 212, 1.05, tree)}
${land(560, 'Q200 540 400 560', 560, '#f3b6ca')}<path d="M168 330q-14 120-60 390h-20q50-250 60-390z" fill="#fff" opacity=".18"/>
${at(48, 352, 1, toro)}${at(352, 352, 1, toro)}
<g>${rep(34, i => `<path transform="translate(${(i * 83 + 11) % 400} ${330 + (i * 59) % 360}) rotate(${i * 47})" d="M-5 0q5-6 10 0q-5 5-10 0z" fill="${i % 3 ? '#f78fb3' : '#fff'}" opacity=".85"/>`)}</g>
<g transform="translate(104 520)"><path d="M-54 26L-38-14H48L62 26z" fill="#d1344e"/><path d="M-50 18H60M-44 4H54M-39-9H50" stroke="#fff" stroke-width="2" opacity=".55"/><ellipse cx="0" cy="9" rx="33" ry="9" fill="#fffaf0" stroke="#d9c3a0" stroke-width="1.5"/>${at(-2, 2, .8, dango)}${at(0, 11, .8, dango)}</g>
<g transform="translate(318 528)"><ellipse cy="22" rx="30" ry="5" fill="#7c3a55" opacity=".25"/><path d="M-20-8h34v20q0 9-9 9h-16q-9 0-9-9z" fill="#5b8c5a"/><ellipse cx="-3" cy="-8" rx="17" ry="4.5" fill="#d6e8a0"/><path d="M14-4q12 0 10 10q-2 7-11 7" stroke="#5b8c5a" stroke-width="4" fill="none"/>${at(-3, 5, 1, blossom(.7))}<path class="tw" d="M-9-17q-4-5 0-10M3-17q-4-5 0-10" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
HX_THEME.add('sakura', {
  name: '春季櫻花', icon: '🌸', when: '2027/3/15～4/15',
  season: d => { d = d || new Date(); const n = (d.getMonth() + 1) * 100 + d.getDate(); return n >= 315 && n <= 415; },
  orb: '<circle cx="50" cy="50" r="49" fill="#fff" opacity=".25"/><circle cx="50" cy="50" r="40" fill="#fff" opacity=".35"/><circle cx="50" cy="50" r="30" fill="#fff6d6"/>',
  scene,
  /* 上方花枝：從左右兩邊伸進來，中間留空 */
  hang: (w) => { const br = `<path d="M-6 2Q40 10 74 8T132 22M60 9q14 14 34 18M28 7q8 16 22 22" stroke="#6b4230" stroke-width="4" fill="none" stroke-linecap="round"/>${[[14, 8, 1.1], [34, 18, .9], [50, 30, 1], [62, 10, 1], [78, 22, .9], [95, 28, 1.1], [104, 13, .85], [120, 20, 1], [134, 25, .8], [84, 6, .8], [44, 6, .8]].map(([x, y, s], i) => at(x, y, 1, blossom(s, i % 3 ? '#ffb3cc' : '#ffd9e5')))}`.replace(/>,</g, '><'); return `<g>${br}</g><g transform="translate(${w} 0) scale(-1 1)">${br}</g>`; },
  fall: { n: 18, sec: 11, size: 11, art: [petal, petal.replace('#ff9dbd', '#ffc4d8'), petal.replace('#ff9dbd', '#f772a0')] }
});
})();
