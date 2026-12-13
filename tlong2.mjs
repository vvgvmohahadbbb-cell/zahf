import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
let nav=0; p.on('framenavigated', f=>{ if(f===p.mainFrame()) nav++; });
p.on('pageerror', e=>console.log('PAGEERROR', String(e.message).slice(0,120)));
await p.goto('http://127.0.0.1:8097/zahf/?light=1', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
const t0=Date.now(); let shot=false;
for (let i=1;i<=48;i++){
  await new Promise(r=>setTimeout(r,5000));
  let d;
  try{ d = await p.evaluate(()=>{ const g=window.__zahfGame; const m=performance.memory;
    const base={heap:m?Math.round(m.usedJSHeapSize/1048576):-1};
    if(!g) return {...base, game:'nohook'};
    try{ return {...base, tick:g.ticks(), cities:g.units('City').length, gold:Number(g.myPlayer().gold?g.myPlayer().gold():0n), tiles:g.myPlayer().numTilesOwned()}; }catch(e){ return {...base, game:'err'}; } }); }
  catch(e){ console.log('EVALFAIL', String(e.message).slice(0,60), 'nav', nav); break; }
  const sec=Math.round((Date.now()-t0)/1000);
  console.log(sec+'s', JSON.stringify(d), 'nav', nav);
  if (!shot && d.cities>0){
    shot=true;
    await p.mouse.move(640,400);
    for (let k=0;k<2;k++){ await p.mouse.wheel({deltaY:-260}); await new Promise(r=>setTimeout(r,150)); }
    await new Promise(r=>setTimeout(r,1500));
    await p.screenshot({path:'/downloads/zahf/settle_play2.png'});
    console.log('SHOT settle_play2 at', sec+'s');
    await p.mouse.move(640,400);
    for (let k=0;k<3;k++){ await p.mouse.wheel({deltaY:-260}); await new Promise(r=>setTimeout(r,150)); }
    await new Promise(r=>setTimeout(r,1500));
    await p.screenshot({path:'/downloads/zahf/settle_pinch.png'});
    console.log('SHOT settle_pinch at', sec+'s');
  }
}
console.log('DONE nav', nav);
await b.close();
