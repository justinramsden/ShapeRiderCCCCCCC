// a pretend boss: a pack card that takes the stage for 10 s, deals only whoops and bowls, then hands back to relax
const fs=require('fs');const botName='skilled';
const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const pack=api=>{api.card('boss',{kind:'encounter',first:20,intensity:0.8,weight:c=>c.since('boss')>=45&&c.D.phase==='build'&&!c.calm&&!c.D.landing?5:0,
  build(){api.takeover({name:'boss',until:api.r.time+10,plain:false,intensity:0.8,exit:'relax',deal:(c,w)=>api.D.last==='whoop'?'bowl':'whoop'});return api.build('flow')}})};
let bad=0;
for(const seed of[7,42,1234]){const sim=createSim(seed,Object.assign({},DEF,{audit:true}),[pack]),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
  let lpi=-1,cur='',seq=[],t0=0,inTake=0,other=0,names={};
  for(let i=0;i<120*240;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots[botName](sim,st,inp);sim.step(inp,1/120);
    const pa=sim.pace();if(pa.take)names[pa.take]=1;
    const pc=sim.pieces[r.pi];if(r.pi!==lpi){lpi=r.pi;if(pc.ph==='take'&&sim.pieces[r.pi-1]&&sim.pieces[r.pi-1].feat==='flow'&&0){}
      if(pc.ph!==cur){seq.push(cur+':'+(r.time-t0).toFixed(0));cur=pc.ph;t0=r.time}}}
  // pieces made during a boss takeover should be whoops and bowls only
  let boss=0;for(let i=1;i<sim.pieces.length;i++){const p=sim.pieces[i];if(p.ph==='take'&&(p.feat==='whoop'||p.feat==='bowl'))inTake++;}
  console.log('seed',seed,'bosses',D.count.boss||0,'| pieces dealt by the boss',inTake,'| track changed on screen',sim.audit(),'| falls',r.falls,'hits',r.hits,'| takeovers seen',Object.keys(names).join(','));
  console.log('   ',seq.slice(1,40).join(' '));if(sim.audit()||r.falls)bad++}
console.log(bad?'FAIL':'ok');
