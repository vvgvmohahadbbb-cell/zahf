import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1000));
await p.mouse.click(636,404); await new Promise(r=>setTimeout(r,18000));
const d = await p.evaluate(()=>{
  const g=window.__zahfGame;
  const types=['City','Port','DefensePost','MissileSilo','Warship','Train'];
  const out={spawn:g.inSpawnPhase?g.inSpawnPhase():null, spawned:g.myPlayer().hasSpawned(), troops:g.myPlayer().troops(), tiles:g.myPlayer().numTilesOwned?g.myPlayer().numTilesOwned():null};
  for(const t of types){ try{ out[t]=g.units(t).length; }catch(e){ out[t]='err'; } }
  out.unitsIncoming = g.units? g.units('City').map(u=>({o:u.owner().id(),t:u.tile()})).slice(0,3):null;
  return out;
});
console.log(JSON.stringify(d));
await p.screenshot({path:'/downloads/zahf/diag.png'});
await b.close();
