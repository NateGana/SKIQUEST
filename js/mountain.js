// Builds a course (trees, rocks, tokens, gates) for each difficulty and the Mountain Explorer.
const Mountain={
modes:{beginner:{name:"Beginner",width:18,amp:2,maxV:16,len:1200,obs:.025,turn:1.1},intermediate:{name:"Intermediate",width:13,amp:3.5,maxV:22,len:1800,obs:.05,turn:1.5},advanced:{name:"Advanced",width:9,amp:5,maxV:28,len:2400,obs:.09,turn:1.9}},
curve(z,m){return Math.sin(z/90)*m.amp+Math.sin(z/37)*m.amp*.3},
// kind: "run" (normal), "slalom" or "obstacles" for the training section.
build(m,kind){const o=[];const r=Math.random;
for(let z=20;z<m.len;z+=7){const c=this.curve(z,m);
 o.push({t:"tree",x:c-m.width/2-1-r()*3,z},{t:"tree",x:c+m.width/2+1+r()*3,z});
 if(kind==="slalom")continue;
 const p=kind==="obstacles"?.12:m.obs;
 if(z>60&&r()<p)o.push({t:r()<.5?"rock":"tree",x:c+(r()-.5)*(m.width-3),z});
 else if(r()<.05)o.push({t:"token",x:c+(r()-.5)*(m.width-4),z})}
if(kind==="slalom")for(let z=50,s=1;z<m.len;z+=35,s=-s)o.push({t:"gate",x:this.curve(z,m)+s*2.5,z});
else for(let i=1;i<4;i++)o.push({t:"flag",x:this.curve(m.len*i/4,m),z:m.len*i/4});
o.push({t:"finish",x:this.curve(m.len,m),z:m.len});return o.sort((a,b)=>a.z-b.z)}};
