import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,12000));
await p.screenshot({path:'/downloads/zahf/spawn_hud.png'});
const cls = await p.evaluate(()=>document.documentElement.className);
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404); await new Promise(r=>setTimeout(r,9000));
const cls2 = await p.evaluate(()=>document.documentElement.className);
await p.screenshot({path:'/downloads/zahf/spawn_after.png'});
console.log('spawn class:', JSON.stringify(cls), 'after:', JSON.stringify(cls2));
await b.close();
