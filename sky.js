(()=>{const c=document.getElementById('sky'),x=c.getContext('2d');let w,h,s=[];
const m=matchMedia('(prefers-reduced-motion:reduce)').matches;
function r(){w=c.width=innerWidth;h=c.height=innerHeight;s=Array.from({length:Math.min(150,w*h/8000|0)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.3+.2,a:Math.random()*6.28,v:.4+Math.random()*1.2}))}
function d(t){x.clearRect(0,0,w,h);x.fillStyle='#cfd4ff';for(const p of s){x.globalAlpha=m?.7:.35+.65*Math.abs(Math.sin(p.a+t/1000*p.v));x.beginPath();x.arc(p.x,p.y,p.r,0,6.28);x.fill()}if(!m)requestAnimationFrame(d)}
addEventListener('resize',()=>{r();if(m)d(0)});r();d(0)})();
