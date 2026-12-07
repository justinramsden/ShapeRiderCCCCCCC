const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(1200);
const st=()=>p.evaluate(()=>({up:noteUp&&noteUp.key,hold:noteHold,q:notes.length,idle:sim.D.idle,feat:sim.pieces[sim.r.pi].feat,ph:sim.pace().phase,t:+sim.r.time.toFixed(1),started}));
console.log('at load',JSON.stringify(await st()));await p.screenshot({path:'n_open.png'});
await p.locator('#tip').tap();await p.waitForTimeout(400);console.log('after tap 1',JSON.stringify(await st()));
await p.locator('#tip').tap();await p.waitForTimeout(400);console.log('after tap 2',JSON.stringify(await st()),'tip hidden',await p.evaluate(()=>tipEl.hidden));
await p.screenshot({path:'n_ready.png'});
// play; let the tutorial tips queue up, and log each one
await p.evaluate(()=>{begin();let id=0;window.lg=[];let was=null,holdAt=0,ackAt=0,wasHold=false;
  setInterval(()=>{const r=sim.r;sim.D.lastInput=r.time;if(r.time>8)r.tp=Math.max(r.tp,400);const pc=sim.pieces[r.pi];
    if(noteHold&&!wasHold)holdAt=r.time;wasHold=noteHold;
    if(noteUp&&noteUp!==was){was=noteUp;lg.push({key:noteUp.key,t:+r.time.toFixed(1),waited:+(r.time-holdAt).toFixed(1),on:pc.feat,I:+sim.D.I.toFixed(2),hazAhead:sim.pieces.slice(r.pi,r.pi+3).some(q=>q.feat==='spikes'||q.feat==='hole')});setTimeout(()=>{tipEl.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));ackAt=sim.r.time},1500)}
    if(ackAt&&sim.pieces[r.pi].ph==='build'){lg[lg.length-1].backIn=+(r.time-ackAt).toFixed(1);ackAt=0}
    if(r.on){if(!pc.curve){const t=pc.tracks[r.ti];const want=sim.tS(t,r.x)>0.08;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h');
      if((t.lip||pc.gap)&&t.x1-r.x<40&&r.v>400){tup('h');tdown('a'+(++id),560,150);setTimeout(()=>tup('a'+id),120)}}}},15)});
let shot=false;for(let i=0;i<1400;i++){const s2=await st();if(s2.up&&s2.started&&!shot){await p.screenshot({path:'n_tip.png'});shot=true}if(s2.t>110)break;await p.waitForTimeout(80)}
console.log(JSON.stringify(await p.evaluate(()=>lg)));console.log(JSON.stringify(await st()),'falls',await p.evaluate(()=>sim.r.falls),'errors',errs);
// tutorial off
await p.evaluate(()=>{const c=document.getElementById('c_tut');c.checked=false;c.dispatchEvent(new Event('change'));tip('zz','x')});console.log('off: queued',await p.evaluate(()=>notes.length));
await b.close()})()
