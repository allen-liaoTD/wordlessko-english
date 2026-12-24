/* 詞窮必敗・劇情對話（視覺小說式）。樣式在 vn-dialogue.css
   用法：HX_VN.play(劇情 或 [劇情, 劇情…], 選項)
     劇情＝{ ch:'第一章', title:'招牌上沒有字', bg:'c1', lines:[ [誰, 台詞, 動作, 位置], … ] }
       誰：角色代號 h0～h12；後面加「!」＝黑化、加「?」＝剪影（名牌顯示 ？？？）；fog＝詞窮之霧；空字串＝旁白
       動作：idle 待機、attack 攻擊、hurt 防禦、win 開心、lose 難過；旁白可以寫 shake（畫面震動）
       位置：l／r，可以不寫（已經在場就留在原位，否則站到空的或沒在說話的那一邊）
     選項＝{ art(誰, 動作)→SVG, name(誰)→名字, bg(代號)→SVG, zoom:字型倍數, sfx(誰), done(看完的劇情, 是否跳過) }
   HX_VN.on＝正在播放；HX_VN.close()＝直接關掉，不算看完。
   操作：點畫面＝先補完這一句，再點換下一句；右上角「跳過劇情」；鍵盤 Enter／空白鍵下一句、Esc 跳過。 */
