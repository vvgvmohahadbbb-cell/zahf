import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,17000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,2000)); }
await new Promise(r=>setTimeout(r,12000));
let opened = false;
for (let i=0;i<4 && !opened;i++){
  await p.mouse.click(95,85); await new Promise(r=>setTimeout(r,2500));
  const m = await p.evaluate(()=>!!document.querySelector('user-setting'));
  if (m) { await p.mouse.click(772,311); await new Promise(r=>setTimeout(r,3500));
    opened = await p.evaluate(()=>{ const el=document.querySelector('graphics-settings-modal'); return !!el && el.getBoundingClientRect().width>0; }); }
}
console.log('settings visible', opened);
await p.screenshot({path:'/downloads/zahf/settings3.png'});
await b.close();
