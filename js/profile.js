// Profile page: name, stats and settings (all saved in localStorage).
const Profile={render(){const d=Store.get(),s=d.settings;document.getElementById("profile").innerHTML=`<h2>Profile & Settings</h2><div class="card"><p>Name <input id="pName" value="${d.name.replace(/"/g,"&quot;")}"></p>
<p>Level: <b>${App.level()}</b> · Lessons ${d.lessons.length}/${LESSONS.length} · Runs ${d.sim.runs} · Best score ${d.sim.best} · Quiz best ${d.quiz.best}% · Achievements ${d.ach.length}</p>
<p><label><input type="checkbox" id="pSfx" ${s.sfx?"checked":""}> Sound effects</label> <label><input type="checkbox" id="pMus" ${s.music?"checked":""}> Background music</label></p>
<p>Simulator sensitivity <input type="range" id="pSens" min="0.5" max="1.5" step="0.1" value="${s.sens}"></p>
<p>Theme <select id="pTheme"><option value="dark">Dark</option><option value="light">Light</option><option value="glacier">Glacier</option></select></p>
<button class="btn" id="pSave">Save</button> <button class="btn ghost" id="pReset">Reset progress</button></div>`;
document.getElementById("pTheme").value=s.theme;
document.getElementById("pSave").onclick=()=>{d.name=document.getElementById("pName").value.trim()||"Skier";s.sfx=pSfx.checked;s.music=pMus.checked;s.sens=+pSens.value;s.theme=pTheme.value;App.theme();Sfx.music();Store.save();App.toast("Saved")};
document.getElementById("pReset").onclick=()=>{if(confirm("Reset all progress? This cannot be undone.")){Store.reset();App.init2();Profile.render()}}}};
