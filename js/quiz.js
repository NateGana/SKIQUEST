// Knowledge quiz: the answer is only revealed after Submit.
const Quiz={i:0,sel:null,sub:false,score:0,
render(){const el=document.getElementById("quiz"),d=Store.get();
if(this.i>=QUIZ.length){const pct=Math.round(this.score/QUIZ.length*100);d.quiz.taken++;d.quiz.last=pct;d.quiz.best=Math.max(d.quiz.best,pct);Store.save();
el.innerHTML=`<h2>Results</h2><div class="card"><h3>${this.score} / ${QUIZ.length} (${pct}%)</h3><p>Best: ${d.quiz.best}%</p><button class="btn" id="qr">Retry quiz</button></div>`;document.getElementById("qr").onclick=()=>{Quiz.i=0;Quiz.score=0;Quiz.render()};return}
const q=QUIZ[this.i];el.innerHTML=`<h2>Knowledge Quiz</h2><div class="bar"><i style="width:${this.i/QUIZ.length*100}%"></i></div><p>Question ${this.i+1} of ${QUIZ.length}</p><h3>${q.q}</h3>`+q.o.map((o,k)=>`<label class="opt" data-k="${k}">${o}</label>`).join("")+`<div id="qf"></div><button class="btn" id="qs" disabled>Submit answer</button>`;
this.sel=null;this.sub=false;const sb=document.getElementById("qs");
el.querySelectorAll(".opt").forEach(o=>o.onclick=()=>{if(Quiz.sub)return;Quiz.sel=+o.dataset.k;el.querySelectorAll(".opt").forEach(x=>x.classList.remove("sel"));o.classList.add("sel");sb.disabled=false});
sb.onclick=()=>{if(!Quiz.sub){Quiz.sub=true;const ok=Quiz.sel===q.a;if(ok)Quiz.score++;el.querySelectorAll(".opt").forEach(x=>{const k=+x.dataset.k;if(k===q.a)x.classList.add("right");else if(k===Quiz.sel)x.classList.add("wrong")});
document.getElementById("qf").innerHTML=`<p><b>${ok?"Correct!":"Not quite."}</b> ${q.e}</p>`;sb.textContent=Quiz.i===QUIZ.length-1?"See results":"Next question"}else{Quiz.i++;Quiz.render()}}}};
