import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1280,720']});
const p = await b.newPage(); await p.setViewport({width:1280,height:720});
await p.goto('https://vvgvmohahadbbb-cell.github.io/zahf/', {waitUntil:'domcontentloaded', timeout:60000});
await new Promise(r=>setTimeout(r,16000));
await p.mouse.click(660, 330);
await new Promise(r=>setTimeout(r,10000));
await p.screenshot({path:'/downloads/zahf/live5.png'});
console.log('ok');
await b.close();