(function () {
'use strict';
const MS = 32, PAUSE = { '，': 110, '、': 90, '。': 170, '！': 170, '？': 170, '…': 90, '—': 60 };
/* 名牌的發光顏色 */
const COL = { h0: '#ff9f43', h1: '#6fb1ff', h2: '#6fdc8c', h3: '#c79bff', h4: '#a7b4c8', h5: '#ff9ec7', h6: '#8fe3ff', h7: '#7fe0d0', h8: '#ffd34d', h9: '#7cc8ff', h10: '#d8c08a', h11: '#ff8a5c', h12: '#ff7d9d', fog: '#b8c4d8' };
const DARK = '#ff5470', $c = (t, c) => { const x = document.createElement(t); x.className = c; return x; };
let S = null;

function play(list, o) {
  close(); list = (Array.isArray(list) ? list : [list]).filter(x => x && x.lines && x.lines.length); if (!list.length) { o.done([], false); return; }
  const r = $c('div', 'vn'); r.setAttribute('role', 'dialog'); r.setAttribute('aria-modal', 'true'); r.setAttribute('aria-label', '劇情對話'); r.tabIndex = -1; r.style.setProperty('--z', o.zoom || 1);
  r.innerHTML = '<div class="vnBg"></div><div class="vnTop"><div class="vnCh"><b></b><span></span></div><button type="button" class="vnSkip">跳過劇情 <i aria-hidden="true">▶▶</i></button></div><div class="vnSt"><div class="vnC l"></div><div class="vnC r"></div></div><div class="vnBox"><b class="vnN"></b><p class="vnT" aria-hidden="true"><span></span><i></i></p><p class="vnA" aria-live="polite"></p><u class="vnV" aria-hidden="true"></u></div>';
  S = { r, o, list, si: -1, i: 0, L: null, R: null, tm: 0, full: true, back: document.activeElement, q: s => r.querySelector(s) };
  /* 掛在 <html> 底下：頁面重畫、放大字型都不會影響到它 */
  document.documentElement.appendChild(r); document.documentElement.classList.add('vnOn');
  r.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('.vnSkip')) end(true); else next(); });
  document.addEventListener('keydown', key, true); scene(); r.focus({ preventScroll: true });
}
function key(e) {
  if (!S) return; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end(true); return; }
  if (e.key === 'Tab') { e.preventDefault(); S.q('.vnSkip').focus(); return; }
  if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') { e.stopPropagation(); if (document.activeElement === S.q('.vnSkip') && e.key !== 'ArrowRight') return; e.preventDefault(); if (!e.repeat) next(); }
}
function scene() {
  const c = S.list[++S.si]; S.i = -1; S.L = S.R = null; S.q('.vnC.l').innerHTML = S.q('.vnC.r').innerHTML = '';
  S.q('.vnBg').innerHTML = S.o.bg(c.bg); S.q('.vnCh b').textContent = c.ch || ''; S.q('.vnCh span').textContent = c.title || ''; line();
}
const base = w => w.replace(/[!?]$/, '');
function line() {
  const c = S.list[S.si], L = c.lines[++S.i]; if (!L) { if (S.si + 1 < S.list.length) scene(); else end(false); return; }
  const [w, t, p, at] = L, dark = /!$/.test(w), sil = /\?$/.test(w), k = base(w);
  let side = '';
  if (w) {
    side = at || (S.L === k ? 'l' : S.R === k ? 'r' : !S.L ? 'l' : !S.R ? 'r' : S.last === 'l' ? 'r' : 'l');
    const o = side === 'l' ? 'R' : 'L'; if (S[o] === k) { S[o] = null; S.q('.vnC.' + o.toLowerCase()).innerHTML = ''; }
    const el = S.q('.vnC.' + side), fresh = S[side.toUpperCase()] !== k; S[side.toUpperCase()] = k; S.last = side;
    let a = ''; try { a = S.o.art(w, p && p !== 'shake' ? p : 'idle'); } catch (e) {}
    el.innerHTML = `<div class="${dark ? 'fig dk dk-hard' : 'fig'}">${a}</div>`; el.className = `vnC ${side}${sil ? ' sil' : ''}${dark ? ' dark' : ''}${fresh ? ' in' : ''}${p && p !== 'idle' ? ' p-' + p : ''}`;
    if (p === 'attack' && !sil && S.o.sfx) try { S.o.sfx(k); } catch (e) {}
  }
  for (const x of ['l', 'r']) S.q('.vnC.' + x).classList.toggle('say', x === side);
  S.r.classList.remove('shake'); if (p === 'shake' || dark && p === 'attack') { void S.r.offsetWidth; S.r.classList.add('shake'); }
  const n = S.q('.vnN'), nm = !w ? '' : sil ? '？？？' : (dark ? '墮落・' : '') + S.o.name(k); n.textContent = nm; n.hidden = !w; n.className = 'vnN ' + side; n.style.setProperty('--c', dark ? DARK : sil ? '#cfd3e6' : COL[k] || '#ffd34d');
  S.q('.vnBox').classList.toggle('nar', !w); S.q('.vnA').textContent = (nm ? nm + '：' : '') + t; type(t);
}
/* 逐字顯示：還沒出現的字先用透明的占好位置，換行不會跳動 */
function type(t) {
  const [a, b] = S.q('.vnT').children, C = [...t]; let i = 0; S.full = false; S.r.classList.remove('done'); clearTimeout(S.tm);
  const put = n => { a.textContent = C.slice(0, n).join(''); b.textContent = C.slice(n).join(''); };
  const me = S, step = () => { if (S !== me) return; put(++i); if (i >= C.length) { S.fill(); return; } S.tm = setTimeout(step, MS + (PAUSE[C[i - 1]] || 0)); };
  S.fill = () => { clearTimeout(S.tm); put(C.length); S.full = true; S.r.classList.add('done'); }; put(0); S.tm = setTimeout(step, 60);
}
function next() { if (!S) return; if (!S.full) S.fill(); else line(); }
function end(skip) { const s = S; if (!s) return; close(); s.o.done(s.list, !!skip); }
function close() {
  if (!S) return; const s = S; S = null; clearTimeout(s.tm); document.removeEventListener('keydown', key, true); s.r.remove(); document.documentElement.classList.remove('vnOn');
  if (s.back && s.back.isConnected && s.back.focus) try { s.back.focus({ preventScroll: true }); } catch (e) {}
}
window.HX_VN = { play, close, get on() { return !!S; } };
})();
