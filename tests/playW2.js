// a story line in the real page: it must wait for the wind-down, the paper wall, and a calm speed
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(800);await p.locator('#tip').tap();await p.waitForTimeout(300);
await p.evaluate(()=>{begin();shopT=performance.now()+1e9;setInterval(()=>{const r=sim.r;sim.D.lastInput=r.time},15)});
let asked=null,wall=null,shown=null,held=null;
for(let i=0;i<1500;i++){const q=await p.evaluate(()=>{const r=sim.r,pc=sim.pieces[r.pi];return{t:r.time,v:Math.round(r.speed),feat:pc.feat,up:!!(noteUp&&noteUp.kind==='story'&&!tipEl.hidden),hold:noteHold,msg:r.msg}});
  if(!asked&&q.t>22){await p.evaluate(()=>tip('test1','A test line from the Wayfarer.',null,'story','wayfarer'));asked=q}
  if(asked&&q.hold&&!held)held=q;
  if(asked&&q.feat==='restwall'&&!wall){wall=q;await p.screenshot({path:'sw_wall.png'})}
  if(q.up){shown=q;await p.waitForTimeout(300);await p.screenshot({path:'sw_text.png'});break}
  await p.waitForTimeout(50)}
console.log('asked t'+asked.t.toFixed(1)+' v'+asked.v,'| held',held&&('t'+held.t.toFixed(1)+' v'+held.v),'| wall',wall&&('t'+wall.t.toFixed(1)+' v'+wall.v),'| text',shown&&('t'+shown.t.toFixed(1)+' v'+shown.v+' after '+(shown.t-asked.t).toFixed(1)+'s'),'| errors',errs);await b.close()})()
