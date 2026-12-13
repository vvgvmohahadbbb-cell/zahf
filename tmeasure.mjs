import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/?light=1&gold=400000', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
await new Promise(r=>setTimeout(r,16000));
const d = await p.evaluate(()=>{
  const g=window.__zahfGame, t=window.__zahfTransform, W=g.width();
  const cities = g.units('City').map(u=>{ const r=u.tile(); const s=t.worldToScreenCoordinates({x:r%W,y:(r/W)|0}); return {x:Math.round(s.x), y:Math.round(s.y)}; });
  const sprites = [...document.querySelectorAll('#zahf-settlements img')].map(n=>({left:Math.round(parseFloat(n.style.left)||0), top:Math.round(parseFloat(n.style.top)||0), w:n.style.width, src:n.src.split('/').pop().slice(0,14)}));
  return {cities: cities.slice(0,6), sprites: sprites.slice(0,6), n:cities.length, ns:sprites.length,
    dpr: window.devicePixelRatio, cw: document.querySelector('canvas')?.width, ch: document.querySelector('canvas')?.height,
    vw: window.innerWidth, vh: window.innerHeight};
});
console.log(JSON.stringify(d,null,0).slice(0,900));
await b.close();
