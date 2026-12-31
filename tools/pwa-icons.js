/* 「放到桌面」圖示：node tools/pwa-icons.js [日文版資料夾]（需要 playwright）
   構圖沿用 ig-avatars.js 的定案頭像（雙主角＋KO）；日文版換成櫻＋福德、粉橘底。
   輸出 icons/：icon-192／512、maskable-192／512（內容縮到安全圈內，Android 裁圓不切臉和字）、apple-touch-180、favicon-48 */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(__dirname, 'ig-avatars.js'), 'utf8');
const make = SRC.slice(SRC.indexOf('function make(kind)'), SRC.indexOf('(async () =>')).trim();

(async () => {
  const br = await chromium.launch(), p = await br.newPage();
  await p.setContent('<style>body{margin:0}svg{display:block}</style><body></body>');
  for (const f of ['hero-art.js', 'hero-poses.js', 'hero-expr.js']) await p.addScriptTag({ path: path.join(ROOT, f) });
  for (const [lang, root] of [['en', ROOT], ['ja', process.argv[2]]]) {
    if (!root) continue;
    let fn = make;
    if (lang === 'ja') fn = fn.replace("put(hero('h1', 'brave', 1), 694, 404, 5.9, 4) + put(hero('h0', 'happy', 1), 386, 404, 5.9, -4)", "put(hero('h11', 'happy'), 712, 436, 5.6, 4) + put(hero('h5', 'happy', 1), 366, 420, 5.9, -4)")
      .replace('stop-color="#ffc24a"/><stop offset="1" stop-color="#f2600f"', 'stop-color="#ffc0d6"/><stop offset="1" stop-color="#f2558c"')
      .replace('stop-color="#58c4ff"/><stop offset="1" stop-color="#1746c0"', 'stop-color="#ffc24a"/><stop offset="1" stop-color="#f2600f"');
    fs.mkdirSync(path.join(root, 'icons'), { recursive: true });
    for (const [name, size, mask] of [['icon-192', 192], ['icon-512', 512], ['maskable-192', 192, 1], ['maskable-512', 512, 1], ['apple-touch-180', 180], ['favicon-48', 48]]) {
      await p.setViewportSize({ width: size, height: size });
      await p.evaluate(([f, size, mask]) => {
        document.body.innerHTML = (0, eval)('(' + f + ')')('ko');
        const s = document.querySelector('svg'); s.setAttribute('width', size); s.setAttribute('height', size);
        if (mask) {                                   // 背景滿版，角色和字縮到中間
          const keep = [...s.children].filter(e => e.tagName !== 'defs' && e.tagName !== 'rect' && !(e.tagName === 'path' && /^M640 0/.test(e.getAttribute('d'))));
          const g = document.createElementNS(s.namespaceURI, 'g'); g.setAttribute('transform', 'translate(540 540) scale(.86) translate(-540 -540)'); g.append(...keep); s.append(g);
        }
      }, [fn, size, mask]);
      await p.screenshot({ path: path.join(root, 'icons', name + '.png') });
    }
    console.log(lang, 'ok');
  }
  await br.close();
})();
