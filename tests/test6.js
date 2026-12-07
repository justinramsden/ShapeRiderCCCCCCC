const fs=require('fs');const h=fs.readFileSync(require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'),'utf8');
const src=h.split('//SIM-START')[1].split('//SIM-END')[0];
const createSim=new Function(src+';return createSim')();
const t5=fs.readFileSync('test5.js','utf8');
const bots=new Function('return '+t5.split('const bots=')[1].split('\nfunction run')[0].trim().replace(/;$/,''))();
function lcg(seed){let rs=seed>>>0;return()=>{rs=(rs*1664525+1013904223)>>>0;return rs/4294967296}}
const DEF={g:1400,heavy:1.9,float:0.45,pop:620,spin:7,rail:1,challenge:1,vmin:180,look:1700};
// a middling player: plays like the skilled script but simply fails to react to a share of hazards and lips
function medium(miss){const seen=new Map();return(sim,st,inp)=>{
  const r=sim.r,p=sim.pieces[r.pi],t=p.tracks[r.ti];
  if(r.on){const hide=o=>{if(!seen.has(o))seen.set(o,st.rnd()<miss);return seen.get(o)};
    const saved=t.obs;t.obs=t.obs.filter(o=>!hide(o));const lipKey=p;const skipLip=(t.lip||p.gap)&&hide(lipKey);
    bots.skilled(sim,st,inp);t.obs=saved;if(skipLip)inp.jump=false}
  else bots.skilled(sim,st,inp)}}
for(const [miss,seed] of [[0.3,7],[0.3,42],[0.55,7]]){
  const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*31+5),hold:0,useL1:true},bot=medium(miss);
  let line='',lf=0,lh=0,sumv=0,n=0;const rows=[];
  for(let i=0;i<120*300;i++){const inp={heavy:false,holdMs:0,flat:false,emits:[],jump:false,drag:0,ult:0};bot(sim,st,inp);sim.step(inp,1/120);sumv+=r.speed;n++;
    if(!isFinite(r.x+r.y+r.v+D.skill))throw new Error('NaN');
    if((i+1)%(120*10)===0){rows.push(`${(i+1)/120|0}s sk${D.skill.toFixed(2)} d${D.d.toFixed(2)} st${D.stress.toFixed(2)} ${D.phase[0]} v${sumv/n|0}/${D.vt|0} F${r.falls-lf} H${r.hits-lh}`);lf=r.falls;lh=r.hits;sumv=0;n=0}}
  console.log(`\n== medium (misses ${miss*100}%) seed ${seed}: falls ${r.falls} hits ${r.hits} coins ${r.coins} tp ${r.tp} style ${r.score} ults ${r.ults} outcomes ${D.n}`);
  console.log(rows.join('\n').replace(/\n/g,' | ').match(/.{1,230}(\||$)/g).join('\n'));
  console.log('   drew '+JSON.stringify(D.count));
}
