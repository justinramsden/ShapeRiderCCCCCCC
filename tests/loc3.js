// can a rider who flips for underside coins collect the chests hung in the hollows?
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
let placed=0,got=0,falls=0,underT=0,tot=0;
for(const seed of[7,42,1234,99]){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+7),hold:0,useL1:false};
  D.loc='hollows';D.locEnd=1e9;let seen=new Set(),lpi=-1;
  for(let i=0;i<120*240;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};D.loc='hollows';D.locEnd=1e9;D.lootGap=Math.min(D.lootGap,14);bots.skilled(sim,st,inp);
    // flip under when underside coins or an underside chest are just ahead, come back up when there are none
    if(r.on&&!sim.pieces[r.pi].curve){const ahead=[];for(let k=r.pi;k<r.pi+3&&k<sim.pieces.length;k++){const q=sim.pieces[k],t=q.tracks[q.main];for(const c of q.coins)if(!c.got&&c.x>r.x&&c.x<r.x+260&&t&&c.y>sim.tY(t,c.x)+5)ahead.push(c);if(q.loot&&q.loot.under&&!q.loot.got&&q.loot.x>r.x&&q.loot.x<r.x+260)ahead.push(q.loot)}
      if(ahead.length){inp.emits=inp.emits.filter(e=>e.side!=='L');if(r.side>0)inp.emits.push({d:1,id:'f'+i,chain:'D',side:'L'});inp.jump=false}else if(!ahead.length&&r.side<0)inp.emits.push({d:3,id:'f'+i,chain:'U',side:'L'})}
    {const nb=sim.pieces.slice(r.pi,r.pi+3).some(q=>q.loot&&q.loot.under&&!q.loot.got&&q.loot.x>r.x-30&&q.loot.x<r.x+500);if(nb)inp.jump=false}
    if(r.side<0)underT+=1/120;tot+=1/120;
    sim.step(inp,1/120);
    for(let k=Math.max(0,r.pi-2);k<r.pi+3&&k<sim.pieces.length;k++){const q=sim.pieces[k];if(q.loot&&q.loot.under&&!seen.has(q)){seen.add(q);placed++}}}
  for(const q of seen)if(q.loot.got)got++;falls+=r.falls}
console.log('underside chests placed',placed,'collected',got,'| share of time under the line',(100*underT/tot).toFixed(0)+'%','| falls',falls);
