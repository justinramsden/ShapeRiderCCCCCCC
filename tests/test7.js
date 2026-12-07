const fs=require('fs');const h=fs.readFileSync(require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'),'utf8');
const src=h.split('//SIM-START')[1].split('//SIM-END')[0];
const createSim=new Function(src+';return createSim')();
const DEF={g:1400,heavy:1.9,float:0.45,pop:620,spin:7,rail:1,challenge:1,vmin:180,look:1700};
// a player who jumps every 1.6 s wherever they are and traces one shape straight away, then does nothing
function run(seed,chain,delay){
  const sim=createSim(seed,Object.assign({},DEF)),r=sim.r;let nextJump=1,tAir=0,done=false,id=0,hangT=0;const res={clean:0,sketchy:0,crash:0,none:0};let lastMsgT=0;
  for(let i=0;i<120*240;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};
    if(r.on){tAir=0;done=false;if(r.time>nextJump){inp.jump=true;nextJump=r.time+1.6}}
    else{tAir+=1/120;
      if(!done&&tAir>=delay){done=true;id++;let c='';const dirs=chain.split('').map(ch=>'RDLU'.indexOf(ch));
        // strokes arrive about 0.2 s apart, like a thumb
        st={dirs,k:0,next:0,id:'t'+id,c:''}}
      if(done&&st&&st.k<st.dirs.length&&tAir>=delay+st.next){const d=st.dirs[st.k];st.c+='RDLU'[d];inp.emits.push({d,id:st.id,chain:st.c,side:'R'});st.k++;st.next+=0.2;hangT=0.25}
      if(hangT>0){hangT-=1/120;inp.hang=true}}
    sim.step(inp,1/120);
    if(r.comboN!==(res.cn||0)){res.cn=r.comboN;if(r.combo.grade)res.sketchy++;else res.clean++;res.pts=(res.pts||0)+r.combo.pts}
    if(r.msgT>1.89&&r.time-lastMsgT>0.3&&/crash/.test(r.msg)){lastMsgT=r.time;res.crash++}
  }
  return res}
let st=null;
for(const [chain,delay] of [['DR',0.02],['DR',0.15],['DL',0.02],['DRU',0.02],['RDL',0.02],['R',0.02],['LRLRLRLR',0.02],['UDUDUD',0.02]]){
  const tot={clean:0,sketchy:0,crash:0,pts:0};for(const seed of[7,42,1234]){const x=run(seed,chain,delay);for(const k in tot)tot[k]+=x[k]||0}
  const n=tot.clean+tot.sketchy+tot.crash;console.log(chain.padEnd(4),'traced',delay,'s into the air:',`clean ${tot.clean} (${n?Math.round(100*tot.clean/n):0}%)  sketchy ${tot.sketchy}  crash ${tot.crash}  avg points ${n?Math.round(tot.pts/n):0}`)}
