import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,11000));
const out = await p.evaluate(()=>{
  const pick=(x,y)=>{let e=document.elementFromPoint(x,y); const chain=[]; while(e && chain.length<5){chain.push({tag:e.tagName.toLowerCase(), id:e.id||'', cls:(e.className||'').toString().slice(0,50)}); e=e.parentElement;} return chain;};
  return {left:pick(60,82), right:pick(1220,22)};
});
console.log(JSON.stringify(out,null,1).slice(0,1400));
await b.close();
