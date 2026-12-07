// Is the pacing cycle real? Rides with the skilled bot and reports, by the phase the RIDER was in: time share, mean intensity,
// stretch lengths, hits and falls, hazards met, and what the peaks and their set pieces were.
// node pace1.js [file] [bot] [secs]
const fs=require('fs');const file=process.argv[2]||require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'),botName=process.argv[3]||'skilled',secs=+process.argv[4]||300;
const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0].replace("require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html')",JSON.stringify(file));
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const tot={},all={peaks:{},fins:{},haz:0,secs:0,falls:0,hits:0,clean:0,pk:0,cards:{}};
for(const seed of[7,42,1234,99,5]){
  const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
  let cur='',t0=0,lf=0,lh=0,lpi=-1;const runs=[];
  for(let i=0;i<120*secs;i++){
    const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};
    bots[botName](sim,st,inp);sim.step(inp,1/120);
    const pc=sim.pieces[r.pi],ph=pc.ph===undefined?'old:'+D.phase:pc.ph;
    const o=tot[ph]=tot[ph]||{t:0,I:0,falls:0,hits:0,runs:[],haz:0};o.t+=1/120;o.I+=(D.I||0)/120;
    if(r.falls>lf){o.falls++;lf=r.falls}if(r.hits>lh){o.hits++;lh=r.hits}
    if(ph!==cur){if(cur)tot[cur].runs.push(r.time-t0);cur=ph;t0=r.time}
    if(r.pi!==lpi){lpi=r.pi;if(pc.feat==='spikes'||pc.feat==='hole'){o.haz++;all.haz++}
      if(pc.fin)all.fins[pc.pk+':'+pc.feat]=(all.fins[pc.pk+':'+pc.feat]||0)+1;
      if(pc.ph==='peak'&&sim.pieces[r.pi-1]&&sim.pieces[r.pi-1].ph!=='peak')all.peaks[pc.pk]=(all.peaks[pc.pk]||0)+1}
  }
  all.secs+=secs;all.falls+=r.falls;all.hits+=r.hits;if(sim.ev.peak!==undefined){all.pk+=D.peaks;all.clean+=sim.evLog.filter(e=>e.word==='peak'&&e.d).length}
  for(const k in D.count)all.cards[k]=(all.cards[k]||0)+D.count[k];
}
console.log(file.split('/').pop(),botName,all.secs+'s total | falls',all.falls,'hits',all.hits,'| hazards met per minute',(all.haz/all.secs*60).toFixed(1));
for(const k in tot){const o=tot[k],rs=o.runs.sort((a,b)=>a-b);
  console.log('  '+k.padEnd(10),'share',(100*o.t/all.secs).toFixed(0).padStart(3)+'%','meanI',(o.I/o.t).toFixed(2),'stretches',rs.length,'median',(rs[rs.length>>1]||0).toFixed(1)+'s','range',(rs[0]||0).toFixed(1)+'-'+(rs[rs.length-1]||0).toFixed(1),'| hazards',o.haz,'hits',o.hits,'falls',o.falls)}
console.log('  peaks by kind',JSON.stringify(all.peaks),'| set pieces',JSON.stringify(all.fins),'| peaks finished',all.pk);
console.log('  cards per minute',Object.keys(all.cards).map(k=>k+' '+(all.cards[k]/all.secs*60).toFixed(1)).join(', '));
