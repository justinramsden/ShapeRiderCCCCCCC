const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(800);await p.locator('#tip').tap();await p.waitForTimeout(300);
await p.evaluate(()=>{const c=document.getElementById('c_tut');c.checked=false;c.dispatchEvent(new Event('change'));begin();let id=0;shopT=performance.now()+1e9;window.order=['wall','gnats','crawler','wall'];window.k=0;
  setInterval(()=>{const r=sim.r,D=sim.D;D.lastInput=r.time;if(r.time>6)D.force=order[Math.floor(r.time/7)%order.length];const pc=sim.pieces[r.pi];
    if(r.on&&!pc.curve){const t=pc.tracks[r.ti];const want=sim.tS(t,r.x)>0.08;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h')}},15)});
const shots={};for(let i=0;i<2500;i++){const q=await p.evaluate(()=>{const r=sim.r,ps=sim.pieces.slice(r.pi,r.pi+4);const w=ps.flatMap(q=>q.tracks.flatMap(t=>t.obs.filter(o=>o.kind&&o.x>r.x+150&&o.x<r.x+700)));
  return{paper:w.some(o=>o.kind==='paper'&&!o.hit),string:w.some(o=>o.kind==='string'&&!o.hit),torn:ps.flatMap(q=>q.tracks.flatMap(t=>t.obs)).some(o=>o.torn&&Math.abs(o.x-r.x)<300),gnat:sim.ents.some(e=>e.kind==='gnat'&&!e.dead&&e.x>r.x+150&&e.x<r.x+800),crawl:sim.ents.some(e=>e.kind==='crawler'&&!e.dead&&e.x>r.x+150&&e.x<r.x+800),t:r.time}});
  for(const k of['paper','string','torn','gnat','crawl'])if(q[k]&&!shots[k]){await p.screenshot({path:'en_'+k+'.png'});shots[k]=1}
  if(Object.keys(shots).length>=5||q.t>90)break;await p.waitForTimeout(60)}
console.log('shots',Object.keys(shots).join(','),'hits',await p.evaluate(()=>sim.r.hits),'errors',errs);await b.close()})()
