import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1280,720']});
const p = await b.newPage();
await p.goto('https://vvgvmohahadbbb-cell.github.io/zahf/', {waitUntil:'domcontentloaded', timeout:60000});
await new Promise(r=>setTimeout(r,20000));
const info = await p.evaluate(() => ({
  lang: localStorage.getItem('lang'),
  dir: document.documentElement.dir,
  htmlLang: document.documentElement.lang,
  bodyDir: getComputedStyle(document.body).direction,
  sample: (document.querySelector('lang-selector')?.currentLang) ?? 'n/a',
}));
console.log(JSON.stringify(info));
await b.close();
