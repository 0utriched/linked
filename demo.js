(()=>{
const feed=document.getElementById('feed'),typed=document.getElementById('typed'),pill=document.getElementById('pill');
if(!feed)return;
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const LOGO='<svg width="20" height="20" viewBox="0 0 32 32" fill="none"><circle cx="8" cy="16" r="6" stroke="#fff" stroke-width="3"/><circle cx="24" cy="16" r="6" stroke="#fff" stroke-width="3"/><path d="M13 16h6" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
const U={sam:{n:'Sam',c:'#5865f2'},rin:{n:'Rin',c:'#e0703a',app:1},bot:{n:'Linked',c:'linear-gradient(135deg,#6b78ff,#a06bff)',app:1,logo:1}};
let timer,secs=0;
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function add(u,t,q){
  const p=U[u],d=document.createElement('div');d.className='msg';
  d.innerHTML='<div class="av" style="background:'+p.c+'">'+(p.logo?LOGO:p.n[0])+'</div><div class="bd"><b>'+p.n+(p.app?'<span class="app">APP</span>':'')+'</b>'+(q?'<div class="q">Replying to <u>'+q[0]+'</u> '+q[1]+'</div>':'')+'<p>'+t+'</p></div>';
  feed.appendChild(d);
  while(feed.children.length>7)feed.firstChild.remove();
  return d;
}
function state(c,t){pill.className='pill '+c;pill.textContent=t}
async function type(s){for(const ch of s){typed.textContent+=ch;await sleep(75)}await sleep(380);typed.textContent=''}
function still(){
  add('bot','📞 <strong class="ok">Connected to Rin</strong>');
  add('rin','hey! Lisbon here. where are you?');
  add('sam','Toronto! how is the weather there?');
  add('rin','sunny and 24°. you?',['Sam','Toronto! how is the weather…']);
  state('c','Connected');
}
async function run(){
  clearInterval(timer);feed.innerHTML='';secs=0;state('','Idle');
  await sleep(900);
  await type('l.c');add('sam','l.c');state('s','Searching');
  await sleep(500);add('bot','📞 <strong>Looking for a call...</strong>');
  await sleep(1900);add('bot','📞 <strong class="ok">Connected to Rin</strong>');
  state('c','Connected 0:00');timer=setInterval(()=>{secs++;state('c','Connected '+fmt(secs))},1000);
  await sleep(1200);add('rin','hey! Lisbon here. where are you?');
  await sleep(1500);await type('Toronto! how is the weather there?');add('sam','Toronto! how is the weather there?');
  await sleep(500);const t=document.createElement('div');t.className='tp';t.innerHTML='<i></i><i></i><i></i>';feed.appendChild(t);
  await sleep(1700);t.remove();add('rin','sunny and 24°. you?',['Sam','Toronto! how is the weather…']);
  await sleep(2400);await type('l.h');add('sam','l.h');
  clearInterval(timer);state('e','Ended');
  await sleep(450);add('bot','☎️ <strong>Call ended.</strong> You hung up. Length: '+fmt(secs));
  await sleep(4500);run();
}
rm?still():run();
})();
