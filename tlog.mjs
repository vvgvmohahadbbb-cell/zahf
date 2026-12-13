import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
const errs=[];
p.on('console', m=>{ const t=m.text(); if(m.type()==='error'||/error|fail|undefined|NaN/i.test(t)) errs.push(m.type()+': '+t.slice(0,180)); });
p.on('pageerror', e=>errs.push('PAGEERROR: '+String(e.message).slice(0,200)));
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1000));
await p.mouse.click(636,404); await new Promise(r=>setTimeout(r,20000));
const d = await p.evaluate(()=>{
  const g=window.__zahfGame;
  return {tick: g.ticks?g.ticks():null, turn: g.currentTurn?g.currentTurn():null, tiles:g.myPlayer().numTilesOwned(), troops:g.myPlayer().troops(),
   players:g.players().map(pl=>({t:pl.type?pl.type():'?', tiles:pl.numTilesOwned(), units:pl.units().length})).slice(0,8)};
});
console.log('STATE', JSON.stringify(d));
console.log('ERRS', errs.slice(0,12).join('\n'));
await b.close();
