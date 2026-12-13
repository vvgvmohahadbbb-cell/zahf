import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,17000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,2000)); }
await new Promise(r=>setTimeout(r,12000));
const html = await p.evaluate(() => {
  const cp = document.querySelector('control-panel');
  const ud = document.querySelector('unit-display');
  return {cp: cp ? cp.innerHTML.slice(0, 2200) : 'none', ud: ud ? ud.innerHTML.slice(0, 1200) : 'none'};
});
console.log('=== CONTROL PANEL ===');
console.log(html.cp);
console.log('=== UNIT DISPLAY ===');
console.log(html.ud);
await b.close();
