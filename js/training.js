// Technique practice: small interactive drills plus two simulator-based ones.
const Training={
drills:[
{id:"snowplow",n:"Snowplow practice",i:"Set the V angle to the 'medium' zone (20–35°) and press Check."},
{id:"turning",n:"Basic turning practice",i:"Keep the marker in the green zone for 8 seconds using ◀ ▶ (like shifting pressure between skis).",drift:1.2},
{id:"speed",n:"Speed control practice",i:"Keep the marker in the green zone for 8 seconds; the drift is faster, so brake early.",drift:2},
{id:"balance",n:"Balance training",i:"Stay centred for 8 seconds with small, calm corrections.",drift:1.6},
{id:"obstacles",n:"Obstacle avoidance",i:"Finish the rocky 700 m course with at least 2 lives left.",sim:1},
{id:"slalom",n:"Slalom skiing",i:"Pass at least 14 gates on the slalom course.",sim:1}],
render(){const d=Store.get(),el=document.getElementById("training");
el.innerHTML="<h2>Technique Training</h2><div class='grid'>"+this.drills.map(t=>`<div class="card"><b>${d.training.includes(t.id)?"✅":"🎯"} ${t.n}</b><p>${t.i}</p><div id="f-${t.id}"></div><button class="btn small" data-t="${t.id}">Practice</button></div>`).join("")+"</div>";
el.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>this.run(b.dataset.t))},
done(id,msg){const d=Store.get();if(!d.training.includes(id))d.training.push(id);Store.save();this.render();App.toast(msg)},
run(id){const t=this.drills.find(x=>x.id===id),f=document.getElementById("f-"+id);
if(id==="obstacles"||id==="slalom"){Nav.go("simulator");Sim.start({mode:"beginner",kind:id,label:t.n,onEnd:(ok,s)=>{if(id==="slalom"&&s.gates>=14)Training.done(id,"Slalom complete!");if(id==="obstacles"&&ok&&s.sk.lives>=2)Training.done(id,"Obstacle course clear!")}});return}
if(id==="snowplow"){f.innerHTML='<input type="range" id="sp" min="0" max="50" value="5"> <button class="btn small" id="spc">Check</button> <span id="spm"></span>';
document.getElementById("spc").onclick=()=>{const a=+document.getElementById("sp").value,m=document.getElementById("spm");if(a>=20&&a<=35)Training.done(id,"Great snowplow!");else m.textContent=a<20?"Too narrow – widen the V.":"Too wide – you'd stop too abruptly."};return}
f.innerHTML='<div class="meter"><div class="zone"></div><div class="dot" id="dot"></div></div><button class="btn small" id="L">◀</button> <button class="btn small" id="R">▶</button> <span id="mm"></span>';
let p=50,v=0,ok=0,tk=0,alive=1;const dir=Math.random()<.5?-1:1;document.getElementById("L").onclick=()=>v-=2.5;document.getElementById("R").onclick=()=>v+=2.5;
const iv=setInterval(()=>{if(!document.getElementById("dot")){clearInterval(iv);return}tk+=.05;v+=(Math.random()-.5)*t.drift*.8+dir*.02*t.drift;v*=.96;p=Math.max(0,Math.min(100,p+v));document.getElementById("dot").style.left=p+"%";
if(p>=35&&p<=65)ok+=.05;else ok=Math.max(0,ok-.05);document.getElementById("mm").textContent=ok.toFixed(1)+"/8s";
if(ok>=8){clearInterval(iv);Training.done(id,"Drill complete!")}if(tk>40){clearInterval(iv);document.getElementById("mm").textContent="Time up – try again."}},50)}};
