const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:712,height:297},hasTouch:true});
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{document.getElementById('c_tut').checked=false;document.getElementById('c_tut').dispatchEvent(new Event('change'));begin();auStart();
  const an=AU.ctx.createAnalyser();an.fftSize=2048;AU.mg.connect(an);AU.ms.connect(an);const buf=new Float32Array(2048);
  window.avg=async ms=>{let s2=0,n=0;const t0=performance.now();while(performance.now()-t0<ms){an.getFloatTimeDomainData(buf);let q=0;for(const v of buf)q+=v*v;s2+=Math.sqrt(q/buf.length);n++;await new Promise(r=>setTimeout(r,30))}return +(s2/n).toFixed(4)};setInterval(()=>{sim.D.lastInput=sim.r.time},100)});
await p.waitForTimeout(2500);console.log('music bus, on ',await p.evaluate(()=>avg(3000)));
await p.locator('#b_menu').tap();await p.waitForTimeout(200);await p.locator('#tip button[data-m="snd"]').tap();await p.waitForTimeout(200);await p.locator('#tip button[data-m="go"]').tap();await p.waitForTimeout(2500);
console.log('music bus, off',await p.evaluate(()=>avg(3000)),'checkbox',await p.evaluate(()=>document.getElementById('c_mus').checked));
await p.evaluate(()=>{const c=document.getElementById('c_mus');c.checked=true;c.dispatchEvent(new Event('change'))});await p.waitForTimeout(2000);console.log('music bus, on again (Tune box)',await p.evaluate(()=>avg(2500)));
await b.close()})()
