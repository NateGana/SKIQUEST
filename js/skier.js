// The skier's physics: acceleration, braking, steering, momentum and jumping.
class Skier{constructor(m){this.m=m;this.x=0;this.z=0;this.v=3;this.vx=0;this.lean=0;this.air=0;this.lives=3;this.inv=0}
get height(){return this.air>0?Math.sin(Math.PI*(1-this.air/.7)):0}
update(dt,k,sens){const m=this.m,steer=(k.right?1:0)-(k.left?1:0);
if(k.up)this.v+=8*dt;else if(!k.down&&this.v<m.maxV*.45)this.v+=3*dt; // gentle downhill pull
if(k.down)this.v-=14*dt;
if(steer)this.v-=this.v*.08*dt; // turning scrubs a little speed
this.v=Math.max(0,Math.min(m.maxV,this.v));
this.vx+=(steer*m.turn*(3+this.v*.5)*sens-this.vx)*Math.min(1,6*dt);
this.x+=this.vx*dt;this.z+=this.v*dt;this.lean+=(steer-this.lean)*Math.min(1,8*dt);
if(k.jump&&this.air<=0)this.air=.7;if(this.air>0)this.air-=dt;if(this.inv>0)this.inv-=dt}}
