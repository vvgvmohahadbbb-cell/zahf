import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,11000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1500));
await p.mouse.click(636,404);
await new Promise(r=>setTimeout(r,4000));
await p.mouse.move(640,400);
for (let i=0;i<14;i++){ await p.mouse.wheel({deltaY: 400}); await new Promise(r=>setTimeout(r,120)); }
await new Promise(r=>setTimeout(r,42000));
console.log('A', JSON.stringify(await p.evaluate(()=>window.__zahfSettlements||null)));
await p.screenshot({path:'/downloads/zahf/settlements1.png'});
await b.close();
