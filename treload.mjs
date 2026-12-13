import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
const log=[];
p.on('framenavigated', f=>{ if(f===p.mainFrame()) log.push('NAV '+f.url().slice(0,120)); });
p.on('console', m=>{ const t=m.text(); if(/version|mismatch|reload|worker|crash|error|failed|lost/i.test(t)) log.push(m.type().toUpperCase()+' '+t.slice(0,160)); });
p.on('pageerror', e=>log.push('PAGEERROR '+String(e.message).slice(0,160)));
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
for (let i=1;i<=14;i++){
  await new Promise(r=>setTimeout(r,7000));
  let d='?';
  try{ d = await p.evaluate(()=>{ const g=window.__zahfGame; if(!g) return 'nohook';
    try{ return {tick:g.ticks(), cities:g.units('City').length, gold:String(g.myPlayer().gold?g.myPlayer().gold():0), tiles:g.myPlayer().numTilesOwned()}; }catch(e){return 'err';} }); }
  catch(e){ log.push('EVALFAIL '+String(e.message).slice(0,60)); break; }
  if (i%3===0 || (typeof d==='object' && d.cities>0)) console.log((i*7)+'s', JSON.stringify(d));
}
console.log('LOG:\n'+log.slice(0,25).join('\n'));
await b.close();
