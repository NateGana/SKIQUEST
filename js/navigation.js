// Switches between sections; the simulator pauses itself when you leave it.
const Nav={go(id){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===id));
document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("on",b.dataset.v===id));
document.getElementById("side").classList.remove("open");if(id!=="simulator"&&typeof Sim!=="undefined")Sim.leave();
if(id==="profile")Profile.render();if(id==="achievements")Achievements.render();window.scrollTo(0,0)},
init(){document.querySelectorAll("#nav button").forEach(b=>b.onclick=()=>Nav.go(b.dataset.v));
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>Nav.go(b.dataset.go));
document.getElementById("menuBtn").onclick=()=>document.getElementById("side").classList.toggle("open")}};
