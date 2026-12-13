import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
p.on('pageerror', e=>console.log('PAGEERROR', String(e.message).slice(0,120)));
await p.goto('http://127.0.0.1:8097/zahf/?light=1&gold=400000', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
await new Promise(r=>setTimeout(r,22000));
const plan = await p.evaluate(()=>{
  const g=window.__zahfGame, t=window.__zahfTransform, W=g.width();
  const pt=u=>{const r=u.tile(); const s=t.worldToScreenCoordinates({x:r%W,y:(r/W)|0}); return {x:Math.round(s.x),y:Math.round(s.y)};};
  const cs=g.units('City').map(u=>pt(u));
  return {cities:cs.length, pts:cs, tick:g.ticks()};
});
console.log('PLAN', JSON.stringify(plan).slice(0,200));
const centre = async (pt)=>{
  const dx=640-pt.x, dy=400-pt.y;
  await p.mouse.move(640,400); await p.mouse.down();
  await p.mouse.move(640+dx, 400+dy, {steps:14}); await p.mouse.up();
  await new Promise(r=>setTimeout(r,1200));
};
if (plan.pts.length){
  await centre(plan.pts[0]);
  await p.screenshot({path:'/downloads/zahf/settle_play2.png'});
  console.log('SHOT play');
  await p.mouse.move(640,400);
  for (let k=0;k<3;k++){ await p.mouse.wheel({deltaY:-240}); await new Promise(r=>setTimeout(r,150)); }
  await new Promise(r=>setTimeout(r,1500));
  await p.screenshot({path:'/downloads/zahf/settle_pinch.png'});
  console.log('SHOT pinch');
}
let ruinShot=false;
for (let i=0;i<20;i++){
  await new Promise(r=>setTimeout(r,2500));
  const r = await p.evaluate(()=>{
    const imgs=[...document.querySelectorAll('#zahf-settlements img')].filter(n=>n.src.includes('ruin'));
    if(!imgs.length) return null;
    const n=imgs[0]; return {x:parseFloat(n.style.left)||0, y:parseFloat(n.style.top)||0};
  });
  if (r){ await centre(r); await p.screenshot({path:'/downloads/zahf/ruin_now.png'}); console.log('SHOT ruin at', i*2.5+'s'); ruinShot=true; break; }
}
console.log('RUIN SHOT', ruinShot);
await b.close();
