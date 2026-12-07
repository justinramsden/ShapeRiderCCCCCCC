// the rest stop in the real page: coins in hand, a sword or not; watch the guard come, what happens at the touch, and the shop after
// usage: node playG.js [sword]
const {chromium}=require('playwright');const sword=process.argv[2]==='sword';(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(800);await p.locator('#tip').tap();await p.waitForTimeout(300);
await p.evaluate(sw=>{begin();window.SW=sw;setInterval(()=>{const r=sim.r,D=sim.D;D.lastInput=r.time;if(r.coins<2000)r.coins=2000;if(SW&&!r.sword){r.own.sword=1;r.sword=3}if(r.time<20)shopT=-1e9},15)},sword);
const tag=sword?'gs_':'gn_',shots={};let shopAt=null,guardSeen=null,meet=null,msgs=new Set();
for(let i=0;i<1600;i++){const q=await p.evaluate(()=>{const r=sim.r,g=sim.ents.find(e=>e.kind==='guard');
    return{t:r.time,v:Math.round(r.speed),g:!!g&&!g.dead&&g.x>r.x+150&&g.x<r.x+420,gx:g?Math.round(g.x-r.x):null,dead:!!(g&&g.dead),shop:!!(noteUp&&noteUp.kind==='shop'&&!tipEl.hidden),fear:shopFear,msg:r.msg,ph:sim.pieces[r.pi].ph,
      prices:noteUp&&noteUp.kind==='shop'?sim.shop().map(o=>o.key+':'+o.price).join(' '):'',name:(document.querySelector('#tip em')||{}).textContent||''}});
  if(q.msg)msgs.add(q.msg);
  if(q.g&&!guardSeen){guardSeen=q;await p.screenshot({path:tag+'guard.png'})}
  if(q.dead&&!shots.dead){await p.waitForTimeout(250);await p.screenshot({path:tag+'kill.png'});shots.dead=1}
  if(q.shop&&!shopAt){shopAt=q;await p.waitForTimeout(400);await p.screenshot({path:tag+'shop.png'});break}
  await p.waitForTimeout(50)}
console.log(sword?'SWORD':'NO SWORD','| guard first seen',guardSeen&&('t'+guardSeen.t.toFixed(1)+' ahead '+guardSeen.gx),'| shop at',shopAt&&('t'+shopAt.t.toFixed(1)+' speed '+shopAt.v+' fear '+shopAt.fear+' name "'+shopAt.name+'"'),'\n  prices',shopAt&&shopAt.prices,'\n  messages',[...msgs].join(','),'\n  errors',errs);
// close the shop and check the fear has gone
if(shopAt){await p.evaluate(()=>shopClose());const f=await p.evaluate(()=>({fear:sim.r.fear,sf:shopFear,prices:sim.shop().map(o=>o.key+':'+o.price).join(' ')}));console.log('  after closing',JSON.stringify(f))}
await b.close()})()
