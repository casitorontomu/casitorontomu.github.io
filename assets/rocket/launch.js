/* Native-scroll launch sequence. The original two rendered rocket layers and
   simulated exhaust are followed by a Canvas particle formation of the actual
   CASI badge. No external requests, WebGL, or scroll event interception. */
(()=>{
'use strict';
const chapter=document.querySelector('.hero-chapter'),hero=document.querySelector('.immersive-hero'),pause=document.querySelector('#space-pause');
if(!chapter||!hero)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),small=matchMedia('(max-width:760px)');
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)},between=(p,a,b)=>ease((p-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t;
let disabled=reduce.matches,paused=disabled,queued=false,visible=true,p=0;
const style=hero.style;
const canvas=document.querySelector('#launch-crest-canvas'),logo=document.querySelector('.launch-crest-logo');
let ctx=null;try{ctx=canvas?.getContext('2d')}catch(e){}
let previousW=0,previousH=0,previousDPR=0,hasDrawn=false;
let seed=90741;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
const particles=[],embers=[];
if(window.CASI_CREST_POINTS){
 const data=atob(window.CASI_CREST_POINTS);
 for(let j=0;j<data.length;j+=5){
  const dx=data.charCodeAt(j)/125-.5,dy=data.charCodeAt(j+1)/125-.5;
  particles.push({dx,dy,rr:Math.hypot(dx,dy),ang:Math.atan2(dy,dx),r:data.charCodeAt(j+2),g:data.charCodeAt(j+3),b:data.charCodeAt(j+4),delay:rand(),spread:rand(),start:rand(),jitter:rand()*Math.PI*2,hue:rand(),size:.85+rand()*.95});
 }
}
for(let j=0;j<295;j++)embers.push({t:rand(),j:rand()*2-1,k:.1+rand()*.9,size:.45+rand()*1.45,r:rand()});
function set(v,value){style.setProperty('--'+v,String(value))}
function dot(x,y,r,color,alpha){ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
function drawCrest(p,crestIn){
 if(!ctx||!canvas||!logo)return;
 const wake=between(p,.38,.48)*(1-between(p,.58,.76));
 const appear=between(p,.43,.54)*(1-crestIn);
 if(wake<.002&&appear<.002){if(hasDrawn){ctx.clearRect(0,0,previousW,previousH);hasDrawn=false}set('crest-canvas-opacity',0);return}
 const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio||1,1.5);
 if(!w||!h)return;
 if(w!==previousW||h!==previousH||dpr!==previousDPR){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);previousW=w;previousH=h;previousDPR=dpr}
 ctx.clearRect(0,0,w,h);hasDrawn=true;set('crest-canvas-opacity',1);
 // A luminous wake stays behind the ascending rocket. The curved, translucent plume
 // then breaks apart into the same colored particles that compose the actual logo.
 if(wake>.002){
  const g=ctx.createLinearGradient(.02*w,.99*h,.96*w,.03*h);
  g.addColorStop(0,'#488bcd00');g.addColorStop(.38,'#6eb1f860');g.addColorStop(.68,'#ddf1ff58');g.addColorStop(1,'#ddf1ff00');
  ctx.save();ctx.globalAlpha=wake*.26;ctx.strokeStyle=g;ctx.lineWidth=Math.min(42,h*.06);ctx.lineCap='round';ctx.shadowColor='#6da9ef88';ctx.shadowBlur=16;ctx.beginPath();ctx.moveTo(-.05*w,1.05*h);ctx.bezierCurveTo(.23*w,.72*h,.57*w,.41*h,.94*w,.02*h);ctx.stroke();ctx.restore();
  for(const e of embers){const u=(e.t+p*.95)%1;const x=-.04*w+1.04*w*u,y=1.02*h-.99*h*u+e.j*(17+e.k*Math.min(50,h*.08));dot(x,y,e.size,e.r>.67?'#ffd176':'#b8ddff',wake*(.17+.47*(1-u)))}
 }
 if(appear>.002&&particles.length){
  const cx=w/2,cy=h/2,size=logo.clientWidth||Math.min(w*.48,h*.64,540);
  const unit=size/447;
  for(const o of particles){
   const u=between(p,.463+o.delay*.075,.775+o.delay*.028);
   const sx=.083*w+.82*w*o.start,sy=.94*h-.91*h*o.start+(o.spread-.5)*Math.min(h*.18,115);
   const radius=mix((280+o.spread*105)*unit,o.rr*size,u);
   const a=o.ang+(1-u)*2.9+Math.sin(o.jitter)*.44*(1-u);
   const ox=cx+Math.cos(a)*radius,oy=cy+Math.sin(a)*radius;
   const turn=between(p,.48+o.delay*.055,.66+o.delay*.04);
   const x=mix(sx,ox,turn),y=mix(sy,oy,turn);
   const r=Math.round(mix(145+(o.hue>.45?96:0),o.r,u)),g=Math.round(mix(195,o.g,u)),b=Math.round(mix(244-(o.hue>.45?137:0),o.b,u));
   dot(x,y,mix(o.size,2.05*unit,u),'rgb('+r+','+g+','+b+')',appear*mix(.43,.95,u));
  }
 }
 ctx.globalAlpha=1;
}
function render(){
 queued=false;if(!visible)return;
 const header=document.querySelector('.topbar')?.getBoundingClientRect().height||82;
 const distance=Math.max(1,chapter.offsetHeight-hero.offsetHeight);
 p=(paused||disabled||small.matches)?0:clamp((header-chapter.getBoundingClientRect().top)/distance);
 // Preserve the original bright launch and blueprint timing, extending only the
 // end of the scroll chapter so the plume can form the crest before returning white.
 const q=clamp(p/.57);
 const night=between(q,.09,.34)*(1-between(p,.86,.98));
 const wire=between(q,.08,.28)*(1-between(q,.38,.58));
 const fire=between(q,.56,.69)*(1-between(q,.94,1));
 const lift=between(q,.62,1),center=between(q,.02,.34),zoom=between(q,.22,.63),copy=1-between(q,.04,.25);
 const crestIn=between(p,.766,.851),crestScale=1-.08*between(p,.86,.99);
 set('night',night.toFixed(3));set('wire',wire.toFixed(3));set('fire',fire.toFixed(3));
 set('title-opacity',copy.toFixed(3));set('title-y',(-34*(1-copy))+'px');
 set('ship-x',(-22*center+84*lift)+'vw');set('ship-y',(-8*center-82*lift)+'vh');
 set('ship-scale',(1+.22*zoom+.09*lift).toFixed(3));set('ship-rotate',(-12*center-24*lift).toFixed(2)+'deg');
 set('ship-opacity',(1-between(q,.89,.995)).toFixed(3));set('grid-opacity',(wire*.47).toFixed(3));
 set('crest-opacity',crestIn.toFixed(3));set('crest-scale',crestScale.toFixed(3));
 // Keep the finished logo visible as the sticky section naturally scrolls out.
 // This removes the former blank white screen at the end of the launch.
 drawCrest(p,crestIn);
 hero.classList.toggle('in-flight',night>.55);hero.classList.toggle('copy-hidden',copy<.08);
}
function request(){if(!queued){queued=true;requestAnimationFrame(render)}}
function resetMotion(){disabled=reduce.matches;paused=disabled;updateButton();request()}
function updateButton(){if(pause){pause.textContent=paused?'Enable animation':'Skip animation';pause.setAttribute('aria-pressed',String(paused))}hero.classList.toggle('motion-paused',paused||disabled);chapter.classList.toggle('motion-paused',paused||disabled)}
pause?.addEventListener('click',()=>{paused=!paused;if(!paused)disabled=false;updateButton();request()});
reduce.addEventListener('change',resetMotion);small.addEventListener('change',request);
window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request,{passive:true});
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)request()},{rootMargin:'150px'}).observe(chapter);
updateButton();request();
})();
