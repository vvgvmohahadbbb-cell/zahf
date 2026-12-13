import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,10000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404); await new Promise(r=>setTimeout(r,6000));
await p.mouse.move(640,400);
for (let i=0;i<5;i++){ await p.mouse.wheel({deltaY: 350}); await new Promise(r=>setTimeout(r,120)); }
await new Promise(r=>setTimeout(r,20000));
const plan = await p.evaluate(()=>{
  const g=window.__zahfGame, t=window.__zahfTransform, W=g.width();
  const pt=u=>{const r=u.tile(); const s=t.worldToScreenCoordinates({x:r%W,y:(r/W)|0}); return {x:Math.round(s.x),y:Math.round(s.y)};};
  const cities=g.units('City').map(u=>({p:pt(u), mine:u.owner().id()===g.myPlayer().id()}));
  const me=g.myPlayer();
  return {mine:cities.filter(c=>c.mine).map(c=>c.p), foes:cities.filter(c=>!c.mine).map(c=>c.p), troops:me.troops()};
});
console.log('PLAN', JSON.stringify(plan).slice(0,200));
if (plan.foes.length) {
  const src = plan.mine.length ? plan.mine[0] : {x:640,y:400};
  const dst = plan.foes[0];
  await p.mouse.move(src.x,src.y); await p.mouse.down();
  await p.mouse.move(dst.x,dst.y,{steps:20}); await new Promise(r=>setTimeout(r,300)); await p.mouse.up();
  for (let i=0;i<14;i++){
    await new Promise(r=>setTimeout(r,3000));
    const r = await p.evaluate(()=>[...document.querySelectorAll('#zahf-settlements img')].filter(n=>n.src.includes('ruin')).length);
    if (r>0) { console.log('RUINS', r); break; }
  }
  await p.screenshot({path:'/downloads/zahf/ruin_try.png'});
}
await b.close();
