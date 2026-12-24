/* 詞窮必敗・造型拉霸機（抽獎頁的「👗 造型拉霸」分頁）
   - 只會抽到史詩、稀有造型的碎片或整套；傳說／期間限定不在這裡（稀有度表 SKRAR、合成片數 SKNEED 在 index.html）
   - 存檔都在 st.gacha：sf＝{造型代號:碎片數}、sw＝目標造型、slot＝{soft,hard} 保底計數；擁有的造型寫進 st.own.s。不需要 SQL
   - 畫面外框、抽獎券、跳過動畫、結果彈窗都沿用 gacha.js；要在 gacha.js 後面載入
   - 專屬造型要先擁有那隻角色，碎片才會掉，抽到就一定穿得上 */
(function () {
'use strict';
const CFG = {
  dia: 30,                                   // 一抽的鑽石價（跟抽獎券 💎30 一張相同）；抽獎券是 1 張一抽
  items: [                                   // 機率（%），加總＝100
    { id: 'E', rar: 'epic', full: 1, pct: 1, name: '史詩造型・整套' },
    { id: 'R', rar: 'rare', full: 1, pct: 2, name: '稀有造型・整套' },
    { id: 'e5', rar: 'epic', n: 5, pct: 7, name: '史詩造型碎片 ×5' },
    { id: 'e2', rar: 'epic', n: 2, pct: 20, name: '史詩造型碎片 ×2' },
    { id: 'r3', rar: 'rare', n: 3, pct: 20, name: '稀有造型碎片 ×3' },
    { id: 'r1', rar: 'rare', n: 1, pct: 50, name: '稀有造型碎片 ×1' }],
  soft: 10, hard: 60,                        // 小保底：10 抽內至少 1 個史詩獎；大保底：60 抽內至少 1 套整套造型
  wish: .5,                                  // 掉同稀有度的碎片時，有一半機率給目標造型
  dup: { rare: 6, epic: 12 },                // 抽到已擁有的整套 → 轉成同稀有度碎片
  back: { rare: 5, epic: 10 }                // 沒有地方放的碎片，每片換成鑽石
};
const A = () => window.HX_GAPI, K = () => A().skin, C = () => window.HX_GACHA && HX_GACHA.core, $ = i => document.getElementById(i);
const RN = { rare: '稀有', epic: '史詩' }, pickOf = a => a[Math.floor(Math.random() * a.length)];
const still = () => C().skip() || matchMedia('(prefers-reduced-motion:reduce)').matches;
let busy = false, end = null, last = null;

function G() { const g = C().G(); if (!g.sf || typeof g.sf !== 'object') g.sf = {}; if (!g.slot || typeof g.slot.hard !== 'number') g.slot = { soft: 0, hard: 0 }; return g; }   // slot 不能每次複製，不然保底歸零會寫到舊的那份
const have = id => Number(G().sf[id]) || 0;
/* 這個玩家的獎池：共用造型＋已擁有角色的專屬造型 */
function pool(rar) { const I = K().items(); return Object.keys(I).filter(k => (rar ? I[k].rar === rar : RN[I[k].rar]) && (I[k].shared || K().hero(I[k].hk))); }
const need = id => K().need(id), open = rar => pool(rar).filter(k => !K().own(k) && have(k) < need(k));
const wish = () => { const w = G().sw; return w && pool().includes(w) && !K().own(w) ? w : ''; };
const face = id => { const x = K().items()[id]; return K().svg(x.hk || K().cur(), id, 'idle'); };
const dia = n => { const s = A().st(); s.dia = (s.dia || 0) + n; };

/* 發碎片：目標優先，滿了或都擁有就換鑽石 */
function shards(rar, n) {
  const L = open(rar), w = wish(); if (!L.length) { dia(n * CFG.back[rar]); return { dia: n * CFG.back[rar] }; }
  const id = L.includes(w) && Math.random() < CFG.wish ? w : pickOf(L), put = Math.min(n, need(id) - have(id)), rest = n - put;
  G().sf = { ...G().sf, [id]: have(id) + put }; if (rest) dia(rest * CFG.back[rar]);
  return { id, n: put, extra: rest * CFG.back[rar] }; }
/* 整套到手時，原本集到一半的碎片換成鑽石 */
function full(id) { const left = have(id), back = left * CFG.back[K().items()[id].rar]; if (left) { const f = { ...G().sf }; delete f[id]; G().sf = f; dia(back); } K().grant(id); return back; }
function one() {
  const g = G(), P = g.slot; P.soft++; P.hard++;
  let it, tag = '', id = '';
  const un = pool().filter(k => !K().own(k));
  if (P.hard >= CFG.hard && un.length) { const w = wish(); id = w || pickOf(un); it = CFG.items.find(x => x.full && x.rar === K().items()[id].rar); tag = '大保底'; }
  else { let r = Math.random() * 100; it = CFG.items.find(x => (r -= x.pct) < 0) || CFG.items[CFG.items.length - 1]; /* 下一抽大、小保底會撞在一起時，史詩提前一抽給 */ if ((P.soft >= CFG.soft || P.soft === CFG.soft - 1 && P.hard === CFG.hard - 1) && it.rar !== 'epic') { it = CFG.items.find(x => x.id === 'e2'); tag = '小保底'; } }
  if (it.rar === 'epic') P.soft = 0; if (it.full) P.hard = 0;
  const o = { it, tag, rar: it.rar };
  if (!it.full) return Object.assign(o, shards(it.rar, it.n));
  id = id || pickOf(pool(it.rar)); o.full = 1; o.id = id;
  if (K().own(id)) { const d = shards(it.rar, CFG.dup[it.rar]); o.dup = d.id ? `已擁有 → ${K().name(d.id)}碎片 ×${d.n}${d.extra ? `・💎 ${d.extra}` : ''}` : `已擁有 → 💎 ${d.dia}`; }
  else { const b = full(id); if (b) o.dup = `原本的碎片 → 💎 ${b}`; }
  return o; }

const puz = r => C().icon(r === 'epic' ? 'frag_epic' : 'frag_rare');
/* 一次結果在三個轉輪上的樣子 */
const cells = o => o.full ? [face(o.id), face(o.id), face(o.id)] : o.id ? [face(o.id), `<i class="sl-pz">${puz(o.rar)}</i>`, `<b>×${o.n}</b>`] : ['<b>💎</b>', '<b>💎</b>', `<b>×${o.dia}</b>`];
const text = o => o.full ? K().name(o.id) : o.id ? `${K().name(o.id)}碎片 ×${o.n}` : `鑽石 ×${o.dia}`;

function pull(n, by) {
  const g = G(), s = A().st(), c = n * CFG.dia; if (busy || !(n === 1 || n === 10)) return;
  if (by === 'd') { if ((s.dia || 0) < c) { A().toast(`鑽石不夠，還差 ${c - (s.dia || 0)} 顆`); return; } s.dia -= c; }
  else { if (g.ticket < n) { A().toast(`抽獎券不夠，還差 ${n - g.ticket} 張`); return; } g.ticket -= n; }
  g.pulls = (g.pulls || 0) + n; const res = []; for (let i = 0; i < n; i++) res.push(one());
  C().commit();                                                     // 先存檔再播動畫：中途離開也不會少東西
  const v = o => (o.full ? 10 : 0) + (o.rar === 'epic' ? 5 : 0) + (o.n || 0) / 10, top = res.reduce((a, b) => v(b) > v(a) ? b : a);
  last = top; busy = true; C().spin(true);
  const done = () => { if (!end) return; end = null; busy = false; C().spin(false); C().draw(); show(res, n, top); };
  end = done; if (still()) { done(); return; }
  C().draw(); spin(cells(top), done); }

function spin(fin, done) {
  const I = pool().slice().sort(() => Math.random() - .5).slice(0, 6).map(face), R = [...document.querySelectorAll('#slot .sl-r')]; if (!R.length) { done(); return; }
  R.forEach((r, i) => { const n = 12 + i * 5, L = Array.from({ length: n }, (_, k) => I[(k + i * 2) % I.length]); L.push(fin[i]);
    r.innerHTML = `<div class="sl-s">${L.map(x => `<span>${x}</span>`).join('')}</div>`; const s = r.firstChild; void s.offsetWidth;
    s.style.transition = `transform ${1.1 + i * .55}s cubic-bezier(.3,.1,.25,1)`; s.style.transform = `translateY(-${n / (n + 1) * 100}%)`;
    setTimeout(() => { if (end === done) C().sfx.tick(); }, (1.1 + i * .55) * 1000); });
  const t = setInterval(() => { if (end !== done) { clearInterval(t); return; } C().sfx.tick(); }, 110); setTimeout(() => clearInterval(t), 1900);
  setTimeout(() => { if (end === done) done(); }, 2450); }

function show(res, n, top) {
  const b = $('gcBox'), m = $('gcModal'); if (!b || !m) return; const e = C().esc; C().sfx[top.full ? 'legend' : top.rar]();
  b.className = 'gc-box ' + top.rar;
  const ready = [...new Set(res.map(o => o.id).filter(k => k && !K().own(k) && have(k) >= need(k)))];
  b.innerHTML = `<h3>${n > 1 ? '十連抽結果' : top.full ? '整套造型！' : '獲得碎片！'}</h3><div class="gc-grid${n === 1 ? ' one' : ''}">${res.map((o, i) => `<div class="gc-card r-${o.rar}" style="animation-delay:${still() ? 0 : i * .06}s"><span class="ic">${o.id ? face(o.id) : '💎'}</span><span class="nm">${e(text(o))}</span><span class="rt">${RN[o.rar]}${o.full ? '・整套' : ''}${o.tag ? '・' + o.tag : ''}</span>${o.dup || o.extra ? `<span class="dp">${e(o.dup || `多的碎片 → 💎 ${o.extra}`)}</span>` : ''}</div>`).join('')}</div>${ready.length ? `<p class="sl-ready">✨ ${ready.map(k => e(K().name(k))).join('、')} 碎片集滿了，可以合成！</p>` : ''}<button type="button" class="gc-ok" id="gcOk">好耶！</button>`;
  m.hidden = false; $('gcOk').focus(); }

function craft(id) {
  const x = K().items()[id]; if (!x || !RN[x.rar] || K().own(id) || have(id) < need(id)) return;
  const f = { ...G().sf }, r = f[id] - need(id); if (r > 0) f[id] = r; else delete f[id]; G().sf = f; if (G().sw === id) G().sw = '';
  K().grant(id); C().commit(); return true; }

function html() {
  const g = G(), s = A().st(), I = K().items(), e = C().esc, w = wish(), P = g.slot, d = s.dia || 0, ord = k => (K().own(k) ? 100 : 0) - (have(k) >= need(k) ? 50 : 0) - (k === w ? 20 : 0) - (I[k].rar === 'epic' ? 1 : 0), L = pool().sort((a, b) => ord(a) - ord(b));
  const f = last ? cells(last) : L.slice(0, 3).map(face), off = c => busy || c ? ' disabled' : '';
  return `<div class="gc-bar"><span class="gc-chip">${C().icon('ticket')} ${g.ticket}</span><span class="gc-chip">💎 ${d}</span></div>
  <p class="gc-sub" style="opacity:1">抽史詩、稀有造型的碎片，集滿就能合成</p>
  <div id="slot" class="sl${busy ? ' go' : ''}"><div class="sl-w">${f.map(x => `<div class="sl-r"><div class="sl-s"><span>${x}</span></div></div>`).join('')}</div>
  <button type="button" class="sl-skip" data-sl="skip" aria-pressed="${C().skip()}">${busy ? '⏩ 跳過' : `⏩ 跳過動畫：${C().skip() ? '開' : '關'}`}</button></div>
  <div class="gc-btns">${[1, 10].map(n => `<button type="button" class="gc-btn${n > 1 ? ' ten' : ''}" data-slp="${n}:t"${off(g.ticket < n)}>${n > 1 ? '十連抽' : '單抽'}<small>${C().icon('ticket')}×${n}</small></button>`).join('')}</div>
  <div class="gc-btns sl-d">${[1, 10].map(n => `<button type="button" class="gc-tg" data-slp="${n}:d"${off(d < n * CFG.dia)}>${n > 1 ? '十連' : '單抽'} 💎 ${n * CFG.dia}</button>`).join('')}</div>
  <div class="gc-pity"><div>再 ${Math.max(1, CFG.soft - P.soft)} 抽內必得史詩<div class="gc-pbar"><i style="width:${Math.min(100, P.soft / CFG.soft * 100)}%"></i></div></div><div>再 ${Math.max(1, CFG.hard - P.hard)} 抽內必得整套<div class="gc-pbar"><i style="width:${Math.min(100, P.hard / CFG.hard * 100)}%"></i></div></div></div>
  <h3 class="sl-h">🧩 我的造型碎片</h3><p class="gc-sub" style="opacity:1">點一套設為 🎯 目標，掉同稀有度的碎片時有一半機率是它</p>
  <div class="sl-g">${L.map(k => { const o = K().own(k), h = Math.min(have(k), need(k)), ok = !o && h >= need(k);
    return `<button type="button" class="sl-c r-${I[k].rar}${k === w ? ' w' : ''}" ${ok ? `data-slc="${k}"` : `data-slw="${k}"`}${o ? ' disabled' : ` aria-pressed="${k === w}"`}><span class="ic">${face(k)}</span><b>${k === w ? '🎯 ' : ''}${e(I[k].name)}</b><small>${RN[I[k].rar]}・${I[k].shared ? '共用' : e(K().who(I[k].hk))}</small>${o ? '<em class="own">✓ 已擁有</em>' : ok ? '<em class="ok">✨ 點我合成</em>' : `<span class="skf"><i style="width:${h / need(k) * 100}%"></i></span><em>${h} / ${need(k)}</em>`}</button>`; }).join('')}</div>
  <p class="gc-sub" style="opacity:1">專屬造型要先擁有那隻角色，碎片才會出現在這裡。</p>
  <details class="gc-rates"><summary>機率與碎片規則 ▾</summary><table>${CFG.items.map(x => `<tr><td>${e(x.name)}</td><td>${RN[x.rar]}</td><td>${x.pct}%</td></tr>`).join('')}</table>
  <p style="margin:6px 0 0">・合成：稀有 ${K().NEED.rare} 片、史詩 ${K().NEED.epic} 片<br>・每 ${CFG.soft} 抽內至少 1 個史詩獎；每 ${CFG.hard} 抽內至少 1 套沒擁有的整套造型（有設目標就給目標）<br>・抽到已擁有的整套：稀有轉 ${CFG.dup.rare} 片、史詩轉 ${CFG.dup.epic} 片，給其他造型<br>・放不下的碎片換鑽石：稀有每片 💎${CFG.back.rare}、史詩每片 💎${CFG.back.epic}<br>・傳說／期間限定造型不在這裡，敬請期待</p></details>`; }

document.addEventListener('click', ev => { const t = ev.target.closest && ev.target.closest('[data-sl],[data-slp],[data-slw],[data-slc],#slot.go'); if (!t || !C()) return; const D = t.dataset;
  if (busy) { if (end && (D.sl || t.id === 'slot')) end(); return; }
  if (D.sl) { C().setSkip(!C().skip()); C().draw(); }
  else if (D.slp) { const [n, by] = D.slp.split(':'); pull(+n, by); }
  else if (D.slw) { const g = G(); g.sw = g.sw === D.slw ? '' : D.slw; C().commit(); C().draw(); }
  else if (D.slc && craft(D.slc)) { C().draw(); C().ok('合成成功！', face(D.slc), `${K().name(D.slc)}（到「造型」換上）`); } });

window.HX_SLOT = { html, craft, have, wish: id => { if (pool().includes(id) && !K().own(id)) G().sw = id; }, CFG };
})();
