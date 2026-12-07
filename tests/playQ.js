const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{begin();ptStart();let id=0,asked=null;
  setInterval(()=>{const r=sim.r;sim.D.lastInput=r.time;const pc=sim.pieces[r.pi];if(PT&&PT.cur&&PT.t<30)PT.t=Math.max(PT.t,PT.t+0.03);
    if(PT&&PT.ask&&PT.ask!==asked){asked=PT.ask;const i=asked.i;setTimeout(()=>{if(Math.random()<0.85)PB[i].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))},250+Math.random()*300)}
    if(r.on){if(!pc.curve){const t=pc.tracks[r.ti];const want=sim.tS(t,r.x)>0.08;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h');
      if((t.lip||pc.gap)&&t.x1-r.x<40&&r.v>400){tup('h');tdown('a'+(++id),560,150);setTimeout(()=>tup('a'+id),120)}}}},15)});
const seen={};for(let i=0;i<4000;i++){const s2=await p.evaluate(()=>({lay:document.body.dataset.lay,pt:!!PT,ask:!!(PT&&PT.ask),t:PT?PT.t:0}));
  if(s2.pt&&!seen[s2.lay]&&s2.ask){seen[s2.lay]=1;await p.screenshot({path:'q_'+s2.lay+'.png'})}if(!s2.pt)break;await p.waitForTimeout(60)}
console.log(await p.evaluate(()=>window.ptLine));console.log('falls',await p.evaluate(()=>sim.r.falls),'errors',errs,'layouts shot',Object.keys(seen).join(''));
await b.close()})()
