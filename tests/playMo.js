const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(800);await p.locator('#tip').tap();await p.waitForTimeout(300);
await p.evaluate(()=>{SAVE.best=3100;const c=document.getElementById('c_tut');c.checked=false;c.dispatchEvent(new Event('change'));begin();let id=0;
  setInterval(()=>{const r=sim.r;sim.D.lastInput=r.time;if(r.time>20&&r.time<22)r.coins=Math.max(r.coins,300);const pc=sim.pieces[r.pi];
    if(r.on&&!pc.curve){const t=pc.tracks[r.ti];const want=sim.tS(t,r.x)>0.08;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h');
      if((t.lip||pc.gap)&&t.x1-r.x<40&&r.v>400){tup('h');tdown('a'+(++id),560,150);setTimeout(()=>tup('a'+id),120)}}},15)});
await p.waitForTimeout(3000);await p.evaluate(()=>{sim.r.pace=1.62;sim.r.paceT=sim.r.time});await p.waitForTimeout(200);await p.screenshot({path:'mo_hud.png',clip:{x:0,y:0,width:712,height:90}});
for(let i=0;i<1500;i++){if(await p.evaluate(()=>!!(noteUp&&noteUp.kind==='shop'&&!tipEl.hidden)))break;await p.waitForTimeout(60)}
await p.screenshot({path:'mo_shop.png'});
const lay=await p.evaluate(()=>[...document.querySelectorAll('#tip button')].map(b=>b.innerText.replace(/\n/g,' ')+(b.className==='no'?' (dim)':'')).join(' | '));
await p.locator('#tip button[data-buy="yo"],#tip button[data-buy="lowg"]').first().tap();await p.waitForTimeout(400);
console.log(lay,'\n tap locked:',await p.evaluate(()=>tipEl.querySelector('.npc span').textContent),'\n sword:',await p.evaluate(()=>{const o=sim.shop().find(q=>q.key==='sword');return JSON.stringify(o)}),'errors',errs);
await b.close()})()
