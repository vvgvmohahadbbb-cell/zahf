import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1280,720']});
const p = await b.newPage(); await p.setViewport({width:1280,height:720});
p.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0,200)));
await p.goto('http://vvgvmohahadbbb-cell.github.io/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,14000));
await p.screenshot({path:'/downloads/zahf/live6.png'});
console.log('ok');
await b.close();
