import puppeteer from 'puppeteer-core';
const q = process.env.Q || '?light=1';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
let nav=0; p.on('framenavigated', f=>{ if(f===p.mainFrame()) nav++; });
p.on('pageerror', e=>console.log('PAGEERROR', String(e.message).slice(0,120)));
await p.goto('http://127.0.0.1:8097/zahf/'+q, {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
for (let i=1;i<=16;i++){
  await new Promise(r=>setTimeout(r,6000));
  let d;
  try{ d = await p.evaluate(()=>{ const g=window.__zahfGame; const m=performance.memory;
    const base={heap: m?Math.round(m.usedJSHeapSize/1048576):-1};
    if(!g) return {...base, game:'nohook'};
    try{ return {...base, tick:g.ticks(), cities:g.units('City').length, gold:Number(g.myPlayer().gold?g.myPlayer().gold():0n), tiles:g.myPlayer().numTilesOwned(), dom:document.querySelectorAll('*').length}; }catch(e){ return {...base, game:'err'}; } }); }
  catch(e){ console.log((i*6)+'s EVALFAIL', String(e.message).slice(0,60), 'nav', nav); break; }
  console.log((i*6)+'s', JSON.stringify(d), 'nav', nav);
}
await b.close();
