// momentum: how pace and speed grow for each kind of rider, and whether going faster than ever brings falls
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const secs=+process.argv[2]||480;
for(const botName of['skilled','random','clumsy'])for(const seed of[7,42]){
  const sim=createSim(seed,Object.assign({},DEF,{audit:true})),r=sim.r,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
  const mins=[];let vs=0,vn=0,maxP=1,maxV=0;
  for(let i=0;i<120*secs;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots[botName](sim,st,inp);sim.step(inp,1/120);
    vs+=r.speed;vn++;maxP=Math.max(maxP,r.pace);maxV=Math.max(maxV,r.speed);if(i%(120*60)===120*60-1){mins.push('x'+r.pace.toFixed(2)+'/'+Math.round(vs/vn));vs=vn=0}}
  console.log(botName.padEnd(8),seed,'| each minute (pace/avg speed):',mins.join(' '),'| top pace',maxP.toFixed(2),'top speed',Math.round(maxV),'| falls',r.falls,'hits',r.hits,'| changed on screen',sim.audit())}
