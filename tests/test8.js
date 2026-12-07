const fs=require('fs');const h=fs.readFileSync(require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'),'utf8');
const createSim=new Function(h.split('//SIM-START')[1].split('//SIM-END')[0]+';return createSim')();
const DEF={g:1400,heavy:1.9,float:0.45,pop:620,spin:7,rail:1,challenge:1,vmin:180,look:1700};
for(const mode of['balance','tricks','ignore']){let under=0,top=0,slips=0,pts=0,secs=0,gr=0,tid=0;
for(const seed of[3,9,27,81,243]){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D;let was=false,wasSlip=false;
  for(let i=0;i<120*150;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0,rush:false};D.attn=1;D.lastInput=r.time;D.since.split=99;
    const pc=sim.pieces[r.pi],nx=sim.pieces[r.pi+1];
    if(r.on&&nx&&nx.kinds&&nx.x0-r.x<200){const ri=nx.kinds.indexOf('rail');if(ri>=0){const want=ri===0?1:-1;if(r.side!==want)inp.emits.push({d:want>0?3:1,id:'f',chain:'',side:'L'})}}
    if(r.on&&(pc.gap||pc.tracks[r.ti].lip)&&pc.tracks[r.ti].x1-r.x<30)inp.jump=true;
    if(r.onRail&&mode==='tricks'){const ph=Math.round(r.time*120)%150;if(ph===0){tid++;inp.emits.push({d:1,id:'g'+tid,chain:'D',side:'R'})}else if(ph===20)inp.emits.push({d:0,id:'g'+tid,chain:'DR',side:'R'});else if(ph===40&&tid%2)inp.emits.push({d:3,id:'g'+tid,chain:'DRU',side:'R'})}
    if(r.onRail){secs+=1/120;if(mode!=='ignore')inp.drag=Math.max(-3,Math.min(3,-(r.bal*14+r.balNext*4)))}   // a thumb moving at most 360 px/s
    if(r.onRail&&!was){if(r.side<0)under++;else top++}was=r.onRail;
    const s=r.msg==='slipped'&&r.msgT>1.85;if(s&&!wasSlip)slips++;wasSlip=s;
    const before=r.score;sim.step(inp,1/120);if(/^rail/.test(r.msg)&&r.msgT>1.89)pts+=+r.msg.split('+')[1];
    if(!isFinite(r.x+r.bal))throw new Error('NaN')}gr+=r.grinds}
console.log(mode,'| rails on top',top,'underneath',under,'| seconds on rail',secs.toFixed(0),'avg',(secs/(top+under)).toFixed(1),'| slips',slips,'| points',pts,'| grind tricks',gr)}
