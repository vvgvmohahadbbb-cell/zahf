import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900'],
});
const page = await browser.newPage();
await page.setViewport({width:1600, height:900});
page.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0,160)));
await page.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded', timeout:60000});
await new Promise(r=>setTimeout(r, 20000));
// skip the tutorial, then pick a spawn on the Levant coast
const skip = await page.evaluate(() => {
  const els = [...document.querySelectorAll('*')].filter(e => e.textContent?.trim() === 'SKIP');
  const b = els[els.length-1];
  if (b) { (b.closest('button') || b).click(); return true; }
  return false;
});
console.log('skip clicked', skip);
await new Promise(r=>setTimeout(r, 1500));
for (const [x,y] of [[830,330],[820,340],[840,320]]) {
  await page.mouse.click(x, y);
  await new Promise(r=>setTimeout(r, 1200));
}
await new Promise(r=>setTimeout(r, 15000));
await page.screenshot({path:'/downloads/zahf/play3.png'});
console.log('done');
await browser.close();
