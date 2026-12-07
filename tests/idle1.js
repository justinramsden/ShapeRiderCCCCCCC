const fs=require('fs');const h=fs.readFileSync(require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'),'utf8');
const createSim=new Function(h.split('//SIM-START')[1].split('//SIM-END')[0]+';return createSim')();
const PACKS=new Function(h.split('//PACK-START')[1].split('//PACK-END')[0]+';return SHAPE_PACKS')();
const base=()=>({g:1400,heavy:1.9,float:0.45,pop:620,hold:1,spin:7,rail:1,challenge:1,vmin:180,look:1700});
const look=(sim,P,st)=>{const tw=sim.D.idle?950:Math.max(1100,Math.min(2300,1000+sim.r.speed*0.9));st.vw+=(tw-st.vw)*0.015;P.look=st.vw*0.74+(sim.D.rest?70:320)};
const reach=(sim,p)=>p.coins.filter(c=>{const t=p.tracks[p.main];return !p.curve&&Math.abs(c.y-sim.tY(t,c.x))<52}).length;
let agg={startReach:0,idleReach:0,idleJump:0,idlePieces:0,tempt:0,hitsIdle:0,fallsIdle:0,toCalm:[],v:[],resume:[]};
for(const seed of[1,2,3,4,5,6]){const P=base(),sim=createSim(seed,P,PACKS),r=sim.r,D=sim.D,st={vw:1300};const step0=sim.step;sim.step=(i,d)=>{look(sim,P,st);step0(i,d)};
  // start-up: nothing touched for 12 s
  for(let i=0;i<120*12;i++)sim.step({heavy:false,holdMs:0,flat:false,hang:false,rheld:false,emits:[],jump:false,drag:0,ult:0},1/120);
  for(const p of sim.pieces)agg.startReach+=reach(sim,p);const startFeat=sim.pieces.map(p=>p.feat).filter(f=>f!=='idle'&&f!=='flow').length;agg.startOther=(agg.startOther||0)+startFeat;
  // 40 s of busy play
  for(let i=0;i<120*40;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,rheld:false,emits:[],jump:false,drag:0,ult:0};const pc=sim.pieces[r.pi];
    if(r.on&&!pc.curve){const t=pc.tracks[r.ti];if(sim.tS(t,r.x)>0.1&&!r.onRail){inp.heavy=true;inp.holdMs=300}if((t.lip||pc.gap)&&t.x1-r.x<30)inp.jump=true;if(i%150===0)inp.jump=true;if(r.onRail)inp.drag=-(r.bal*14+r.balNext*4)}else if(r.on)inp.heavy=Math.sin(r.ang)>0.2;
    sim.step(inp,1/120)}
  // stop touching for 25 s
  const t0=r.time,h0=r.hits,f0=r.falls,n0=sim.pieces.length;let calmAt=null,vs=0,vn=0;
  for(let i=0;i<120*25;i++){sim.step({heavy:false,holdMs:0,flat:false,hang:false,rheld:false,emits:[],jump:false,drag:0,ult:0},1/120);
    if(calmAt===null&&sim.pieces[r.pi].feat==='idle')calmAt=r.time-t0;if(r.time-t0>12){vs+=r.speed;vn++}}
  agg.toCalm.push(calmAt);agg.v.push(vs/vn|0);agg.hitsIdle+=r.hits-h0;agg.fallsIdle+=r.falls-f0;
  for(const p of sim.pieces)if(p.feat==='idle'){agg.idlePieces++;agg.idleReach+=reach(sim,p);agg.idleJump+=p.coins.length-reach(sim,p)}
  // touch again: how long until the ground under the rider is no longer resting ground?
  const t1=r.time;let back=null;for(let i=0;i<120*15;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,rheld:false,emits:[],jump:i%120===0,drag:0,ult:0};const pc=sim.pieces[r.pi];if(r.on&&!pc.curve&&sim.tS(pc.tracks[r.ti],r.x)>0.1){inp.heavy=true;inp.holdMs=300}sim.step(inp,1/120);if(back===null&&sim.pieces[r.pi].feat!=='idle')back=r.time-t1}
  agg.resume.push(back)}
console.log('start-up, 12 s untouched: coins within reach',agg.startReach,'| pieces that are not plain or resting',agg.startOther);
console.log('after stopping: seconds until the rider is on resting ground',agg.toCalm.map(x=>x===null?'never':x.toFixed(1)).join(' '),'| speed while resting',agg.v.join(' '));
console.log('resting ground: pieces',agg.idlePieces,'| coins within reach',agg.idleReach,'| coins a hop above',agg.idleJump,'| hits while idle',agg.hitsIdle,'falls while idle',agg.fallsIdle);
console.log('after touching again: seconds until back on normal ground',agg.resume.map(x=>x===null?'never':x.toFixed(1)).join(' '));
