import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/?light=1&gold=400000', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
await new Promise(r=>setTimeout(r,22000));
const plan = await p.evaluate(()=>{
  const g=window.__zahfGame, t=window.__zahfTransform, W=g.width();
  const pt=u=>{const r=u.tile(); const s=t.worldToScreenCoordinates({x:r%W,y:(r/W)|0}); return {x:Math.round(s.x),y:Math.round(s.y)};};
  return {cities:g.units('City').length, pts:g.units('City').map(pt).slice(0,6),
    crest: !!document.getElementById('zahf-start-crest'),
    spawning: document.documentElement.classList.contains('zahf-spawning')};
});
console.log('PLAN', JSON.stringify(plan).slice(0,240));
const centre = async (pt)=>{
  const dx=640-pt.x, dy=400-pt.y;
  await p.mouse.move(640,400); await p.mouse.down();
  await p.mouse.move(640+dx, 400+dy, {steps:14}); await p.mouse.up();
  await new Promise(r=>setTimeout(r,1200));
};
if (plan.pts.length){
  await centre(plan.pts[0]);
  await p.screenshot({path:'/downloads/zahf/settle_play3.png'});
  console.log('SHOT play');
  try{
    await p.mouse.move(640,400);
    for (let k=0;k<3;k++){ await p.mouse.wheel({deltaY:-240}); await new Promise(r=>setTimeout(r,150)); }
    await new Promise(r=>setTimeout(r,1500));
    await p.screenshot({path:'/downloads/zahf/settle_pinch3.png'});
    console.log('SHOT pinch');
  }catch(e){ console.log('wheel fail', String(e.message).slice(0,60)); }
}
for (let i=0;i<16;i++){
  await new Promise(r=>setTimeout(r,2500));
  let r=null;
  try{ r = await p.evaluate(()=>{
    const imgs=[...document.querySelectorAll('#zahf-settlements img')].filter(n=>n.src.includes('ruin'));
    if(!imgs.length) return null;
    const n=imgs[0]; return {x:parseFloat(n.style.left)||0, y:parseFloat(n.style.top)||0};
  }); }catch(e){ console.log('eval fail'); break; }
  if (r){ await centre(r); await p.screenshot({path:'/downloads/zahf/ruin_now.png'}); console.log('SHOT ruin', i*2.5); break; }
}
await b.close();
