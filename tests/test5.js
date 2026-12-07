const fs=require('fs');const h=fs.readFileSync(require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'),'utf8');
const src=h.split('//SIM-START')[1].split('//SIM-END')[0];
const createSim=new Function(src+';return createSim')();
const DEF={g:1400,heavy:1.9,float:0.45,pop:620,spin:7,rail:1,challenge:1,vmin:180,look:1700};
function lcg(seed){let rs=seed>>>0;return()=>{rs=(rs*1664525+1013904223)>>>0;return rs/4294967296}}
const bots={
  idle(){},
  random(sim,st,inp){const rnd=st.rnd;
    if(--st.hold<=0){st.hold=10+rnd()*60|0;st.heavy=rnd()<0.4;if(rnd()<0.3)inp.jump=true;if(rnd()<0.08)inp.ult=rnd()<0.5?1:2;
      if(rnd()<0.4){const n=1+(rnd()*3|0);let c='';st.id=(st.id||0)+1;let pd=-1;const side=rnd()<0.5?'L':'R';for(let k=0;k<n;k++){let d=rnd()*4|0;if(d===pd)d=(d+1)%4;pd=d;c+='RDLU'[d];inp.emits.push({d,id:'r'+st.id,chain:c,side})}}}
    inp.heavy=st.heavy;inp.holdMs=st.heavy?200:0},
  clumsy(sim,st,inp){const rnd=st.rnd;
    if(rnd()<1.1/120)inp.jump=true;if(--st.hold<=0){st.hold=40+rnd()*140|0;st.heavy=rnd()<0.35}
    if(rnd()<0.25/120){st.id=(st.id||0)+1;inp.emits.push({d:0,id:'c'+st.id,chain:'R',side:'R'})}
    inp.heavy=st.heavy;inp.holdMs=st.heavy?200:0},
  skilled(sim,st,inp){
    const r=sim.r,p=sim.pieces[r.pi];
    if(r.on&&p.curve){inp.heavy=Math.sin(r.ang)>0.2;inp.holdMs=200;st.air=false;st.did=false;st.flat=false;
      const pk=p.picks&&p.picks.find(q=>!q.got&&!q.miss&&q.s>r.cs);if(pk&&pk.side!==r.side&&(pk.s-r.cs)/r.v<(+process.env.REACT||0.3))inp.emits.push({d:pk.side*Math.sin(r.ang)>0?0:2,id:'s',chain:'',side:'R'});return}
    if(r.on){
      const t=p.tracks[r.ti],sl=sim.tS(t,r.x);st.air=false;st.did=false;st.flat=false;
      let want=r.side,hop=false,topWallSoon=false;
      for(const o of t.obs){const dx=o.x-r.x;if(dx<-10||o.hit)continue;const tt=dx/Math.max(100,r.v);
        if(o.h>40){if(tt<0.5&&o.side===r.side)want=-o.side;if(o.side===1&&tt<1.0)topWallSoon=true}
        else if(o.side===1&&r.side===1&&tt<0.2&&tt>0.07)hop=true;
        else if(o.side===-1&&r.side===-1&&tt<0.5)want=1}
      if(r.side<0&&want===r.side&&!topWallSoon)want=1;
      if(want!==r.side)inp.emits.push({d:want>0?3:1,id:'f',chain:'',side:'L'});
      const heavy=sl>0.08&&!r.onRail&&r.side>0&&want>0;
      const end=t.x1-r.x;if((t.lip||p.gap)&&end<Math.max(26,r.v*0.03))inp.jump=true;
      if(hop)inp.jump=true;if(r.onRail)inp.drag=-r.bal*8;
      let hv=heavy;st.lb=null;
      for(let i=r.pi;i<=r.pi+2;i++){const lb=sim.pieces[i]&&sim.pieces[i].loot;if(lb&&!lb.got&&lb.x-r.x>0){const tt=(lb.x-r.x)/Math.max(100,r.v),tj=lb.rar?(st.tj1||0.8):(st.tj0||0.42);st.lb=lb;
        if(r.side>0&&!r.onRail&&tt<tj+0.5)hv=true;if(tt<tj&&r.comp>0.9){inp.jump=true;st.lootJump=lb}}}
      st.holdMs=hv?(st.holdMs||0)+1000/120:0;inp.heavy=hv;inp.holdMs=st.holdMs;
      if(r.coins>=sim.price(3)&&r.rush<=0&&st.rnd()<0.004)inp.rush=true;
      if(!process.env.NOUP)for(const i of[3,1,2])if(r.lv[i]<sim.MAXLV&&r.coins>=sim.upCost(i)&&st.rnd()<0.01){inp.up=i;break}
    }else{
      st.t=st.air?st.t+1/120:0;st.air=true;
      if(st.lootJump&&!st.lootJump.got&&r.x<st.lootJump.x+40){if(st.lootJump.rar&&st.t>0.1)inp.flat=true;return}
      st.lootJump=null;
      if(!r.ult){
        if(r.ultCd>0){}else if(st.t>0.05&&st.t<0.1&&r.vy<-150&&r.tp>=sim.price(2))inp.ult=2;
        else if(st.t>0.05&&st.t<0.1&&r.vy<-150&&r.tp>=sim.price(1)&&st.useL1)inp.ult=1;
        else if(!st.did&&st.t>0.1&&r.vy<-200){st.id=(st.id||0)+1;inp.emits.push({d:1,id:'b'+st.id,chain:'D',side:'R'},{d:0,id:'b'+st.id,chain:'DR',side:'R'});st.did=true;
          if(st.rnd()<0.3)inp.emits.push({d:0,id:'f',chain:'',side:'L'})}
        if(st.did&&Math.abs(r.rot)>4.9)st.flat=true;inp.flat=st.flat;
      }
    }},
};
function run(seed,botName,secs,opts){opts=opts||{};
  const P=Object.assign({},DEF,opts.P||{}),sim=createSim(seed,P),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
  const N=120*secs,win=[];let w={falls:0,hits:0,crash:0},lastF=0,lastH=0,lastMsg='',maxAhead=0,sumv=0,maxv=0,airN=0;
  const offs=[];const holes={},holeSeen=new Set(),holeFell={},spk={},spkHit={};let wasHole=null,ults=0;
  for(let i=0;i<N;i++){
    const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};
    let bn=botName;if(botName==='wake')bn=i<120*30?'idle':'skilled';
    if(process.env.LOOTGAP)D.lootGap=+process.env.LOOTGAP;if(process.env.TJ1)st.tj1=+process.env.TJ1;if(process.env.TJ0)st.tj0=+process.env.TJ0;
    bots[bn](sim,st,inp);
    const hadHole=r.hole;st.prevOn=r.on;
    if(process.env.DBGL&&st.lb&&inp.jump&&st.lootJump===st.lb)st.jinfo={v:r.v|0,comp:+r.comp.toFixed(2),tt:+((st.lb.x-r.x)/r.v).toFixed(2),sl:+sim.tS(sim.pieces[r.pi].tracks[r.ti],r.x).toFixed(2)};
    sim.step(inp,1/120);
    if(process.env.DBGL){for(let i2=Math.max(0,r.pi-1);i2<=r.pi+1;i2++){const lb=sim.pieces[i2]&&sim.pieces[i2].loot;if(!lb||lb.seen)continue;const dd=Math.hypot(lb.x-r.bx,lb.y-r.by);lb.min=Math.min(lb.min||1e9,dd);if(Math.abs(lb.x-r.x)<6)lb.atx=(lb.y+lb.h-r.y)|0;
      if(r.x>lb.x+60){lb.seen=1;if(lb.rar>0)console.log('   box rar',lb.rar,'h',lb.h,lb.got?'GOT':'miss','closest',lb.min|0,'height over line at box',lb.atx,'jump',JSON.stringify(st.jinfo||null));st.jinfo=null}}}
    if(!isFinite(r.x+r.y+r.v+r.ang+r.bal+r.score+r.vx+r.vy+D.skill+D.attn+D.stress))throw new Error('NaN seed '+seed+' bot '+botName+' step '+i);
    if(r.hole&&!holeSeen.has(r.hole.i)){st.hinfo={v:r.speed|0,wasOn:st.prevOn,t:r.time,lastFail:(r.time-D.failT).toFixed(1),gap:(sim.pieces[r.hole.i+1].x0-sim.pieces[r.hole.i].x1)|0,x:(r.x-sim.pieces[r.hole.i].x1)|0,y:(r.y-sim.pieces[r.hole.i].tracks[0].y[sim.pieces[r.hole.i].tracks[0].n])|0,vy:r.vy|0};holeSeen.add(r.hole.i);const c=sim.pieces[r.hole.i].cls;holes[c]=(holes[c]||0)+1}
    if(r.falls>lastF){w.falls++;if(hadHole){const c=sim.pieces[hadHole.i].cls;holeFell[c]=(holeFell[c]||0)+1;if(process.env.DBG)console.log('   hole fall cls',c,JSON.stringify(st.hinfo))}else{w.offFalls=(w.offFalls||0)+1;offs.push(sim.pieces[r.pi].feat+(r.ult?'+ult':''))}lastF=r.falls}
    if(r.hits>lastH){w.hits++;lastH=r.hits}
    if(r.msgT>1.89&&r.msg==='crash'&&lastMsg!=='crash@'+Math.round(r.time*4))w.crash++,lastMsg='crash@'+Math.round(r.time*4);
    sumv+=r.speed;maxv=Math.max(maxv,r.speed);if(!r.on)airN++;
    const ahead=sim.pieces[sim.pieces.length-1].x1-r.x;if(ahead>maxAhead)maxAhead=ahead;
    if((i+1)%(120*30)===0){win.push(Object.assign({t:(i+1)/120,skill:+D.skill.toFixed(2),attn:+D.attn.toFixed(2),ph:D.phase[0]},w));w={falls:0,hits:0,crash:0}}
  }
  for(const p of sim.pieces)for(const t of p.tracks)for(const o of t.obs){if(!o.done)continue;const k=p.cls;spk[k]=(spk[k]||0)+1;if(o.hit)spkHit[k]=(spkHit[k]||0)+1}
  let coinsMade=0;for(const p of sim.pieces)if(p.x1<r.x)coinsMade+=p.coins.length;
  console.log(`\n== ${botName} seed ${seed} ${secs}s | dist ${r.x|0} avgv ${sumv/N|0} maxv ${maxv|0} air ${100*airN/N|0}% | falls ${r.falls} hits ${r.hits} | coins ${r.coins}/${coinsMade} tp ${r.tp} style ${r.score} ults ${r.ults} rushes ${r.rushes} loot ${r.loots} | determined ahead max ${maxAhead|0}`);
  console.log('   windows: '+win.map(x=>`[${x.t}s sk ${x.skill} at ${x.attn} ${x.ph} F${x.falls} H${x.hits} C${x.crash}${x.offFalls?' off'+x.offFalls:''}]`).join(' '));
  const lo=[[0,0],[0,0],[0,0]];for(const p of sim.pieces)if(p.loot&&p.loot.x<r.x){lo[p.loot.rar][0]++;if(p.loot.got)lo[p.loot.rar][1]++}
  console.log('   loot offered/grabbed by rarity: '+lo.map(v=>v[1]+'/'+v[0]).join(' ')+' | boosts '+r.pkGot+'/'+r.pkAll+' | levels '+r.lv.slice(1).join('/')+' prices '+[1,2,3].map(sim.price).join('/'));
  let fit=0,fitN=0;for(const p of sim.pieces)if(p.fitted){fitN++;fit+=p.fitted*16}
  console.log('   drew: '+JSON.stringify(D.count)+' | holes by class '+JSON.stringify(holes)+' fell '+JSON.stringify(holeFell)+' | obstacles by class '+JSON.stringify(spk)+' hit '+JSON.stringify(spkHit)+(offs.length?' | other falls after: '+offs.join(','):'')+' | holes refitted '+fitN+' (avg '+(fitN?fit/fitN|0:0)+'px)');
  return{sim,win};
}
const which=process.argv[2];
const plan=[['idle',90],['clumsy',180],['random',120],['skilled',240],['wake',120]];
for(const [b,secs] of plan){if(which&&which!==b)continue;for(const seed of[7,42,1234])run(seed,b,secs)}
