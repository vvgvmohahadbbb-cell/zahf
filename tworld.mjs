import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
const errs=[]; p.on('console',m=>{const t=m.text(); if(t.includes('Shader')||t.includes('error creating')) errs.push(t.slice(0,300));});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,14000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,1200)); }
await new Promise(r=>setTimeout(r,6000));
await p.screenshot({path:'/downloads/zahf/terr_play.png'});
await p.mouse.move(800,450);
for (let i=0;i<16;i++){ await p.mouse.wheel({deltaY:600}); await new Promise(r=>setTimeout(r,100)); }
await new Promise(r=>setTimeout(r,2000));
await p.screenshot({path:'/downloads/zahf/terr_world.png'});
for (let i=0;i<7;i++){ await p.mouse.wheel({deltaY:-600}); await new Promise(r=>setTimeout(r,100)); }
await new Promise(r=>setTimeout(r,2000));
await p.screenshot({path:'/downloads/zahf/terr_zoom.png'});
console.log('ERRS', JSON.stringify([...new Set(errs)].slice(0,4)));
await b.close();
