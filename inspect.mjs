import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,16000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,1500)); }
await new Promise(r=>setTimeout(r,10000));
await p.mouse.click(95,85); await new Promise(r=>setTimeout(r,2000));
await p.mouse.click(772,311); await new Promise(r=>setTimeout(r,3000));
const info = await p.evaluate(() => {
  const el = document.querySelector('user-setting');
  if (!el?.shadowRoot) return 'no shadow';
  const root = el.shadowRoot;
  const out = [];
  let n = root.querySelector('div');
  let depth = 0;
  while (n && depth < 6) {
    const cs = getComputedStyle(n);
    const r = n.getBoundingClientRect();
    out.push({depth, cls: n.className, pos: cs.position, left: cs.left, right: cs.right, w: Math.round(r.width), x: Math.round(r.x), overflowY: cs.overflowY, dir: cs.direction, pad: cs.padding});
    n = n.querySelector('div'); depth++;
  }
  return out;
});
console.log(JSON.stringify(info, null, 1));
await b.close();
