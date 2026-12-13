import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new', dumpio:true,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-logging=stderr']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
let nav=0;
p.on('framenavigated', f=>{ if(f===p.mainFrame()) { nav++; console.log('NAV', nav, f.url().slice(0,60)); } });
p.on('error', e=>console.log('PAGEERROR-EVENT', String(e.message).slice(0,100)));
b.on('targetdestroyed', t=>console.log('TARGETDESTROYED', t.type()));
await p.goto('http://127.0.0.1:8097/zahf/?light=1&gold=400000', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
const t0=Date.now();
for (let i=1;i<=20;i++){
  await new Promise(r=>setTimeout(r,4500));
  try{ await p.evaluate(()=>1); }catch(e){ console.log(Math.round((Date.now()-t0)/1000)+'s EVALFAIL', String(e.message).slice(0,40), 'nav',nav); break; }
}
console.log('END nav', nav);
await b.close();
