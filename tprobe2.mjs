import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,12000));
const out = await p.evaluate(()=>{
  const g = window.__zahfGame;
  const r = {game: !!g, cls: document.documentElement.className};
  if (g) {
    const me = g.myPlayer?.() ?? null;
    r.me = !!me;
    if (me) {
      r.hasSpawned = typeof me.hasSpawned === 'function' ? me.hasSpawned() : 'no-fn';
      r.tiles = typeof me.numTilesOwned === 'function' ? me.numTilesOwned() : 'no-fn';
    }
  }
  return r;
});
console.log(JSON.stringify(out));
await b.close();
