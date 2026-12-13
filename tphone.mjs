import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage();
await p.setViewport({width:844,height:390,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,14000));
await p.screenshot({path:'/downloads/zahf/phone_start.png'});
await p.touchscreen.tap(470,200); await new Promise(r=>setTimeout(r,1500));
await p.touchscreen.tap(460,205);
await new Promise(r=>setTimeout(r,8000));
await p.screenshot({path:'/downloads/zahf/phone_play.png'});
console.log('ok');
await b.close();
