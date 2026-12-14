'use strict';
const id = name => document.getElementById(name);
const london = new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',hour:'2-digit',minute:'2-digit'});
function showTime(){ id('clock').textContent = london.format(new Date()); }
showTime();
setInterval(showTime,10000);

function choices(selector,callback){
  const buttons = document.querySelectorAll(selector+' button');
  buttons.forEach((button,i) => button.addEventListener('click',()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    callback(i);
  }));
}
function graph(i){
  const [peak,pass,selected,initial]=runs[i];
  id('peak').textContent=peak.toFixed(1)+' K';
  id('outcome').textContent='Final action '+(pass?'passed':'failed');
  const x=t=>48+496*t/selected.at(-1)[0], y=v=>176-(v-280);
  let svg='<g font-size="17" fill="#bbd2cc">';
  for(let k=300;k<=420;k+=40){
    svg+='<path d="M48 '+y(k)+'h496" stroke="#466563"/><text x="5" y="'+(y(k)+5)+'">'+k+'</text>';
  }
  for(let t=0;t<selected.at(-1)[0];t+=10) svg+='<text x="'+x(t)+'" y="202" text-anchor="middle">'+t+'</text>';
  const line=(points,color,dash)=>'<polyline stroke="'+color+'" fill="none" stroke-width="3" stroke-linejoin="round" stroke-dasharray="'+dash+'" points="'+points.map(([t,v])=>x(t)+','+y(v)).join(' ')+'"/>';
  id('curve').innerHTML=svg+'</g>'+line(selected,'#90f7ca','none')+line(initial,'#ffad77','8 6');
  id('curve').setAttribute('aria-label','Reactor temperature in kelvin against minutes after alarm. Final action '+(pass?'passed, AI proposal failed.':'failed, AI proposal passed.'));
}
choices('.toggle',graph);
graph(0);
choices('.answers',i=>{
  id('answer').textContent=(i===2?'Correct. ':'Insufficient. ')+'The excerpt gives no measurement. It neither confirms nor rules out a three-metre limit.';
});
for(const [name,list] of owners){
  const row=document.createElement('div');
  row.className='row';
  const squares=document.createElement('span');
  squares.className='squares';
  for(let i=1;i<=10;i++){
    const tile=document.createElement('i');
    if(list.includes(i))tile.className='yes';
    tile.title='Owner '+i+(list.includes(i)?' met both criteria':' did not meet both criteria');
    squares.append(tile);
  }
  row.append(name,squares,list.length+'/10');
  id('cells').append(row);
}
choices('#filters',i=>document.querySelectorAll('.papers a').forEach(a=>{
  a.hidden= i!==0 && a.hasAttribute('data-learning')!==(i===2);
}));

// A closed, twisted tube sampled along its length and around its cross-section.
const canvas=id('field'),ctx=canvas.getContext('2d');
const {sin,cos,PI}=Math, tau=PI*2;
const points=[];
const centre=t=>[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.26*sin(3*t)];
const unit=v=>v.map(c=>c/Math.hypot(...v));
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
for(let i=0;i<320;i++){
  const t=tau*i/320,base=centre(t),next=centre(t+.001);
  const tangent=unit(next.map((x,j)=>x-base[j]));
  const lateral=unit(cross(tangent,[0,0,1])),up=cross(tangent,lateral);
  for(let j=0;j<62;j++){
    const v=tau*j/62+t*2, r=.79+.14*sin(t*3);
    points.push(base.map((x,k)=>x+r*(cos(v)*lateral[k]+sin(v)*up[k])));
  }
}
let width,height,angle=.28,pitch=.44,drag=null,frame=0,visible=true;
const media=matchMedia('(prefers-reduced-motion: reduce)');
let playing=!media.matches;
const colors=Array.from({length:24},(_,i)=>'rgba(246,'+(105-i*2)+','+(48-i)+','+(.32+i*.029)+')');
function paint(){
  ctx.clearRect(0,0,width,height);
  const scale=Math.min(width/7.95,height/8.35),a=cos(angle),b=sin(angle),c=cos(pitch),d=sin(pitch);
  const groups=colors.map(()=>[]);
  for(const [x,y,z] of points){
    const X=x*a+z*b,Z=z*a-x*b,Y=y*c-Z*d,depth=y*d+Z*c;
    const s=scale*10/(10-depth*.45);
    const idx=Math.min(23,Math.max(0,Math.floor(12+depth*3.6)));
    groups[idx].push(width*.5+s*(X*.94-Y*.342),height*.47+s*(Y*.94+X*.342));
  }
  for(let k=0;k<groups.length;k++){
    const g=groups[k],r=scale*(.009+k*.00053);
    ctx.fillStyle=colors[k];
    ctx.beginPath();
    for(let i=0;i<g.length;i+=2){
      ctx.rect(g[i]-r,g[i+1]-r,r*2,r*2);
    }
    ctx.fill();
  }
}
function resize(){
  width=canvas.clientWidth;height=canvas.clientHeight;
  const density=Math.min(devicePixelRatio,2);
  canvas.width=width*density;canvas.height=height*density;
  ctx.setTransform(density,0,0,density,0,0);
  paint();
}
let last=0;
function animate(t){
  if(t-last>=50){
    angle+=Math.min(t-last,100)*.00013;
    last=t;
    paint();
  }
  frame=requestAnimationFrame(animate);
}
function update(){
  cancelAnimationFrame(frame);
  if(playing&&visible&&!drag&&!document.hidden)frame=requestAnimationFrame(animate);
  id('motion').setAttribute('aria-label',playing?'Pause animation':'Play animation');
  id('motion').querySelector('path').setAttribute('d',playing?'M3 2h3v12H3zm7 0h3v12h-3z':'M3 1l11 7L3 15z');
}
id('motion').onclick=()=>{playing=!playing;update()};
media.onchange=()=>{playing=!media.matches;update()};
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);
  drag=[e.clientX,e.clientY,angle,pitch];update();
};
canvas.onpointermove=e=>{
  if(!drag)return;
  angle=drag[2]+(e.clientX-drag[0])*.009;
  pitch=drag[3]+(e.clientY-drag[1])*.009;
  paint();
};
canvas.onlostpointercapture=()=>{drag=null;update()};
document.addEventListener('visibilitychange',update);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas);
new ResizeObserver(resize).observe(canvas);
document.querySelector('.artTools').hidden=false;
resize();
update();
