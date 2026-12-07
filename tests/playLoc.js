const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(800);await p.locator('#tip').tap();await p.waitForTimeout(300);
await p.evaluate(()=>{const c=document.getElementById('c_tut');c.checked=false;c.dispatchEvent(new Event('change'));begin();let id=0;shopT=performance.now()+1e9;window.force='meadow';
  setInterval(()=>{const r=sim.r,D=sim.D;D.lastInput=r.time;D.loc=force;D.locEnd=1e9;D.lootGap=Math.min(D.lootGap,12);const pc=sim.pieces[r.pi];
    if(r.on&&!pc.curve){const t=pc.tracks[r.ti];const want=sim.tS(t,r.x)>0.08;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h');
      if((t.lip||pc.gap)&&t.x1-r.x<40&&r.v>400){tup('h');tdown('a'+(++id),560,150);setTimeout(()=>tup('a'+id),120)}}},15)});
for(const L of['dunes','peaks','terraces','hollows','meadow']){await p.evaluate(L=>{force=L},L);
  // wait until the rider is on this region's ground, then for a moment worth a picture
  for(let i=0;i<400;i++){if(await p.evaluate(L=>sim.pieces[sim.r.pi].loc===L,L))break;await p.waitForTimeout(50)}
  let best=null;for(let i=0;i<120;i++){const q=await p.evaluate(L=>{const r=sim.r,ps=sim.pieces.slice(r.pi,r.pi+5);return{sum:ps.some(q=>q.feat==='summit'&&q.summit&&q.summit.x>r.x+200&&q.summit.x<r.x+1100),loot:ps.some(q=>q.loot&&!q.loot.got&&q.loot.x>r.x+250&&q.loot.x<r.x+1000),under:ps.some(q=>q.coins.some(c=>!c.got&&c.x>r.x+150&&c.x<r.x+900&&c.y>sim.tY(q.tracks[q.main],c.x)+5)),loc:sim.pieces[r.pi].loc}},L);
    if(q.loc!==L)break;if((L==='peaks'&&(q.sum||q.loot))||(L==='hollows'&&(q.loot||q.under))||(L!=='peaks'&&L!=='hollows'&&i>40)){best=q;break}await p.waitForTimeout(100)}
  await p.screenshot({path:'loc_'+L+'.png'});console.log(L,JSON.stringify(best))}
console.log('errors',errs);await b.close()})()
