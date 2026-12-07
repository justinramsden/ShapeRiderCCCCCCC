const fs=require('fs');const h=fs.readFileSync(require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'),'utf8');
const createSim=new Function(h.split('//SIM-START')[1].split('//SIM-END')[0]+';return createSim')();
const PACKS=new Function(h.split('//PACK-START')[1].split('//PACK-END')[0]+';return SHAPE_PACKS')();
const base=()=>({g:1400,heavy:1.9,float:0.45,pop:620,hold:1,spin:7,rail:1,challenge:1,vmin:180,look:1700,audit:true});
function runCard(name,bot,secs,extra){const sim=createSim(77,base(),PACKS.concat(extra||[])),r=sim.r,D=sim.D;D.force=name;let stuck=0,lastX=r.x,broke=false,maxAir=0,dist=0,px=r.x,py=r.y;
  for(let i=0;i<120*secs;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,rheld:false,emits:[],jump:false,drag:0,ult:0,rush:false,up:0};
    if(bot==='busy'){D.attn=1;D.lastInput=r.time;const pc=sim.pieces[r.pi];
      if(r.on&&!pc.curve){const t=pc.tracks[r.ti];if(sim.tS(t,r.x)>0.1&&!r.onRail){inp.heavy=true;inp.holdMs=300}if((t.lip||pc.gap)&&t.x1-r.x<30)inp.jump=true;if(i%240===0)inp.jump=true;if(r.onRail)inp.drag=-(r.bal*14+r.balNext*4)}
      else if(r.on)inp.heavy=Math.sin(r.ang)>0.2}
    sim.step(inp,1/120);if(!isFinite(r.x+r.y+r.v+r.vx+r.vy)){broke=true;break}
    dist+=Math.hypot(r.x-px,r.y-py);px=r.x;py=r.y;if(i%120===119){if(dist<40)stuck++;dist=0}if(!r.on)maxAir=Math.max(maxAir,r.air)}
  return{n:D.count[name]||0,falls:r.falls,hits:r.hits,stuck,broke,changed:sim.audit(),maxAir,zones:sim.zones.length,ev:sim.ev}}
const names=Object.keys(createSim(1,base(),PACKS).cards);let bad=0;
for(const name of names){const fails=[],notes=[];
  const a=runCard(name,'idle',45),b=runCard(name,'busy',45);
  for(const[k,x]of[['idle',a],['busy',b]]){if(x.broke)fails.push(k+': numbers broke');if(x.stuck>2)fails.push(k+': rider stuck');if(x.changed)fails.push(k+': track changed on screen '+x.changed+'x');if(!x.n)fails.push(k+': never appeared')}
  if(a.falls)fails.push('a rider who never touches the screen fell '+a.falls+'x');if(b.falls)notes.push('busy rider fell '+b.falls+'x');
  if(fails.length)bad++;console.log(name.padEnd(8),fails.length?'FAIL  '+fails.join('; '):'pass ',notes.join('; '),'| made',a.n+'/'+b.n,'| longest air',b.maxAir.toFixed(1)+'s')}
console.log(bad?bad+' card(s) failed':'all cards pass');
// natural play with the extras pack: does low gravity turn up, and is it safe?
for(const bot of['idle','busy']){let z=0,f=0,air=0;for(const seed of[5,6,7]){const sim=createSim(seed,base(),PACKS),r=sim.r,D=sim.D;let zs=0,inZ=0;
  for(let i=0;i<120*240;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,rheld:false,emits:[],jump:false,drag:0,ult:0,rush:false,up:0};
    if(bot==='busy'){D.attn=1;D.lastInput=r.time;const pc=sim.pieces[r.pi];if(r.on&&!pc.curve){const t=pc.tracks[r.ti];if(sim.tS(t,r.x)>0.1&&!r.onRail){inp.heavy=true;inp.holdMs=300}if((t.lip||pc.gap)&&t.x1-r.x<30)inp.jump=true;if(r.onRail)inp.drag=-(r.bal*14+r.balNext*4)}else if(r.on)inp.heavy=Math.sin(r.ang)>0.2}
    sim.step(inp,1/120);if(sim.gAt(r.x)<1000){inZ++;if(!r.on)air=Math.max(air,r.air)}}
  z+=D.count.lowg||0;f+=r.falls}
  console.log('natural',bot,'| low gravity zones in 12 min:',z,'| falls',f,'| longest air inside a zone',air.toFixed(1)+'s')}
