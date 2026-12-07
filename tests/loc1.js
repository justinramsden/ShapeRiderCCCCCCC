// regions: how long each lasts as ridden, what its ground looks like, coins, underside runs, chests, and safety
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const botName=process.argv[2]||'skilled',secs=+process.argv[3]||480;
const per={},seqs=[];let shortBy={},falls=0,hits=0,chests={},chestGot={},summits=[],minUnder=99,underRuns=0,crashes=0;
for(const seed of[7,42,1234]){
  const sim=createSim(seed,Object.assign({},DEF,{audit:true})),r=sim.r,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
  let cur='',t0=0,seq=[],lpi=-1,ln=r.loots;
  for(let i=0;i<120*secs;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots[botName](sim,st,inp);sim.step(inp,1/120);
    const pc=sim.pieces[r.pi],L=pc.loc||'?';const o=per[L]=per[L]||{t:0,v:0,coins:0,seen:0,air:0,pieces:{}};o.t+=1/120;o.v+=r.speed/120;if(!r.on)o.air+=1/120;
    if(L!==cur){if(cur)seq.push(cur+' '+(r.time-t0).toFixed(0)+'s');cur=L;t0=r.time}
    if(r.pi!==lpi){lpi=r.pi;o.pieces[pc.feat]=(o.pieces[pc.feat]||0)+1;o.seen+=pc.coins.length;
      if(pc.loot){chests[pc.loot.at]=(chests[pc.loot.at]||0)+1;pc.loot._c=1}
      if(pc.summit){const t=pc.tracks[0];let mx=-1e9,mn=1e9;for(const y of t.y){mx=Math.max(mx,y);mn=Math.min(mn,y)}summits.push({drop:Math.round(mx-t.y[0]),climb:Math.round(mx-pc.summit.y),len:Math.round(t.x1-t.x0)})}
      // underside runs: consecutive coins below the line on this piece
      const t=pc.tracks[pc.main];if(!t||pc.curve)continue;let run=0;for(const c of pc.coins.slice().sort((a,b)=>a.x-b.x)){const under=c.x>=t.x0&&c.x<=t.x1&&c.y>sim.tY(t,c.x)+5;if(under)run++;else{if(run){minUnder=Math.min(minUnder,run);underRuns++;if(run<4)shortBy[pc.feat]=(shortBy[pc.feat]||0)+1}run=0}}if(run){minUnder=Math.min(minUnder,run);underRuns++;if(run<4)shortBy[pc.feat]=(shortBy[pc.feat]||0)+1}}
    if(r.loots>ln){ln=r.loots;const q=sim.pieces.slice(Math.max(0,r.pi-3),r.pi+2).find(q=>q.loot&&q.loot.got&&q.loot._c===1);if(q){q.loot._c=2;chestGot[q.loot.at]=(chestGot[q.loot.at]||0)+1}}}
  seq.push(cur+' '+(r.time-t0).toFixed(0)+'s');seqs.push('seed '+seed+': '+seq.join(' > '));falls+=r.falls;hits+=r.hits;
  for(const L in per)per[L].coins+=0;if(sim.audit())crashes+=sim.audit();
  per._got=(per._got||0)+r.coins}
console.log(botName,secs+'s x3 | falls',falls,'hits',hits,'| track changed on screen',crashes);
for(const q of seqs)console.log(' ',q);
for(const L in per){if(L[0]==='_')continue;const o=per[L];console.log('  '+L.padEnd(9),'time',(o.t|0)+'s','avg speed',Math.round(o.v/o.t),'air',(100*o.air/o.t|0)+'%','coins offered/min',Math.round(o.seen/o.t*60),'|',Object.entries(o.pieces).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' '+v).join(', '))}
console.log('  chests placed',JSON.stringify(chests),'collected',JSON.stringify(chestGot));
console.log("  underside runs",underRuns,"shortest",minUnder,"short runs by piece",JSON.stringify(shortBy));
console.log('  summits',summits.length,summits.slice(0,8).map(q=>'drop '+q.drop+' climb '+q.climb+' len '+q.len).join(' | '));
