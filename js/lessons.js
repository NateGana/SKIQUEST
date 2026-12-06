// Lesson list + lesson viewer with the small visual demos.
const Lessons={cur:0,
demo(k){if(k==="posture")return`<svg class="demo" viewBox="0 0 200 200" width="220"><circle cx="100" cy="35" r="14" fill="#223"/><path d="M100 50 L96 105 L112 140 L100 185 M96 105 L84 140 L96 185" stroke="#223" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M98 65 L130 85 L150 95 M98 65 L70 90" stroke="#c33" stroke-width="5" fill="none"/><path d="M85 188 H125" stroke="#06a" stroke-width="6"/><text x="6" y="20" font-size="11">Knees bent · weight centred · look ahead</text></svg>`;
if(k==="plow")return`<p>V angle: <input type="range" id="plowR" min="0" max="50" value="20"> <b id="plowT">Medium braking</b></p><svg class="demo" viewBox="0 0 200 140" width="220"><g id="plowS" stroke="#06a" stroke-width="7" stroke-linecap="round"><line id="pl" x1="100" y1="20" x2="80" y2="120"/><line id="pr" x1="100" y1="20" x2="120" y2="120"/></g></svg>`;
if(k==="turn")return`<svg class="demo" viewBox="0 0 120 200" width="150"><path d="M60 10 C110 50 10 90 60 130 S100 180 60 195" stroke="#9cf" stroke-width="3" fill="none" stroke-dasharray="4"/><circle r="7" fill="#c33"><animateMotion dur="4s" repeatCount="indefinite" path="M60 10 C110 50 10 90 60 130 S100 180 60 195"/></circle></svg>`;
if(k==="equip")return`<p><button class="btn small" onclick="Nav.go('equipment')">Open Equipment Explorer</button></p>`;return""},
list(){const d=Store.get(),el=document.getElementById("academy");
el.innerHTML="<h2>Skiing Academy</h2><div class='grid'>"+LESSONS.map((l,i)=>`<div class="card pick" data-i="${i}"><b>${d.lessons.includes(i)?"✅":"📘"} Lesson ${i+1}</b><br>${l.t}<br><span class="tag">${l.lvl}</span><span class="tag">${l.min} min</span></div>`).join("")+"</div>";
el.querySelectorAll(".pick").forEach(c=>c.onclick=()=>Lessons.show(+c.dataset.i))},
show(i){this.cur=i;const l=LESSONS[i],d=Store.get(),done=d.lessons.includes(i),el=document.getElementById("academy");
el.innerHTML=`<button class="btn ghost small" id="lBack">← All lessons</button><h2>Lesson ${i+1}: ${l.t}</h2><span class="tag">${l.lvl}</span><span class="tag">${l.min} min</span>
${l.body.map(p=>`<p>${p}</p>`).join("")}${this.demo(l.demo)}<h3>Step by step</h3><ol>${l.steps.map(s=>`<li>${s}</li>`).join("")}</ol><div class="safety">⚠ <b>Safety:</b> ${l.safe}</div><p>
<button class="btn" id="lDone" ${done?"disabled":""}>${done?"Completed ✓":"Mark as completed"}</button>
<button class="btn ghost" id="lPrev" ${i===0?"disabled":""}>← Previous</button><button class="btn ghost" id="lNext" ${i===LESSONS.length-1?"disabled":""}>Next →</button></p>`;
document.getElementById("lBack").onclick=()=>Lessons.list();document.getElementById("lPrev").onclick=()=>Lessons.show(i-1);document.getElementById("lNext").onclick=()=>Lessons.show(i+1);
document.getElementById("lDone").onclick=()=>{d.lessons.push(i);Store.save();Lessons.show(i)};
const r=document.getElementById("plowR");if(r)r.oninput=()=>{const a=+r.value;document.getElementById("pl").setAttribute("x2",100-a);document.getElementById("pr").setAttribute("x2",100+a);document.getElementById("plowT").textContent=a<12?"Barely braking":a<35?"Medium braking":"Strong braking"};
window.scrollTo(0,0)}};
