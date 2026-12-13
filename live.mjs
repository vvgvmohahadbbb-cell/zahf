import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1280,720']});
const page = await browser.newPage();
await page.setViewport({width:1280,height:720});
page.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0,160)));
page.on('requestfailed', r => console.log('REQFAIL', r.url().slice(0,120)));
await page.goto('https://vvgvmohahadbbb-cell.github.io/zahf/', {waitUntil:'domcontentloaded', timeout:60000});
await new Promise(r=>setTimeout(r,25000));
await page.screenshot({path:'/downloads/zahf/live1.png'});
console.log('shot');
await browser.close();
