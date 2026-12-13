import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,14000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,1200)); }
await new Promise(r=>setTimeout(r,5000));
await p.evaluate(()=>{ const c=document.querySelector('canvas'); const r=c.getBoundingClientRect();
  for(let i=0;i<9;i++){ c.dispatchEvent(new WheelEvent('wheel',{deltaY:-420,clientX:r.left+r.width*0.42,clientY:r.top+r.height*0.45,bubbles:true,cancelable:true})); } });
await new Promise(r=>setTimeout(r,2500));
await p.screenshot({path:'/downloads/zahf/terr_zoom.png'});
console.log('ok');
await b.close();
