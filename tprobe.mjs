import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,11000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
await new Promise(r=>setTimeout(r,25000));
const out = await p.evaluate(()=>{
  const g = window.__zahfGame; if(!g) return 'no game';
  const r = {};
  try { r.keys = Object.getOwnPropertyNames(Object.getPrototypeOf(g)).filter(k=>/unit|player|city/i.test(k)); } catch(e){ r.keys=String(e); }
  try { r.all = g.units().length; } catch(e){ r.all = String(e).slice(0,60); }
  try { r.city = g.units('City').length; } catch(e){ r.city = String(e).slice(0,60); }
  try { r.players = g.players().length; } catch(e){ r.players = String(e).slice(0,60); }
  try { const me=g.myPlayer(); r.mine = me? me.units('City').length : 'noplayer'; } catch(e){ r.mine = String(e).slice(0,60); }
  return r;
});
console.log(JSON.stringify(out));
await b.close();
