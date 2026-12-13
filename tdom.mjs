import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage();
await p.setViewport({width:844,height:390,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,15000));
const out = await p.evaluate(()=>{
  const els=[...document.querySelectorAll('button, [role="button"], a')];
  return els.filter(e=>{const r=e.getBoundingClientRect(); return r.width>0&&r.height>0;})
    .map(e=>{const r=e.getBoundingClientRect(); return {cls:(e.className||'').toString().slice(0,70), w:Math.round(r.width), h:Math.round(r.height), y:Math.round(r.y)};})
    .filter(x=>x.h<40||x.w<40).slice(0,25);
});
console.log(JSON.stringify(out,null,0));
const fonts = await p.evaluate(()=>{
  const els=[...document.querySelectorAll('*')].filter(e=>e.children.length===0 && e.textContent.trim());
  const small=els.map(e=>{const cs=getComputedStyle(e); return {t:e.textContent.trim().slice(0,18), px:parseFloat(cs.fontSize), cls:(e.className||'').toString().slice(0,40)};}).filter(x=>x.px<12);
  return small.slice(0,15);
});
console.log(JSON.stringify(fonts,null,0));
await b.close();
