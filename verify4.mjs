import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,16000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,1500)); }
await new Promise(r=>setTimeout(r,10000));
await p.mouse.click(95,85); await new Promise(r=>setTimeout(r,2500));
console.log('gear opened', await p.evaluate(() => !!document.querySelector('user-setting')));
await p.screenshot({path:'/downloads/zahf/settings1.png'});
const boxes = await p.evaluate(() => {
  const all = [];
  const walk = (root) => { for (const el of root.querySelectorAll('*')) { if (el.shadowRoot) walk(el.shadowRoot); all.push(el); } };
  walk(document);
  return all.filter(e => ['Settings','الإعدادات'].includes(e.getAttribute?.('title')||'') || ['Settings','الإعدادات'].includes(e.getAttribute?.('aria-label')||''))
    .map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.x+r.width/2), Math.round(r.y+r.height/2), Math.round(r.width), Math.round(r.height), e.tagName]; })
    .filter(b => b[2] > 0);
});
console.log('boxes', JSON.stringify(boxes));
for (const bx of boxes.slice(0,2)) {
  await p.mouse.click(bx[0], bx[1]);
  await new Promise(r=>setTimeout(r,2500));
  const opened = await p.evaluate(() => !!document.querySelector('user-setting'));
  console.log('opened', opened, bx[0], bx[1]);
  if (opened) { await p.screenshot({path:'/downloads/zahf/settings1.png'}); break; }
}
await b.close();
