// the dance-off with scripted riders: how long it takes, how many routines, strikes, mirrored strikes, the finale, falls
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
for(const [botName,sword] of [['skilled',0],['skilled',1],['clumsy',0],['random',0]])for(const seed of[7,42,1234]){
  const sim=createSim(seed,Object.assign({},DEF,{audit:true})),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
  let t0=-1,t1=-1,shows=0,ev=[],lastSt='',haz=0,lpi=-1,out='none',finS=-1;
  for(let i=0;i<120*300;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};
    if(r.time>15&&!D.bossN&&!D.enc){D.nextBoss='mirror';D.sinceCard.mirror=Math.max(D.sinceCard.mirror,150);D.sinceCard.ark=Math.max(D.sinceCard.ark,150);D.sinceCard.knot=Math.max(D.sinceCard.knot,150)}
    if(sword&&!D.bossN){r.own.sword=1;r.sword=3}
    bots[botName](sim,st,inp);
    const e=D.enc;
    sim.step(inp,1/120);
    if(e&&t0<0)t0=r.time;
    if(e&&e.st!==lastSt){if(e.st==='show')shows++;if(e.st==='finale')finS=r.time-t0;lastSt=e.st}
    if(e&&r.pi!==lpi){lpi=r.pi;const f=sim.pieces[r.pi].feat;if(f==='spikes'||f==='hole')haz++}
    if(e&&e.dead&&out==='none')out=['','undone','slain'][e.dead]+(e.t>95?' (escaped)':'');
    if(t0>=0&&!D.enc&&t1<0){t1=r.time;break}}
  const strikes=sim.evLog.filter(q=>q.word==='boss'&&q.feat==='strike').length;
  console.log(botName.padEnd(8),sword?'sword':'     ','seed',String(seed).padEnd(5),'| began',t0.toFixed(0)+'s, lasted',(t1-t0).toFixed(1)+'s | routines shown',shows,'strikes',strikes,'| finale reached at',finS>=0?finS.toFixed(1)+'s':'-','| result',out,'| hazards during',haz,'| falls',r.falls,'| changed on screen',sim.audit())}
