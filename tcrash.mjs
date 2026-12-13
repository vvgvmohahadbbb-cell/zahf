import puppeteer from 'puppeteer-core';
const W = Number(process.env.W||640), H = Number(process.env.H||400);
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:W,height:H});
let nav=0, crashed=false;
p.on('framenavigated', f=>{ if(f===p.mainFrame()) nav++; });
p.on('error', e=>{ crashed=true; console.log('TARGET CRASH', String(e.message).slice(0,80)); });
p.on('pageerror', e=>console.log('PAGEERROR', String(e.message).slice(0,100)));
await p.goto('http://127.0.0.1:8097/zahf/?light=1&gold=400000', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(W/2,H/2); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(W/2+2,H/2+2);
const t0=Date.now();
for (let i=1;i<=22;i++){
  await new Promise(r=>setTimeout(r,4500));
  let d;
  try{ d = await p.evaluate(()=>{ const g=window.__zahfGame; const m=performance.memory;
    return {heap:m?Math.round(m.usedJSHeapSize/1048576):-1, tick:g?g.ticks():null, cities:g?g.units('City').length:null}; }); }
  catch(e){ console.log(Math.round((Date.now()-t0)/1000)+'s EVALFAIL', String(e.message).slice(0,50), 'nav',nav,'crashed',crashed); break; }
  if (i%3===0) console.log(Math.round((Date.now()-t0)/1000)+'s', JSON.stringify(d), 'nav', nav);
}
console.log('END nav', nav, 'crashed', crashed);
await b.close();
