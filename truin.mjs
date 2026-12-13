import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,10000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404); await new Promise(r=>setTimeout(r,5000));
// found a city next to my spawn
const btn = await p.evaluate(()=>{ let h=null; document.querySelectorAll('button,[role="button"],[data-unit-type]').forEach(e=>{const t=(e.getAttribute('title')||'')+' '+(e.textContent||'').slice(0,16); if(!h && /مدين|city/i.test(t)){const r=e.getBoundingClientRect(); h={x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)};}}); return h; });
await new Promise(r=>setTimeout(r,8000));
await p.mouse.move(640,400);
for (let i=0;i<4;i++){ await p.mouse.wheel({deltaY: 350}); await new Promise(r=>setTimeout(r,150)); }
await new Promise(r=>setTimeout(r,25000));
const plan = await p.evaluate(()=>{
  const g=window.__zahfGame, t=window.__zahfTransform, W=g.width();
  const me=g.myPlayer(); const myId=me.id();
  const pt=u=>{const r=u.tile(); const s=t.worldToScreenCoordinates({x:r%W,y:(r/W)|0}); return {x:Math.round(s.x),y:Math.round(s.y)};};
  const cities=g.units('City');
  const all=cities.map(u=>({p:pt(u), mine:u.owner().id()===myId}));
  return {mine:all.filter(c=>c.mine).map(c=>c.p), foes:all.filter(c=>!c.mine && c.p.x>0 && c.p.y>0 && c.p.x<1280 && c.p.y<800).map(c=>c.p), troops:me.troops()};
});
console.log('PLAN', JSON.stringify(plan).slice(0,240));
if (plan.foes.length) {
  const src={x:640,y:400}, dst=plan.foes[0];
  await p.mouse.move(src.x,src.y); await p.mouse.down();
  await p.mouse.move(dst.x,dst.y,{steps:25}); await new Promise(r=>setTimeout(r,400)); await p.mouse.up();
  let found=false;
  for (let i=0;i<24;i++){
    await new Promise(r=>setTimeout(r,2500));
    const r = await p.evaluate(()=>({ruins:[...document.querySelectorAll('#zahf-settlements img')].filter(n=>n.src.includes('ruin')).length, total:document.querySelectorAll('#zahf-settlements img').length}));
    if (r.ruins>0) { console.log('RUINS', JSON.stringify(r)); found=true; break; }
  }
  if (!found) console.log('no ruin seen');
  await p.screenshot({path:'/downloads/zahf/ruin_try.png'});
}
await b.close();
