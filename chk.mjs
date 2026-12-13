import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,17000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,2000)); }
await new Promise(r=>setTimeout(r,12000));
for (let i=0;i<4;i++){ await p.mouse.click(95,85); await new Promise(r=>setTimeout(r,2200));
  if (await p.evaluate(()=>!!document.querySelector('user-setting'))) { await p.mouse.click(772,311); break; } }
await new Promise(r=>setTimeout(r,3500));
const info = await p.evaluate(() => {
  const el = document.querySelector('graphics-settings-modal');
  if (!el) return 'no el';
  const root = el.shadowRoot;
  if (!root) return 'no shadow';
  const styles = [...root.querySelectorAll('style')].map(s => s.textContent.slice(0,60));
  const aside = root.querySelector('aside');
  const scrollers = [...root.querySelectorAll('[class*="overflow-y"]')].map(s => ({cls: String(s.className).slice(0,60), dir: getComputedStyle(s).direction}));
  return {styles, asideDir: aside ? getComputedStyle(aside).direction : 'none', scrollers};
});
console.log(JSON.stringify(info, null, 1));
await b.close();
