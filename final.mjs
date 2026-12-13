import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,17000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,2000)); }
await new Promise(r=>setTimeout(r,13000));
// events panel
const clicked = await p.evaluate(() => {
  const btns = [...document.querySelectorAll('[data-sidebar-button]')];
  const ev = btns.find(b => (b.getAttribute('data-sidebar-button')||'').includes('event'));
  if (ev) { ev.click(); return ev.getAttribute('data-sidebar-button'); }
  return btns.map(b=>b.getAttribute('data-sidebar-button')).join(',');
});
console.log('sidebar buttons', clicked);
await new Promise(r=>setTimeout(r,2500));
await p.screenshot({path:'/downloads/zahf/hud_left.png'});
// settings drawer
let ok=false;
for (let i=0;i<4 && !ok;i++){ await p.mouse.click(95,85); await new Promise(r=>setTimeout(r,2200));
  if (await p.evaluate(()=>!!document.querySelector('user-setting'))) { await p.mouse.click(772,311); await new Promise(r=>setTimeout(r,3000)); ok=true; } }
console.log('settings', ok);
await p.screenshot({path:'/downloads/zahf/settings5.png'});
await b.close();
