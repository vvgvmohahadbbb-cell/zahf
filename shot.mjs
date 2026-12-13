import puppeteer from 'puppeteer-core';
const url = process.argv[2] || 'http://127.0.0.1:8099/';
const out = process.argv[3] || '/downloads/zahf/boot1.png';
const wait = Number(process.argv[4] || 15000);
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900','--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage();
await page.setViewport({width:1600, height:900, deviceScaleFactor:1});
page.on('console', m => { const t=m.text(); if(!t.includes('Download the React')) console.log('CONSOLE', m.type(), t.slice(0,300)); });
page.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0,300)));
page.on('requestfailed', r => console.log('REQFAIL', r.url().slice(0,120), r.failure()?.errorText));
await page.goto(url, {waitUntil:'domcontentloaded', timeout:60000});
await new Promise(r=>setTimeout(r, wait));
await page.screenshot({path: out});
console.log('shot', out);
await browser.close();
