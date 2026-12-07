// forks: force them often, try staying and switching, check commits and falls
const fs=require('fs');const h=fs.readFileSync(require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'),'utf8');new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1]);
const createSim=new Function(h.split('//SIM-START')[1].split('//SIM-END')[0]+';return createSim')();
const DEF={g:1400,heavy:1.9,float:0.45,pop:620,hold:1,spin:7,rail:1,challenge:1,vmin:180,look:1700};
for(const mode of['stay','switch','hoppy']){const res={forks:0,high:0,low:0,falls:0,hits:0,types:[0,0,0],sw:[0,0,0],minSep:1e9,endSep:1e9,slow:0};
for(const seed of[3,9,27,81,243,729]){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D;let lastP=null,started=null;
  for(let i=0;i<120*200;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};D.attn=1;D.lastInput=r.time;D.since.fork=Math.max(D.since.fork,30);
    const pc=sim.pieces[r.pi],t=pc.tracks[r.ti],fp=D.forkP;
    if(r.on&&!pc.curve){if(sim.tS(t,r.x)>0.1&&!r.onRail){inp.heavy=true;inp.holdMs=300}
      if((t.lip||pc.gap)&&t.x1-r.x<30)inp.jump=true;
      if(mode==='hoppy'&&i%90===0)inp.jump=true;
      if(fp&&mode==='switch'){const f=fp.fork,A=fp.tracks[0],B=fp.tracks[1];
        if(f.type===0){if(fp.x0-r.x<200&&fp.x0-r.x>0&&r.side>0)inp.emits.push({d:1,id:'f',chain:'',side:'L'})}      // go underneath before the split
        else if(pc===fp&&r.ti===0){const sep=sim.tY(B,r.x)-sim.tY(A,r.x);
          if(f.type===1){if(sep>20&&r.side>0)inp.emits.push({d:1,id:'f',chain:'',side:'L'});if(r.side<0&&sep>95){inp.heavy=true;inp.holdMs=300}}                                                     // hop onto the line coming down
          if(f.type===2){if(r.side>0&&B.live0-r.x<250)inp.emits.push({d:1,id:'f',chain:'',side:'L'});if(r.side<0&&sep>95){inp.heavy=true;inp.holdMs=300}}}}  // drop onto the line coming up
      if(r.side<0&&!fp&&!r.onRail)inp.emits.push({d:3,id:'f',chain:'',side:'L'})}
    const fk=r.forks,was=fp;sim.step(inp,1/120);
    if(r.v<150&&r.on)res.slow+=1/120;
    if(r.forks>fk){res.forks++;res[D.route]++;const f=was.fork;res.types[f.type]++;const sw=(f.type===0&&was.main===1)||(f.type&&was.main===1);if(sw)res.sw[f.type]++;
      const sep=Math.abs(sim.tY(was.tracks[0],r.x)-sim.tY(was.tracks[1],r.x));res.minSep=Math.min(res.minSep,sep);res.endSep=Math.min(res.endSep,Math.abs(was.tracks[0].y[was.tracks[0].n]-was.tracks[1].y[was.tracks[1].n]))}
    if(!isFinite(r.x+r.y+r.v))throw new Error('NaN')}
  res.falls+=r.falls;res.hits+=r.hits}
console.log(mode.padEnd(7),'forks',res.forks,'by type',res.types.join('/'),'switched',res.sw.join('/'),'| high',res.high,'low',res.low,'| falls',res.falls,'hits',res.hits,'| gap at commit min',res.minSep|0,'gap at far end min',res.endSep|0,'| crawling seconds',res.slow.toFixed(1))}
