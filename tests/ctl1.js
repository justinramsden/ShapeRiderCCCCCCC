const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
function jump(script,seed=7){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r;sim.D.force='flow';let t=0,j0=-1,apex=0,y0=0,x0=0,res=null,states={},msg='';
  const mk=()=>({heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0,cut:false});
  for(let i=0;i<120*40;i++){const inp=mk();sim.D.lastInput=r.time;
    if(j0<0){inp.heavy=r.time<9.6&&r.time>8;if(r.time>10&&r.on&&r.v>330&&Math.abs(sim.tS(sim.pieces[r.pi].tracks[r.ti],r.x))<0.12){inp.jump=true;j0=i;y0=r.y;x0=r.x}}
    else{const ta=(i-j0)/120;script(inp,ta,i-j0);if(!r.on){apex=Math.max(apex,y0-r.y);states[r.state]=1;if(r.msg&&r.msg.indexOf('HANDS')>=0)msg=r.msg}
      else if(i-j0>5){res={apex:Math.round(apex),dist:Math.round(r.x-x0),air:+ta.toFixed(2),combo:r.combo&&r.time-r.combo.t<0.1?{pts:r.combo.pts,items:r.combo.items.map(q=>q.k+(q.code||q.n))}:null,states:Object.keys(states).join(''),msg:r.msg};break}}
    sim.step(inp,1/120)}
  return res}
const em=(d,id,chain,side)=>({d,id,chain,side});
const at=(k,n,f)=>k===n&&f();
console.log('plain jump          ',JSON.stringify(jump(()=>{})));
console.log('quick tap (cut 0.1s)',JSON.stringify(jump((inp,ta,k)=>{if(k===12)inp.cut=true})));
console.log('glide all the way   ',JSON.stringify(jump((inp,ta)=>{inp.flat=true})));
console.log('heavy from 0.15 s   ',JSON.stringify(jump((inp,ta)=>{inp.heavy=ta>0.15})));
console.log('heavy + glide       ',JSON.stringify(jump((inp,ta)=>{inp.heavy=ta>0.15;inp.flat=true})));
console.log('right Scoop         ',JSON.stringify(jump((inp,ta,k)=>{at(k,6,()=>inp.emits.push(em(1,'a','D','R')));at(k,14,()=>inp.emits.push(em(0,'a','DR','R')))})));
console.log('right Scoop + left roll at once',JSON.stringify(jump((inp,ta,k)=>{at(k,6,()=>{inp.emits.push(em(1,'a','D','R'));inp.emits.push(em(0,'l','R','L'))});at(k,14,()=>inp.emits.push(em(0,'a','DR','R')))})));
console.log('right Scoop + left Hook',JSON.stringify(jump((inp,ta,k)=>{at(k,6,()=>{inp.emits.push(em(1,'a','D','R'));inp.emits.push(em(1,'l','D','L'))});at(k,14,()=>{inp.emits.push(em(0,'a','DR','R'));inp.emits.push(em(2,'l','DL','L'))})})));
console.log('Scoop x4 in one jump',JSON.stringify(jump((inp,ta,k)=>{for(let q=0;q<4;q++){at(k,4+q*10,()=>inp.emits.push(em(1,'a'+q,'D','R')));at(k,8+q*10,()=>inp.emits.push(em(0,'a'+q,'DR','R')))}})));
