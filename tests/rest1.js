// rest stops: a page-like loop asks for a stop at calm moments, alternating shop (guard) and story (paper wall), and reports
// how long until the text could show, how fast the rider was going at the barrier and when the text came, and how each barrier was passed.
// usage: node rest1.js [secs] [sword]
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const secs=+process.argv[2]||600,withSword=process.argv[3]==='sword';
for(const botName of['skilled','random','clumsy'])for(const seed of[7,42]){
  const sim=createSim(seed,Object.assign({},DEF,{audit:true})),r=sim.r,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
  if(withSword){r.own.sword=1;r.sword=3}
  let stop=null,last=-60,n=0,k=0;const res=[];
  for(let i=0;i<120*secs;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots[botName](sim,st,inp);sim.step(inp,1/120);
    const pa=sim.pace();
    if(!stop&&r.time-last>100&&(pa.phase==='relax'||pa.phase==='fade')&&r.on&&pa.I<0.65&&!pa.take&&!r.ult){
      const bar=k++%2?'wall':'guard';stop={bar,t0:r.time,v0:r.speed,vBar:0,vMax:0,b0:r.bumps,k0:r.kills,h0:r.hits,s0:r.score};sim.hold(true,bar)}
    if(stop){const pc=sim.pieces[r.pi];
      if(pc.ph==='pause')stop.vMax=Math.max(stop.vMax,r.speed);
      if(!stop.vBar&&(pc.feat==='guardpost'||pc.feat==='restwall'))stop.vBar=r.speed;
      if(!stop.done&&r.on&&pc.ph==='pause'&&pc.ready&&r.speed<=560){stop.done=r.time;stop.vText=r.speed;stop.msg=r.msg}
      if(stop.done&&r.time-stop.done>3){sim.hold(false);last=r.time;
        res.push(stop.bar[0]+' '+(stop.done-stop.t0).toFixed(1)+'s v'+Math.round(stop.v0)+'>'+Math.round(stop.vBar)+'>'+Math.round(stop.vText)+(r.kills>stop.k0?' KILL':r.bumps>stop.b0?' bump':'')+(r.hits>stop.h0?' HIT':''));stop=null}
      else if(r.time-stop.t0>40){res.push(stop.bar[0]+' STUCK');sim.hold(false);last=r.time;stop=null}}}
  console.log(botName.padEnd(8),seed,'| falls',r.falls,'| kills',r.kills,'fear',r.fear,'bumps',r.bumps,'hits',r.hits,'| changed on screen',sim.audit());
  console.log('   ',res.join(' | '))}
