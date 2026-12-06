// Achievements unlock from saved progress, never from fake counters.
const Achievements={list:[
["first","First Steps","Complete your first lesson",d=>d.lessons.length>=1],
["beg","Snow Beginner","Complete five lessons",d=>d.lessons.length>=5],
["explorer","Mountain Explorer","Visit three destinations",d=>d.visited.length>=3],
["descent","First Descent","Complete a simulator run",d=>d.sim.runs>=1],
["speed","Speed Rider","Reach 80 km/h",d=>d.sim.maxSpeed>=80],
["slalom","Slalom Master","Complete the slalom challenge",d=>d.training.includes("slalom")],
["safety","Safety First","Finish the safety lesson and score 70%+ in the quiz",d=>d.lessons.includes(11)&&d.quiz.best>=70],
["scholar","Ski Scholar","Complete all lessons",d=>d.lessons.length>=LESSONS.length]],
check(){const d=Store.get();let n=0;for(const a of this.list)if(!d.ach.includes(a[0])&&a[3](d)){d.ach.push(a[0]);n++;App.toast("🏆 Achievement: "+a[1])}if(n)Store.save()},
render(){const d=Store.get();document.getElementById("achGrid").innerHTML=this.list.map(a=>`<div class="card ${d.ach.includes(a[0])?"":"lock"}"><b>${d.ach.includes(a[0])?"🏆":"🔒"} ${a[1]}</b><br>${a[2]}</div>`).join("")}};
