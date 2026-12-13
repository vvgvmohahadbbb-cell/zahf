import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
p.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0,150)));
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,16000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,1500)); }
await new Promise(r=>setTimeout(r,10000));
await p.evaluate(() => { const el = document.createElement('user-setting'); document.body.appendChild(el); });
await new Promise(r=>setTimeout(r,3500));
await p.screenshot({path:'/downloads/zahf/settings1.png'});
const txt = await p.evaluate(() => {
  const el = document.querySelector('user-setting');
  if (!el || !el.shadowRoot) return 'no shadow';
  return el.shadowRoot.textContent.replace(/\s+/g,' ').slice(0,1200);
});
console.log('TEXT:', txt);
await b.close();
