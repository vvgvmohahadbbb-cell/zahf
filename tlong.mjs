import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
let nav=0; p.on('framenavigated', f=>{ if(f===p.mainFrame()) nav++; });
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
await new Promise(r=>setTimeout(r,3000));
// try to raise game speed through the engine if it exposes one
const spd = await p.evaluate(()=>{ const g=window.__zahfGame; if(!g) return 'nohook';
  try{ if (typeof g.setGameSpeed==='function'){ g.setGameSpeed(4); return 'setGameSpeed(4)'; } }catch(e){}
  try{ const c=g.config(); return 'configKeys:'+Object.keys(c).filter(k=>/speed|rate|tick/i.test(k)).join(','); }catch(e){ return 'err'; } });
console.log('SPEED', spd);
await p.mouse.move(640,400);
for (let i=0;i<3;i++){ await p.mouse.wheel({deltaY:-260}); await new Promise(r=>setTimeout(r,120)); }
let first=null;
for (let i=1;i<=12;i++){
  await new Promise(r=>setTimeout(r,7000));
  let d;
  try { d = await p.evaluate(()=>{ const g=window.__zahfGame; if(!g) return 'nohook';
    try{ return {cities:g.units('City').length, tick:g.ticks(), tiles:g.myPlayer().numTilesOwned()}; }catch(e){ return 'err'; } }); }
  catch(e){ console.log('EVAL FAIL', String(e.message).slice(0,80)); break; }
  console.log((i*7)+'s', JSON.stringify(d));
  if (d && d.cities>0){ first={sec:i*7, tick:d.tick, cities:d.cities}; await p.screenshot({path:'/downloads/zahf/settle_long.png'}); break; }
}
console.log('FIRST', JSON.stringify(first), 'NAV', nav);
await b.close();
