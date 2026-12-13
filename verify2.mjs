import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,16000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,1500)); }
await new Promise(r=>setTimeout(r,12000));
const box = await p.evaluate(() => {
  const all = [];
  const walk = (root) => { for (const el of root.querySelectorAll('*')) { if (el.shadowRoot) walk(el.shadowRoot); all.push(el); } };
  walk(document);
  const hit = all.find(e => (e.getAttribute?.('title')||'') === 'Settings' || (e.getAttribute?.('aria-label')||'') === 'Settings');
  if (!hit) return null;
  const r = hit.getBoundingClientRect();
  return [Math.round(r.x + r.width/2), Math.round(r.y + r.height/2), Math.round(r.width), Math.round(r.height)];
});
console.log('gear box', JSON.stringify(box));
if (box) { await p.mouse.click(box[0], box[1]); await new Promise(r=>setTimeout(r,3000)); await p.screenshot({path:'/downloads/zahf/settings1.png'}); }
await b.close();
