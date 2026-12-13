import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1280,720']});
const p = await b.newPage();
p.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0,300)));
p.on('console', m => { if (m.type()==='error') console.log('CONSOLE', m.text().slice(0,300)); });
await p.goto('http://127.0.0.1:8099/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,18000));
await p.screenshot({path:'/tmp/dbg.png'});
console.log('done');
await b.close();
