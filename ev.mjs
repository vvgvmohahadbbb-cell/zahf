import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,17000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,2000)); }
await new Promise(r=>setTimeout(r,15000));
for (const [x,y] of [[960,620],[1000,600],[700,300],[660,260]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,1500)); }
await new Promise(r=>setTimeout(r,6000));
await p.screenshot({path:'/downloads/zahf/events1.png'});
const t = await p.evaluate(() => { const e = document.querySelector('events-display'); return e ? e.innerText.slice(0,400) : 'none'; });
console.log('EVENTS:', t);
await b.close();
