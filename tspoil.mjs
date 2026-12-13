import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,9000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1000));
await p.mouse.click(636,404);
await p.mouse.move(640,400);
for (let i=0;i<3;i++){ await p.mouse.wheel({deltaY: 320}); await new Promise(r=>setTimeout(r,120)); }
let plan=null;
for (let i=0;i<12;i++){
  await new Promise(r=>setTimeout(r,2000));
  plan = await p.evaluate(()=>{
    const g=window.__zahfGame; if(!g) return null;
    const t=window.__zahfTransform, W=g.width();
    const pt=u=>{const r=u.tile(); const s=t.worldToScreenCoordinates({x:r%W,y:(r/W)|0}); return {x:Math.round(s.x),y:Math.round(s.y)};};
    const cs=g.units('City').map(u=>({p:pt(u), mine:u.owner().id()===g.myPlayer().id()}));
    return {mine:cs.filter(c=>c.mine).map(c=>c.p), foes:cs.filter(c=>!c.mine).map(c=>c.p), troops:g.myPlayer().troops()};
  });
  if (plan && plan.mine.length && plan.foes.length) break;
}
console.log('PLAN', JSON.stringify(plan||{}).slice(0,200));
let shot=false;
if (plan && plan.mine.length && plan.foes.length){
  const src=plan.mine[0];
  plan.foes.sort((a,b)=>Math.hypot(a.x-src.x,a.y-src.y)-Math.hypot(b.x-src.x,b.y-src.y));
  const dst=plan.foes[0];
  await p.mouse.move(src.x,src.y); await p.mouse.down();
  await p.mouse.move(dst.x,dst.y,{steps:16}); await new Promise(r=>setTimeout(r,250)); await p.mouse.up();
  for (let i=0;i<150;i++){
    await new Promise(r=>setTimeout(r,200));
    const r = await p.evaluate(()=>({n:[...document.querySelectorAll('#zahf-settlements img')].filter(n=>n.src.includes('ruin')).length,
      modal: !!document.querySelector('.modal, dialog[open]')}));
    if (r.n>0 && !r.modal){ console.log('RUINS',r.n,'at',(i*0.2).toFixed(1)); await p.screenshot({path:'/downloads/zahf/ruin_now.png'}); shot=true; break; }
  }
}
console.log('SHOT', shot);
await b.close();
