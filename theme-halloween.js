/* 詞窮必敗・萬聖節南瓜夜主題。要先載入 theme-core.js。用法：HX_THEME.on('halloween') */
(function () {
'use strict';
if (!window.HX_THEME) return;
const { land, at, rep } = HX_THEME.kit;
const pumpkin = (f = 0) => `<ellipse cy="19" rx="26" ry="4.5" fill="#000" opacity=".35"/><path d="M-2-15q-1-9 6-12l3 4q-4 3-4 9z" fill="#4d7c2a"/><ellipse cx="-13" rx="12" ry="17" fill="#e8650f"/><ellipse cx="13" rx="12" ry="17" fill="#e8650f"/><ellipse cx="-6" rx="11" ry="18" fill="#f97f1e"/><ellipse cx="6" rx="11" ry="18" fill="#f97f1e"/><ellipse rx="7" ry="18" fill="#ff9838"/><g class="tw" fill="#ffe45c">${f ? '<circle cx="-8" cy="-4" r="4"/><circle cx="8" cy="-4" r="4"/><path d="M-12 5h24q-3 9-12 9t-12-9zM-4 5v4h4v-4z"/>' : '<path d="M-14-1l7-8 5 8zM14-1l-7-8-5 8zM-3 4l3-4 3 4zM-14 5q14 7 28 0l-4 7-4-2-3 4-3-4-3 4-3-4-4 2z"/>'}</g>`;
const bat = '<path d="M0-3q2-5 4-6v5q8-9 20-5q-7 3-7 10q-5-4-9 1q-4-2-8 5q-4-7-8-5q-4-5-9-1q0-7-7-10q12-4 20 5v-5q2 1 4 6z" fill="#1c0f33"/>';
const ghost = '<path d="M-17 22V-4q0-20 17-20t17 20v26q-4-6-8.5 0q-4.5-6-8.5 0q-4-6-8.5 0q-4.5-6-8.5 0z" fill="#f4f0ff" opacity=".94"/><ellipse cx="-6" cy="-6" rx="2.8" ry="4" fill="#2a1a4a"/><ellipse cx="6" cy="-6" rx="2.8" ry="4" fill="#2a1a4a"/><ellipse cy="4" rx="3.2" ry="4" fill="#2a1a4a"/><circle cx="-11" cy="0" r="2.6" fill="#ff9db5" opacity=".7"/><circle cx="11" cy="0" r="2.6" fill="#ff9db5" opacity=".7"/>';
const deadTree = '<path d="M-7 110Q0 66-6 34Q-12 18-28 8M-3 52Q14 42 18 18Q20 4 32-6M-5 40Q0 18-6-12M-22 12q-3-10-12-13M17 22q12-2 18-10M-6 6q8-6 9-17" stroke="#140a26" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-14 112q8-12 7-30h8q0 20 11 30z" fill="#140a26"/>';
const tomb = t => `<ellipse cy="22" rx="22" ry="4" fill="#000" opacity=".35"/><path d="M-16 22V-8q0-15 16-15t16 15v30z" fill="#7a7396"/><path d="M-12 22V-7q0-12 12-12" stroke="#9d96ba" stroke-width="2.5" fill="none"/><text y="3" text-anchor="middle" font-size="10" font-weight="800" fill="#2f2850" font-family="Georgia,serif">${t}</text>`;
const cat = '<ellipse cx="2" cy="25" rx="22" ry="4" fill="#000" opacity=".35"/><path d="M14 20q18 2 15-16q-1-8 5-10" stroke="#120a20" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M-10 24q-3-24 9-27q15 2 14 27z" fill="#120a20"/><circle cx="-2" cy="-10" r="12.5" fill="#120a20"/><path d="M-13-14l-1-13 10 6zM9-14l1-13-10 6z" fill="#120a20"/><ellipse cx="-6.5" cy="-11" rx="3" ry="3.6" fill="#c8f04a"/><ellipse cx="3" cy="-11" rx="3" ry="3.6" fill="#c8f04a"/><path d="M-6.5-14v6M3-14v6" stroke="#120a20" stroke-width="1.5"/><path d="M-9 1q7 4 14 0" stroke="#f97f1e" stroke-width="3" fill="none"/><circle cx="-2" cy="4" r="2.4" fill="#ffe45c"/>';
const W = '#ffb732';
const scene = `${land(240, 'Q70 206 150 232T290 224T400 230', 230, '#3a2166')}
<g fill="#21103f"><path d="M118 292V196h26v-22h20v16h16v-34h40v34h16v-16h20v22h26v96z"/><path d="M112 198l19-40 19 40zM250 198l19-40 19 40zM140 176l14-30 14 30zM232 176l14-30 14 30zM174 160l26-56 26 56z"/><path d="M200 106v-14l13 5-13 5"/></g><path d="M200 106v-14l13 5-13 5" fill="#f97f1e"/>
<g class="tw" fill="${W}"><path d="M125 226v-10q0-6 6-6t6 6v10zM263 226v-10q0-6 6-6t6 6v10zM194 146v-9q0-6 6-6t6 6v9z"/></g><g class="tw b" fill="${W}"><path d="M150 206v-9q0-5 5-5t5 5v9zM240 206v-9q0-5 5-5t5 5v9z"/></g>
${land(288, 'Q200 268 400 288', 288, '#2c1850')}<ellipse cx="200" cy="302" rx="92" ry="16" fill="#46297a"/><path d="M156 312Q130 420 70 720H330Q270 420 244 312z" fill="#46297a" opacity=".55"/>
${at(26, 188, 1, deadTree)}${at(374, 186, -1, `<g transform="scale(1 -1)">${deadTree}</g>`)}
${land(420, 'Q120 402 240 422T400 414', 414, '#24123f', ' opacity=".55"')}${land(600, 'Q160 584 300 602T400 598', 598, '#1a0c30')}
${at(44, 330, .85, pumpkin(1))}${at(358, 332, .9, pumpkin())}
${at(64, 440, .95, tomb('R.I.P.'))}${at(346, 446, .95, tomb('ZZZ'))}
<g class="swim">${at(98, 412, .7, ghost)}</g>
${at(82, 540, 1.35, pumpkin())}${at(128, 556, .85, pumpkin(1))}${at(312, 540, 1.15, cat)}${at(356, 560, .85, pumpkin())}
<g fill="#7fbf4a" opacity=".5">${rep(12, i => `<path d="M${(i * 67 + 20) % 400} ${470 + (i * 41) % 180}q2-8 4 0q2-6 5 0z"/>`)}</g>`;
HX_THEME.add('halloween', {
  name: '萬聖南瓜夜', icon: '🎃', when: '2027/10/15～11/1',
  season: d => { d = d || new Date(); const n = (d.getMonth() + 1) * 100 + d.getDate(); return n >= 1015 && n <= 1101; },
  orb: `<circle cx="50" cy="50" r="49" fill="#ffb347" opacity=".16"/><circle cx="50" cy="50" r="41" fill="#ffb347" opacity=".22"/><circle cx="50" cy="50" r="33" fill="#ffd98a"/><g fill="#eeb85a" opacity=".7"><circle cx="38" cy="42" r="6"/><circle cx="60" cy="60" r="8"/><circle cx="62" cy="36" r="4"/></g>${at(42, 60, .62, bat)}${at(66, 44, .45, bat)}`,
  scene,
  hang: (w, n) => `<path d="M0 6${rep(n, i => `Q${(i + .5) * w / n} 22 ${(i + 1) * w / n} 6`)}" stroke="#120a20" stroke-width="2.2" fill="none"/>${rep(n, i => at((i + .5) * w / n, i % 2 ? 26 : 38, 1, `<g class="sway ${i % 2 ? 'b' : ''}">${i % 2 ? `<path d="M0-12v8" stroke="#120a20" stroke-width="2"/>${bat}` : `<path d="M2-24v8" stroke="#120a20" stroke-width="2"/><g transform="scale(.78)">${pumpkin(i % 4 ? 1 : 0).replace(/<ellipse cy="19"[^>]*>/, '')}</g>`}</g>`))}`,
  fall: { n: 12, sec: 14, size: 14, art: ['<path d="M-7 2q1-9 8-9q6 5 3 11q-6 4-11-2z" fill="#f97f1e"/>', '<path d="M-7 0q6-8 14 0q-7 6-14 0z" fill="#d9480f"/>', '<path d="M-6-4l6 2 6-4-3 7 2 5-6-2-5 3 2-6z" fill="#b45309"/>'] }
});
})();
