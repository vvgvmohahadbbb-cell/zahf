import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,14000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,1200)); }
await new Promise(r=>setTimeout(r,7000));
await p.screenshot({path:'/downloads/zahf/cream_play.png'});
// open settings via the gear
const gear = await p.evaluate(()=>{ const bs=[...document.querySelectorAll('button')]; const g=bs.find(b=>b.querySelector('svg')&&b.getBoundingClientRect().y<60&&b.getBoundingClientRect().x>1500); if(!g) return null; const r=g.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; });
if (gear) { await p.mouse.click(gear.x, gear.y); await new Promise(r=>setTimeout(r,2500)); }
await p.screenshot({path:'/downloads/zahf/cream_settings.png'});
console.log('gear', JSON.stringify(gear));
await b.close();
