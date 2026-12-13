import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,11000));
await p.mouse.click(640,420);
await new Promise(r=>setTimeout(r,75000));
const n = await p.evaluate(()=>document.querySelectorAll('#zahf-settlements img').length);
console.log('settlement nodes', n);
await p.screenshot({path:'/downloads/zahf/settlements1.png'});
await b.close();
