import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
const fails=[]; p.on('requestfailed', r=>fails.push(r.url()));
p.on('response', r=>{ if(r.status()>=400) fails.push(r.status()+' '+r.url()); });
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,10000));
const info = await p.evaluate(()=>{
  const b=getComputedStyle(document.body);
  const stack=[]; let e=document.elementFromPoint(30,500);
  while(e){ const c=getComputedStyle(e); stack.push({tag:e.tagName,id:e.id,cls:(e.className||'').toString().slice(0,40),bg:c.backgroundColor,bgi:c.backgroundImage.slice(0,60)}); e=e.parentElement; }
  return {bodyBg:b.backgroundColor, bodyImg:b.backgroundImage.slice(0,120), stack};
});
console.log(JSON.stringify(info,null,1).slice(0,1800));
console.log('FAILS', JSON.stringify(fails.slice(0,6)));
await b.close();
