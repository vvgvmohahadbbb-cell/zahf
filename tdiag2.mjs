import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1000));
await p.mouse.click(636,404); await new Promise(r=>setTimeout(r,16000));
const d = await p.evaluate(()=>{
  const g=window.__zahfGame, me=g.myPlayer();
  const o={spawn:g.inSpawnPhase(), tiles:me.numTilesOwned?me.numTilesOwned():null};
  try{ o.myUnits = me.units? me.units().map(u=>u.type()).slice(0,8): 'n/a'; }catch(e){o.myUnits='err:'+e.message;}
  try{ o.allCity = g.units('City').length; }catch(e){o.allCity='err';}
  try{ o.types = ['City','Port','DefensePost','MissileSilo'].map(t=>t+':'+g.units(t).length).join(','); }catch(e){o.types='err';}
  o.settle = window.__zahfSettlements ? JSON.parse(JSON.stringify(window.__zahfSettlements.stats? window.__zahfSettlements.stats(): window.__zahfSettlements)) : null;
  return o;
});
console.log(JSON.stringify(d).slice(0,700));
await b.close();
