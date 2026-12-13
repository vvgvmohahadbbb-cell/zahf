import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,11000));
await p.screenshot({path:'/downloads/zahf/spawn_now.png'});
const bg = await p.evaluate(()=>{
  const out=[];
  let e=document.elementFromPoint(20,450);
  while(e && out.length<6){ const c=getComputedStyle(e); out.push({tag:e.tagName,id:e.id,cls:(e.className||'').toString().slice(0,50),bg:c.backgroundColor,bgi:c.backgroundImage.slice(0,80)}); e=e.parentElement; }
  return out;
});
console.log(JSON.stringify(bg,null,1));
await b.close();
