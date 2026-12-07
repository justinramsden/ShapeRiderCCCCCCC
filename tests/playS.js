const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(500);
await p.locator('#tip').tap();await p.waitForTimeout(200);await p.locator('#tip').tap();await p.waitForTimeout(200);
await p.evaluate(()=>{document.getElementById('c_tut').checked=false;document.getElementById('c_tut').dispatchEvent(new Event('change'));
  auStart();const an=AU.ctx.createAnalyser();an.fftSize=2048;AU.out.connect(an);const buf=new Float32Array(2048),fb=new Float32Array(1024);window.lv={};window.pk=0;
  begin();let id=0;window.maxFly=0;
  setInterval(()=>{const r=sim.r;sim.D.lastInput=r.time;const pc=sim.pieces[r.pi];maxFly=Math.max(maxFly,flyers.length);
    an.getFloatTimeDomainData(buf);let q=0,m=0;for(const v of buf){q+=v*v;m=Math.max(m,Math.abs(v))}pk=Math.max(pk,m);an.getFloatFrequencyData(fb);let cs=0,cw=0;for(let i=1;i<1024;i++){const a=Math.pow(10,fb[i]/20);cs+=a*i*AU.ctx.sampleRate/2048;cw+=a}
    const k='dens'+AU.dens,o=lv[k]=lv[k]||{n:0,rms:0,cen:0};o.n++;o.rms+=Math.sqrt(q/buf.length);o.cen+=cs/Math.max(1e-9,cw);
    if(r.on){if(!pc.curve){const t=pc.tracks[r.ti];const want=sim.tS(t,r.x)>0.08;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h');
      if((t.lip||pc.gap)&&t.x1-r.x<40&&r.v>400){tup('h');tdown('a'+(++id),560,150);setTimeout(()=>tup('a'+id),120)}}}},15)});
let shot=0;for(let i=0;i<2500;i++){const s2=await p.evaluate(()=>({t:sim.r.time,f:flyers.length}));if(s2.f>=2&&!shot){await p.screenshot({path:'s_coin.png'});shot=1}if(s2.t>90)break;await p.waitForTimeout(40)}
console.log(JSON.stringify(await p.evaluate(()=>({t:sim.r.time|0,state:AU.ctx.state,made:AU.made,peak:+pk.toFixed(2),lv:Object.fromEntries(Object.entries(lv).map(([k,o])=>[k,{secs:(o.n*0.015).toFixed(0),rms:(o.rms/o.n).toFixed(3),centroidHz:Math.round(o.cen/o.n)}])),coins:sim.r.coins,maxFly,rate,SAVE,belt:BELTS[beltOf(SAVE.life)][0],stored:localStorage.getItem('shapeRider.v1'),falls:sim.r.falls}))),'errors',errs);
// belt up
await p.evaluate(()=>{SAVE.life=4990;sim.r.score+=50});await p.waitForTimeout(500);await p.screenshot({path:'s_belt.png'});console.log('belt now',await p.evaluate(()=>BELTS[beltOf(SAVE.life)][0]));
await b.close()})()
