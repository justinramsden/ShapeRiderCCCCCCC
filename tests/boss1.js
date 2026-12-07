const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
for(const [botName,sword] of [['skilled',0],['skilled',1],['clumsy',0],['random',0]])for(const seed of[7,42,1234]){
  const sim=createSim(seed,Object.assign({},DEF,{audit:true})),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
  let t0=-1,t1=-1,strikes=[],minGap=9999,out='none',hazDuring=0,lpi=-1;
  for(let i=0;i<120*300;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};
    if(r.time>15&&!D.bossN&&!D.enc){D.sinceCard.knot=Math.max(D.sinceCard.knot,150);D.sinceCard.mirror=Math.max(D.sinceCard.mirror,150);D.sinceCard.ark=Math.max(D.sinceCard.ark,150)}if(sword&&!D.bossN){r.own.sword=1;r.sword=3}
    bots[botName](sim,st,inp);const b0=sim.ev.boss;sim.step(inp,1/120);
    const e=D.enc;if(e&&t0<0)t0=r.time;if(e&&!e.dead)minGap=Math.min(minGap,e.gap);
    if(e&&r.pi!==lpi){lpi=r.pi;const f=sim.pieces[r.pi].feat;if(f==='spikes'||f==='hole')hazDuring++}
    if(sim.ev.boss>b0){const l=sim.evLog[sim.evLog.length-1];if(l.feat==='strike')strikes.push((r.time-t0).toFixed(1));else out=l.feat}
    if(t0>=0&&!D.enc&&t1<0){t1=r.time;break}}
  console.log(botName.padEnd(8),sword?'sword':'     ','seed',String(seed).padEnd(5),'| fight began',t0.toFixed(0)+'s lasted',(t1-t0).toFixed(1)+'s | strikes at',strikes.join(',')||'-','| closest',Math.round(minGap),'| result',out,'| hazards met during',hazDuring,'| falls',r.falls,'| track changed on screen',sim.audit())}
