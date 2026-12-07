const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(800);await p.locator('#tip').tap();await p.waitForTimeout(300);
await p.evaluate(()=>{begin();let id=0;shopT=performance.now()+1e9;sim.D.nextBoss='ark';for(const k of['knot','mirror','ark'])sim.D.sinceCard[k]=200;sim.r.own.shield=1;
  const hop=()=>{tup('h');const k=++id;tdown('a'+k,560,150);setTimeout(()=>tup('a'+k),120)};
  setInterval(()=>{const r=sim.r,D=sim.D;D.lastInput=r.time;const pc=sim.pieces[r.pi],e=D.enc;
    if(r.on&&!pc.curve){const t=pc.tracks[r.ti];let want=sim.tS(t,r.x)>0.02,jump=((t.lip||pc.gap)&&t.x1-r.x<40&&r.v>400);
      if(e&&e.beams){for(const b of e.beams){const dx=b.x0-r.x;if(dx>0&&dx<r.speed*0.16+20&&b.t>b.warn-0.6)jump=true}
        const q=e.cores.find(z=>z.live&&z.x-r.x>0&&z.x-r.x<r.speed*0.5);if(q){if(q.x-r.x>r.speed*0.12)want=true;else jump=true}}
      if(want&&!jump&&!touches.has('h'))tdown('h',112,190);if((!want||jump)&&touches.has('h'))tup('h');if(jump)hop()}},15)});
const shots={};let herald='';for(let i=0;i<3500;i++){const q=await p.evaluate(()=>{const e=sim.D.enc;return{who:noteUp&&noteUp.who,txt:noteUp&&noteUp.text,vis:!tipEl.hidden,on:!!(e&&e.beams),warn:!!(e&&e.beams&&e.beams.some(b=>b.t<b.warn&&b.t>0.4)),live:!!(e&&e.beams&&e.beams.some(b=>b.t>b.warn+0.1)),near:!!(e&&e.cores&&e.gap<260&&e.gap>-60),dead:e&&e.dead,t:sim.r.time}});
  if(q.vis&&q.who&&q.who!=='granny'){if(q.who==='herald')herald=q.txt;await p.locator('#tip').tap()}
  if(q.warn&&!shots.warn){await p.screenshot({path:'ark_warn.png'});shots.warn=1}
  if(q.live&&!shots.live){await p.screenshot({path:'ark_live.png'});shots.live=1}
  if(q.near&&!shots.near){await p.screenshot({path:'ark_near.png'});shots.near=1}
  if(q.dead&&!shots.dead){await p.waitForTimeout(500);await p.screenshot({path:'ark_dead.png'});shots.dead=1;break}
  if(q.t>240)break;await p.waitForTimeout(40)}
console.log('herald:',herald,'| shots',Object.keys(shots).join(','),'| events',JSON.stringify(await p.evaluate(()=>sim.evLog.filter(q=>q.word==='boss').map(q=>q.feat))),'| hits',await p.evaluate(()=>sim.r.hits),'shields left',await p.evaluate(()=>sim.r.own.shield),'falls',await p.evaluate(()=>sim.r.falls),'errors',errs);await b.close()})()
