import puppeteer from 'puppeteer-core';
const port = process.env.PORT || '8097';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:'+port+'/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
for (let i=1;i<=10;i++){
  await new Promise(r=>setTimeout(r,9000));
  const d = await p.evaluate(()=>{
    const g=window.__zahfGame; if(!g) return 'nohook';
    try{ return {cities:g.units('City').length, tick:g.ticks(), nations:g.players().length,
      tiles:g.myPlayer().numTilesOwned(), spawned:g.myPlayer().hasSpawned()}; }catch(e){ return 'err:'+e.message; }
  });
  console.log(i*5+'s', JSON.stringify(d));
  if (d && d.cities>0) break;
}
await b.close();
