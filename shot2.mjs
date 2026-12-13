import puppeteer from 'puppeteer-core';
const url = 'http://127.0.0.1:8099/';
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900'],
});
const page = await browser.newPage();
await page.setViewport({width:1600, height:900});
page.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0,200)));
await page.goto(url, {waitUntil:'domcontentloaded', timeout:60000});
await new Promise(r=>setTimeout(r, 22000));
// pick a spawn: click the Levant
await page.mouse.click(830, 330);
await new Promise(r=>setTimeout(r, 8000));
await page.screenshot({path:'/downloads/zahf/play1.png'});
await new Promise(r=>setTimeout(r, 12000));
await page.screenshot({path:'/downloads/zahf/play2.png'});
console.log('shots done');
await browser.close();
