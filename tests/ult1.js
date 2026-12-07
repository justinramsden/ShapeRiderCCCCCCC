// FLOW and MEGA against the yardstick: what each scored, as a share of the best routine the search finds for the same flight
const fs=require('fs');const botName='skilled';
const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const rows={};let falls=0,hits=0;
for(const mode of['plain','yo'])for(const lv of[1,4])for(const seed of[7,42,1234,99]){
  const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+7),hold:0,useL1:true};
  r.lv[1]=r.lv[2]=lv;let seen=null,flip=0;
  for(let i=0;i<120*240;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};
    r.tp=5000;if(mode==='yo'){r.yoJ=1;r.yoT=15}
    bots[botName](sim,st,inp);if(inp.ult){inp.ult=(flip++%2)+1}inp.up=0;sim.step(inp,1/120);
    if(r.lastUlt&&r.lastUlt!==seen&&!r.ult){seen=r.lastUlt;const u=seen,k=mode+' '+sim.PNAME[u.lvl]+' L'+lv,o=rows[k]=rows[k]||{n:0,share:0,model:0,pts:0,T:0,sh:0,yo:0,min:9};
      o.n++;o.share+=u.pts/u.ceil;o.min=Math.min(o.min,u.pts/u.ceil);o.model+=u.pts/u.est;o.pts+=u.pts;o.T+=u.T;o.sh+=u.shapes;o.yo+=u.yo}}
  falls+=r.falls;hits+=r.hits}
for(const k in rows){const o=rows[k];console.log(k.padEnd(16),'uses',String(o.n).padStart(3),'| share of yardstick',(100*o.share/o.n).toFixed(0)+'%','(worst',(100*o.min).toFixed(0)+'%)','| scored vs its own plan',(100*o.model/o.n).toFixed(0)+'%','| avg points',o.pts/o.n|0,'air',(o.T/o.n).toFixed(1)+'s','shapes',(o.sh/o.n).toFixed(1),'| yo-yo extra',o.yo/o.n|0)}
console.log('falls',falls,'hits',hits);
