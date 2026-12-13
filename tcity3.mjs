import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1000));
await p.mouse.click(636,404);
for (let i=1;i<=10;i++){
  await new Promise(r=>setTimeout(r,6000));
  const d = await p.evaluate(()=>{
    const g=window.__zahfGame; if(!g) return null;
    let cities=0, players=0, myUnits=0;
    try{ cities=g.units('City').length; }catch(e){ cities=-1; }
    try{ players=g.players().length; }catch(e){}
    try{ myUnits=g.myPlayer().units().length; }catch(e){}
    return {cities, players, myUnits, tiles:g.myPlayer().numTilesOwned?g.myPlayer().numTilesOwned():null, spawned:g.myPlayer().hasSpawned()};
  });
  console.log(i*6+'s', JSON.stringify(d));
  if (d && d.cities>0) break;
}
await p.screenshot({path:'/downloads/zahf/city_check.png'});
await b.close();
