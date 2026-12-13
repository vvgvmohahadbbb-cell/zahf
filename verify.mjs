import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,16000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,1500)); }
await new Promise(r=>setTimeout(r,12000));
const clickByLabel = async (labels) => p.evaluate((labels) => {
  const all = [];
  const walk = (root) => { for (const el of root.querySelectorAll('*')) { if (el.shadowRoot) walk(el.shadowRoot); all.push(el); } };
  walk(document);
  const hit = all.find(e => labels.some(l => (e.getAttribute?.('title')||'') === l || (e.getAttribute?.('aria-label')||'') === l));
  if (hit) { hit.click(); return (hit.getAttribute('title')||hit.getAttribute('aria-label')); }
  return null;
}, labels);
console.log('settings click:', await clickByLabel(['الإعدادات','Settings']));
await new Promise(r=>setTimeout(r,2500));
await p.screenshot({path:'/downloads/zahf/settings1.png'});
await p.keyboard.press('Escape'); await new Promise(r=>setTimeout(r,1200));
console.log('help click:', await clickByLabel(['مساعدة','Help']));
await new Promise(r=>setTimeout(r,2500));
await p.screenshot({path:'/downloads/zahf/help1.png'});
await b.close();
