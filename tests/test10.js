const fs=require('fs');const h=fs.readFileSync(require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'),'utf8');
const createSim=new Function(h.split('//SIM-START')[1].split('//SIM-END')[0]+';return createSim')();
const DEF={g:1400,heavy:1.9,float:0.45,pop:620,hold:1,spin:7,rail:1,challenge:1,vmin:180,look:1700};
for(const mode of['natural','circle','mix','late']){let tot={yos:0,pts:0,falls:0,hits:0,crash:0,jumps:0};
for(const seed of[3,9,27]){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D;let k=0,tl=0,id=0,chain='';
  for(let i=0;i<120*180;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,rheld:false,emits:[],jump:false,drag:0,ult:0};D.attn=1;D.lastInput=r.time;
    if(mode!=='natural'&&r.yoJ<=0){r.yoJ=3;r.yoT=15}
    const pc=sim.pieces[r.pi];
    if(r.on){k=0;tl=0;chain='';id++;if(!pc.curve){const t=pc.tracks[r.ti];if(sim.tS(t,r.x)>0.1&&!r.onRail){inp.heavy=true;inp.holdMs=300}if((t.lip||pc.gap)&&t.x1-r.x<30)inp.jump=true;if(mode==='natural'&&i%200===0)inp.jump=true}else inp.heavy=Math.sin(r.ang)>0.2}
    else if(r.yj){const land=r.vy>0&&sim.groundY(r.x)-r.y<(mode==='late'?30:150);inp.rheld=!land;inp.hang=!land;
      if(!land&&r.air>0.08&&r.air-tl>=0.22){tl=r.air;const seq=mode==='mix'?[0,1,2,3,2,1]:[0,1,2,3];const d=seq[k%seq.length];chain+='RDLU'[d];inp.emits.push({d,id:'y'+id,chain,side:'R'});k++}}
    const f=r.msg;sim.step(inp,1/120);if(r.msg==='crash'&&f!=='crash')tot.crash++;
    if(!isFinite(r.x+r.y+r.v+sim.yo.qx+sim.yo.ux))throw new Error('NaN')}
  tot.yos+=r.yos;tot.pts+=r.yoPts;tot.falls+=r.falls;tot.hits+=r.hits;tot.jumps+=r.airs}
console.log(mode.padEnd(8),'crates',tot.yos,'| yo-yo points',tot.pts,'| falls',tot.falls,'hits',tot.hits,'crashes',tot.crash)}
