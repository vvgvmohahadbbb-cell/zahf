import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,11000));
await p.mouse.click(640,420);
for (const t of [15000,30000,30000]) {
  await new Promise(r=>setTimeout(r,t));
  console.log(JSON.stringify(await p.evaluate(()=>window.__zahfSettlements||null)));
}
await p.screenshot({path:'/downloads/zahf/settlements1.png'});
await b.close();
