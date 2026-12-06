// Starts everything and keeps the dashboard stats in sync with saved progress.
const App={level(){const n=Store.get().lessons.length;return n>=10?"Advanced":n>=5?"Intermediate":"Beginner"},
theme(){document.body.dataset.theme=Store.get().settings.theme},
toast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)},
art(n,i){return`<svg viewBox="0 0 200 90" style="width:100%;border-radius:10px"><rect width="200" height="90" fill="${DESTINATIONS[i].sky}"/><path d="M0 90 L50 25 L90 70 L130 15 L200 90Z" fill="#fff" stroke="#8fb4cf"/></svg>`},
refresh(){const d=Store.get();document.getElementById("stats").innerHTML=[["Lessons completed",d.lessons.length+"/"+LESSONS.length],["Skiing level",this.level()],["Simulator distance",d.sim.dist+" m"],["Best score",d.sim.best],["Achievements",d.ach.length+"/8"]].map(s=>`<div class="card stat">${s[0]}<b>${s[1]}</b></div>`).join("")},
init2(){this.theme();this.refresh();Lessons.list();Training.render();Explorer.render();Achievements.render();Quiz.render()},
init(){Nav.init();Equipment.init();Sim.init();
document.getElementById("featured").innerHTML=DESTINATIONS.slice(0,3).map((x,i)=>`<div class="card pick" data-d="${i}">${this.art(x.n,i)}<b>${x.n}</b><br><span class="tag">${x.lvl}</span></div>`).join("");
document.querySelectorAll("#featured .pick").forEach(c=>c.onclick=()=>{Nav.go("explorer");Explorer.show(+c.dataset.d)});
document.getElementById("challenges").innerHTML=Object.keys(Mountain.modes).map(k=>`<div class="card pick" data-m="${k}"><b>${Mountain.modes[k].name} Run</b><br>${Mountain.modes[k].len} m descent</div>`).join("");
document.querySelectorAll("#challenges .pick").forEach(c=>c.onclick=()=>{Nav.go("simulator");Sim.start({mode:c.dataset.m})});
const gs=document.getElementById("gSearch"),gl=document.getElementById("gList"),show=()=>{const q=gs.value.toLowerCase();gl.innerHTML=GLOSSARY.filter(g=>(g[0]+g[1]).toLowerCase().includes(q)).map(g=>`<div class="card"><b>${g[0]}</b><br>${g[1]}</div>`).join("")||"<p>No matching terms.</p>"};gs.oninput=show;show();
this.init2();Nav.go("dashboard");Sfx.music();const l=document.getElementById("loader");l.style.opacity=0;setTimeout(()=>l.remove(),500)}};
// Mountain Explorer lives here because it only glues destinations to the simulator.
const Explorer={render(){document.getElementById("explorer").innerHTML="<h2>Mountain Explorer</h2><p>All destinations are <b>fictional</b>.</p><div class='grid'>"+DESTINATIONS.map((x,i)=>`<div class="card pick" data-d="${i}">${App.art(x.n,i)}<b>${Store.get().visited.includes(x.n)?"✅ ":""}${x.n}</b><br><span class="tag">${x.lvl}</span></div>`).join("")+"</div><div id='dInfo'></div>";
document.querySelectorAll("#explorer .pick").forEach(c=>c.onclick=()=>Explorer.show(+c.dataset.d))},
show(i){const x=DESTINATIONS[i],d=Store.get();if(!d.visited.includes(x.n)){d.visited.push(x.n);Store.save();this.render()}
document.getElementById("dInfo").innerHTML=`<div class="card"><h3>${x.n} <small>(fictional)</small></h3><p>${x.d}</p><p>Terrain: ${x.t}<br>Difficulty: ${x.lvl} · Recommended level: ${x.lvl}</p><button class="btn" id="dGo">Ski this route</button></div>`;
document.getElementById("dGo").onclick=()=>{Nav.go("simulator");Sim.start({mode:x.mode,sky:x.sky,label:x.n})}}};
window.addEventListener("DOMContentLoaded",()=>App.init());
