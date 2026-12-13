import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,10000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
await new Promise(r=>setTimeout(r,3000));
const info = await p.evaluate(()=>{
  const g=window.__zahfGame;
  const keys=Object.getOwnPropertyNames(Object.getPrototypeOf(g)).filter(k=>/speed|tick|config/i.test(k));
  let gold=null; try{ gold = g.myPlayer().gold(); }catch(e){}
  return {keys, gold};
});
console.log(JSON.stringify(info));
await b.close();
