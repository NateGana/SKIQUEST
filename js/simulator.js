// Pseudo-3D skiing simulator: objects live at (x,z) and get projected toward a horizon.
const Sim={keys:{},state:"menu",cam:0,cfg:null,
init(){this.cv=document.getElementById("cv");this.ctx=this.cv.getContext("2d");this.ov=document.getElementById("overlay");
addEventListener("keydown",e=>this.key(e,true));addEventListener("keyup",e=>this.key(e,false));
document.getElementById("pauseBtn").onclick=()=>this.pause();
document.querySelectorAll("#touch button").forEach(b=>{const k=b.dataset.k,on=v=>e=>{e.preventDefault();Sim.keys[k]=v};
b.addEventListener("pointerdown",on(true));["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,on(false)))});
this.flakes=Array.from({length:70},()=>({x:Math.random()*960,y:Math.random()*540,s:1+Math.random()*2}));this.menu();requestAnimationFrame(t=>this.loop(t))},
key(e,d){if(!document.getElementById("simulator").classList.contains("active"))return;
const map={ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down",ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right"," ":"jump"};
if(map[e.key]){this.keys[map[e.key]]=d;e.preventDefault()}
if(d&&(e.key==="p"||e.key==="P"))this.pause();if(d&&(e.key==="r"||e.key==="R")&&this.cfg)this.start(this.cfg);if(d&&(e.key==="c"||e.key==="C"))this.cam=1-this.cam},
menu(){this.state="menu";this.ov.className="";this.ov.innerHTML=`<h2>Choose your slope</h2>${Object.keys(Mountain.modes).map(k=>`<button class="btn" data-m="${k}">${Mountain.modes[k].name} Mode</button>`).join("")}<small>Best score: ${Store.get().sim.best}</small>`;
this.ov.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>Sim.start({mode:b.dataset.m}))},
// cfg: {mode, kind, sky, label, onEnd}
start(cfg){this.cfg=cfg;this.m=Object.assign({},Mountain.modes[cfg.mode]);if(cfg.kind==="slalom"||cfg.kind==="obstacles")this.m.len=cfg.kind==="slalom"?900:700;
this.objs=Mountain.build(this.m,cfg.kind);this.sk=new Skier(this.m);this.t=0;this.tokens=0;this.cps=0;this.gates=0;this.maxV=0;this.sky=cfg.sky||"#bfe6ff";
this.state="run";this.ov.className="hide";document.getElementById("hMode").textContent=cfg.label||this.m.name},
pause(){if(this.state==="run"){this.state="pause";this.ov.className="";this.ov.innerHTML="<h2>Paused</h2><button class='btn' id='rs'>Resume</button><button class='btn ghost' id='mn'>Quit run</button>";
document.getElementById("rs").onclick=()=>Sim.pause();document.getElementById("mn").onclick=()=>Sim.menu()}else if(this.state==="pause"){this.state="run";this.ov.className="hide"}},
leave(){if(this.state==="run")this.pause()},
score(){return Math.floor(this.sk.z*.5)+this.tokens*50+this.cps*100+this.gates*30},
end(done){this.state="done";const d=Store.get(),s=this.sk,sc=this.score()+(done?Math.max(0,Math.round(this.m.len/2-this.t*5)):0),kmh=Math.round(this.maxV*3.6);
d.sim.runs++;d.sim.dist+=Math.floor(s.z);d.sim.tokens+=this.tokens;d.sim.maxSpeed=Math.max(d.sim.maxSpeed,kmh);if(!this.cfg.kind)d.sim.best=Math.max(d.sim.best,sc);
if(this.cfg.onEnd)this.cfg.onEnd(done,this);Store.save();
const rating=!done?"Crashed – try again":s.lives===3?"Excellent":s.lives===2?"Good":"Keep practising";
this.ov.className="";this.ov.innerHTML=`<h2>${done?"Finish!":"Run over"}</h2><p>Score <b>${sc}</b> · Max speed ${kmh} km/h · Distance ${Math.floor(s.z)} m<br>Time ${this.t.toFixed(1)}s · Tokens ${this.tokens}${this.cfg.kind==="slalom"?" · Gates "+this.gates:""}<br>Rating: <b>${rating}</b></p><button class="btn" id="rt">Retry</button><button class="btn ghost" id="mn">Slope menu</button><button class="btn ghost" id="db">Dashboard</button>`;
document.getElementById("rt").onclick=()=>Sim.start(Sim.cfg);document.getElementById("mn").onclick=()=>Sim.menu();document.getElementById("db").onclick=()=>Nav.go("dashboard")},
update(dt){const s=this.sk,m=this.m;this.t+=dt;s.update(dt,this.keys,Store.get().settings.sens);this.maxV=Math.max(this.maxV,s.v);
const c=Mountain.curve(s.z,m),rel=s.x-c,half=m.width/2;if(Math.abs(rel)>half){s.x=c+Math.sign(rel)*half;s.vx=0;s.v*=1-1.5*dt} // snowbank at the edge
for(const o of this.objs){if(o.done)continue;const dz=o.z-s.z;if(dz>1)break;if(dz<-1)continue;const dx=Math.abs(o.x-s.x);
 if(o.t==="token"&&dx<1.3){o.done=1;this.tokens++;Sfx.beep(880,.08)}
 else if((o.t==="tree"||o.t==="rock")&&dx<.9&&dz<.5&&dz>-.5&&!(o.t==="rock"&&s.height>.4)&&s.inv<=0){s.lives--;s.inv=1.3;s.v*=.4;Sfx.beep(120,.2);if(s.lives<=0)return this.end(false)}
 else if(o.t==="gate"&&dz<0){o.done=1;if(dx<2.6){this.gates++;Sfx.beep(660,.06)}}
 else if(o.t==="flag"&&dz<0){o.done=1;this.cps++;App.toast("Checkpoint! +100");Sfx.beep(520,.15)}}
if(s.z>=m.len)this.end(true)},
loop(t){const dt=Math.min(.05,(t-(this.last||t))/1000);this.last=t;if(this.state==="run")this.update(dt);this.draw();this.hud();requestAnimationFrame(t=>this.loop(t))},
hud(){const s=this.sk;if(!s)return;const set=(i,v)=>document.getElementById(i).textContent=v;set("hSpeed",Math.round(s.v*3.6));set("hDist",Math.floor(s.z));set("hScore",this.score());set("hTime",Math.floor(this.t));set("hLives",s.lives)},
draw(){const c=this.ctx,W=960,H=540,hz=this.cam?H*.3:H*.42,by=H*.84,u=W/16;c.clearRect(0,0,W,H);
const g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,this.sky||"#bfe6ff");g.addColorStop(1,"#f2fbff");c.fillStyle=g;c.fillRect(0,0,W,hz);
const s=this.sk||{x:0,z:0,v:0,lean:0,height:0,inv:0},m=this.m||Mountain.modes.beginner,off=-s.x*3-s.z*.2;
c.fillStyle="#8fb4cf";for(let i=0;i<6;i++){const x=((i*260+off)%1500+1500)%1500-250;c.beginPath();c.moveTo(x-200,hz);c.lineTo(x,hz-120-(i%3)*30);c.lineTo(x+200,hz);c.fill();c.fillStyle="#fff";c.beginPath();c.moveTo(x-40,hz-90-(i%3)*30);c.lineTo(x,hz-120-(i%3)*30);c.lineTo(x+40,hz-90-(i%3)*30);c.fill();c.fillStyle="#8fb4cf"}
c.fillStyle="#f4fbff";c.fillRect(0,hz,W,H-hz);
const sc=d=>6/(d+6),sy=d=>hz+(by-hz)*sc(d),sx=(x,z)=>W/2+(x-s.x)*sc(z-s.z)*u;
// Draw the lane as alternating bands so you can feel the speed.
const z0=Math.floor(s.z/8)*8;for(let z=z0+240;z>=z0-8;z-=8){const a=z-s.z,b=z+8-s.z;if(a<-4)continue;const cc=Mountain.curve(z,m),cd=Mountain.curve(z+8,m),h=m.width/2;
 c.fillStyle=(z/8)%2?"#dff1fb":"#cfe8f6";c.beginPath();c.moveTo(sx(cc-h,z),sy(a));c.lineTo(sx(cc+h,z),sy(a));c.lineTo(sx(cd+h,z+8),sy(b));c.lineTo(sx(cd-h,z+8),sy(b));c.fill()}
const vis=(this.objs||[]).filter(o=>o.z-s.z>-5&&o.z-s.z<240);
for(let i=vis.length-1;i>=0;i--){const o=vis[i];if(o.done&&o.t!=="tree")continue;const d=o.z-s.z,k=sc(d),X=sx(o.x,o.z),Y=sy(d),z=k*u;
 if(o.t==="tree"){c.fillStyle="#5a3b22";c.fillRect(X-z*.1,Y-z*.5,z*.2,z*.5);c.fillStyle="#1f6b46";for(let j=0;j<3;j++){c.beginPath();c.moveTo(X-z*(.9-j*.2),Y-z*(.4+j*.9));c.lineTo(X,Y-z*(1.6+j*.9));c.lineTo(X+z*(.9-j*.2),Y-z*(.4+j*.9));c.fill()}c.fillStyle="#fff";c.fillRect(X-z*.2,Y-z*3.2,z*.4,z*.2)}
 else if(o.t==="rock"){c.fillStyle="#6d7782";c.beginPath();c.ellipse(X,Y-z*.3,z*.7,z*.45,0,0,7);c.fill()}
 else if(o.t==="token"){c.fillStyle="#ffcf33";c.beginPath();c.arc(X,Y-z*(.8+Math.sin(this.t*5)*.1),z*.35,0,7);c.fill()}
 else if(o.t==="gate"){c.fillStyle=o.x<Mountain.curve(o.z,m)?"#e53":"#27c";c.fillRect(X-z*.05,Y-z*1.8,z*.1,z*1.8);c.fillRect(X,Y-z*1.8,z*.5,z*.4)}
 else if(o.t==="flag"||o.t==="finish"){const w=o.t==="finish"?m.width/2*k*u:z*2;c.fillStyle=o.t==="finish"?"#111":"#e8a020";c.fillRect(X-w,Y-z*3,w*2,z*.8);c.fillStyle="#fff";if(o.t==="finish")for(let q=0;q<12;q++)c.fillRect(X-w+q*w/6,Y-z*3+(q%2)*z*.4,w/6,z*.4);c.fillStyle="#444";c.fillRect(X-w,Y-z*3,z*.1,z*3);c.fillRect(X+w,Y-z*3,z*.1,z*3)}}
// The skier: leans into turns and blinks when invulnerable after a hit.
if(!(s.inv>0&&Math.floor(this.t*12)%2)){c.save();c.translate(W/2,by-s.height*40);c.rotate(s.lean*.3);c.fillStyle="#2a6fe0";c.fillRect(-14,-44,28,34);c.fillStyle="#f6c9a0";c.beginPath();c.arc(0,-54,10,0,7);c.fill();c.fillStyle="#d22";c.beginPath();c.arc(0,-57,10,Math.PI,0);c.fill();
 c.fillStyle="#222";c.fillRect(-16,-10,9,10);c.fillRect(7,-10,9,10);c.fillStyle="#e33";c.fillRect(-18,0,12,4);c.fillRect(6,0,12,4);c.strokeStyle="#333";c.beginPath();c.moveTo(-14,-34);c.lineTo(-24,-8);c.moveTo(14,-34);c.lineTo(24,-8);c.stroke();c.restore()}
c.fillStyle="#fff";for(const f of this.flakes){f.y+=f.s*(1+s.v*.1);f.x+=Math.sin(f.y/30)*.5;if(f.y>H){f.y=0;f.x=Math.random()*W}c.fillRect(f.x,f.y,f.s,f.s)}}};
const Sfx={ctx:null,mus:null,beep(f,d){if(!Store.get().settings.sfx)return;try{this.ctx=this.ctx||new AudioContext();const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.frequency.value=f;g.gain.value=.05;o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+d)}catch(e){}},
music(){clearInterval(this.mus);if(Store.get().settings.music){const n=[262,330,392,330];let i=0;this.mus=setInterval(()=>this.beep(n[i++%4]/2,.4),700)}}};
