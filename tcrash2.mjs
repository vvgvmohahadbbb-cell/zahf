import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new', dumpio:false,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-logging=stderr','--v=0']});
const p = await b.newPage(); await p.setViewport({width:900,height:600});
p.on('error', e=>console.log('PAGE ERROR EVENT', String(e.message).slice(0,120)));
b.on('targetdestroyed', t=>console.log('TARGET DESTROYED', t.type(), t.url().slice(0,60)));
p.on('close', ()=>console.log('PAGE CLOSE'));
const cdp = await p.createCDPSession();
await cdp.send('Inspector.enable').catch(()=>{});
cdp.on('Inspector.targetCrashed', ()=>console.log('INSPECTOR TARGET CRASHED'));
await p.goto('http://127.0.0.1:8097/zahf/?light=1&gold=400000', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(450,300); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(452,302);
const t0=Date.now();
for (let i=1;i<=20;i++){
  await new Promise(r=>setTimeout(r,4500));
  try{ await p.evaluate(()=>1); }catch(e){ console.log(Math.round((Date.now()-t0)/1000)+'s EVALFAIL', String(e.message).slice(0,50)); break; }
}
console.log('END');
await b.close();
