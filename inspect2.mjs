import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,18000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,2000)); }
await new Promise(r=>setTimeout(r,14000));
for (let i=0;i<3;i++){ await p.mouse.click(95,85); await new Promise(r=>setTimeout(r,2500)); if (await p.evaluate(()=>!!document.querySelector('user-setting'))) break; }
console.log('menu', await p.evaluate(()=>!!document.querySelector('user-setting')));
await p.mouse.click(772,311); await new Promise(r=>setTimeout(r,3500));
const info = await p.evaluate(() => {
  const found = [];
  const walk = (root, path) => {
    for (const el of root.querySelectorAll('*')) {
      if (el.shadowRoot) walk(el.shadowRoot, path + '>' + el.tagName.toLowerCase());
      const t = (el.textContent || '').trim();
      if (t === 'تقليل الحركة' || t === 'حجم الشريط') found.push({path, el});
    }
  };
  walk(document, 'doc');
  if (!found.length) return 'not found';
  const out = [];
  let el = found[0].el;
  for (let i = 0; i < 8 && el; i++) {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    out.push({path: found[0].path, tag: el.tagName, cls: String(el.className).slice(0,160), pos: cs.position, right: cs.right, left: cs.left, x: Math.round(r.x), w: Math.round(r.width), oy: cs.overflowY, dir: cs.direction});
    el = el.parentElement;
  }
  return out;
});
console.log(JSON.stringify(info, null, 1));
await b.close();
