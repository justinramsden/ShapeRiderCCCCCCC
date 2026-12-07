const fs=require('fs');const h=fs.readFileSync(require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'),'utf8');
const createSim=new Function(h.split('//SIM-START')[1].split('//SIM-END')[0]+';return createSim')();
const PACKS=new Function(h.split('//PACK-START')[1].split('//PACK-END')[0]+';return SHAPE_PACKS')();
let first=[],early=0,hz20=0,hz60=0;
for(let seed=1;seed<=30;seed++){const P={g:1400,heavy:1.9,float:0.45,pop:620,hold:1,spin:7,rail:1,challenge:1,vmin:180,look:1300},sim=createSim(seed,P,PACKS),r=sim.r;let t1=null;const seen=new Set();
  for(let i=0;i<120*62;i++){const t=i/120,inp={heavy:false,holdMs:0,flat:false,hang:false,rheld:false,emits:[],jump:false,drag:0,ult:0};
    if(t>2){const pc=sim.pieces[r.pi];if(r.on&&!pc.curve){const tr=pc.tracks[r.ti];if(sim.tS(tr,r.x)>0.1&&!r.onRail){inp.heavy=true;inp.holdMs=300}if((tr.lip||pc.gap)&&tr.x1-r.x<30)inp.jump=true;if(i%140===0)inp.jump=true;if(r.onRail)inp.drag=-(r.bal*14+r.balNext*4)}else if(r.on)inp.heavy=Math.sin(r.ang)>0.2}
    sim.step(inp,1/120);const pc=sim.pieces[r.pi];
    if(!seen.has(pc)){seen.add(pc);if(pc.feat==='spikes'||pc.feat==='hole'){const since=t-2;if(t1===null)t1=since;if(since<8)early++;if(since<20)hz20++;hz60++}}}
  first.push(t1===null?99:t1)}
first.sort((a,b)=>a-b);console.log('30 runs, first touch at 2 s. Seconds of play before the rider reaches the first spikes or gap: earliest',first[0].toFixed(1),'median',first[15].toFixed(1),'| hazards reached in the first 8 s of play:',early,'| in the first 20 s:',hz20,'| in the first 60 s:',hz60);
