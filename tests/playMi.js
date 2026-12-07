const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(800);await p.locator('#tip').tap();await p.waitForTimeout(300);
await p.evaluate(()=>{begin();let id=0,cp=null;shopT=performance.now()+1e9;sim.D.nextBoss='mirror';sim.D.sinceCard.mirror=200;sim.D.sinceCard.knot=200;sim.D.sinceCard.ark=200;
  setInterval(()=>{const r=sim.r,D=sim.D;D.lastInput=r.time;const pc=sim.pieces[r.pi],e=D.enc;
    if(r.on&&!pc.curve){const t=pc.tracks[r.ti];const want=sim.tS(t,r.x)>0.02;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h');
      const jumpNow=((t.lip||pc.gap)&&t.x1-r.x<40&&r.v>400)||(e&&e.st==='turn'&&!cp&&r.time%2<0.05);
      if(jumpNow){tup('h');const k=++id;tdown('a'+k,560,150);
        // trace each shape the Mirror showed, one fresh touch each, while in the air
        if(e&&e.st==='turn'){cp=e.seq.slice();let dly=140;tup('a'+k);for(const code of cp){const tid='s'+(++id);setTimeout(()=>{let x=560,y=140;tdown(tid,x,y);let j=0;for(const ch of code){j++;setTimeout(()=>{x+=ch==='R'?40:ch==='L'?-40:0;y+=ch==='D'?40:ch==='U'?-40:0;tmove(tid,x,y)},j*45)}setTimeout(()=>tup(tid),code.length*45+60)},dly);dly+=code.length*45+140}setTimeout(()=>{cp=null},dly+200)}
        else setTimeout(()=>tup('a'+k),120)}}},15)});
const shots={};let herald='';for(let i=0;i<3000;i++){const q=await p.evaluate(()=>({who:noteUp&&noteUp.who,txt:noteUp&&noteUp.text,vis:!tipEl.hidden,st:sim.D.enc&&sim.D.enc.st,seq:sim.D.enc&&sim.D.enc.seq,dead:sim.D.enc&&sim.D.enc.dead,msg:sim.r.msg,t:sim.r.time}));
  if(q.vis&&q.who&&q.who!=='granny'){if(q.who==='herald')herald=q.txt;await p.locator('#tip').tap()}
  if(q.st==='show'&&!shots.show&&q.seq&&q.seq.length){await p.waitForTimeout(900);await p.screenshot({path:'mi_show.png'});shots.show=1}
  if(q.st==='turn'&&!shots.turn){await p.waitForTimeout(300);await p.screenshot({path:'mi_turn.png'});shots.turn=1}
  if(q.st==='finale'&&!shots.fin){await p.waitForTimeout(600);await p.screenshot({path:'mi_fin.png'});shots.fin=1}
  if(q.dead&&!shots.dead){await p.waitForTimeout(450);await p.screenshot({path:'mi_dead.png'});shots.dead=1;break}
  if(q.t>220)break;await p.waitForTimeout(50)}
console.log('herald:',herald,'| shots',Object.keys(shots).join(','),'| events',JSON.stringify(await p.evaluate(()=>sim.evLog.filter(q=>q.word==='boss').map(q=>q.feat))),'| falls',await p.evaluate(()=>sim.r.falls),'errors',errs);await b.close()})()
