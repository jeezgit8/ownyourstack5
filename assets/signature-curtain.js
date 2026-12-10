/* Pure scroll-position state; no extra scroll engine, pinning library or timer. */
(()=>{'use strict';
const root=document.documentElement,space=document.getElementById('campus-handoff-space'),tail=document.getElementById('tail'),curtain=document.getElementById('signature-curtain');
if(!space||!tail||!curtain)return;
const gold=curtain.querySelector('.curtain-gold'),aqua=curtain.querySelector('.curtain-aqua'),back=curtain.querySelector('.curtain-backing');
const mq=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=x=>Math.max(0,Math.min(1,x));
// Solve cubic-bezier(.72,0,.17,1) for its x coordinate, then evaluate y.
function ease(x){x=clamp(x);let l=0,r=1;for(let i=0;i<18;i++){const t=(l+r)/2,u=1-t,v=3*u*u*t*.72+3*u*t*t*.17+t*t*t;if(v<x)l=t;else r=t;}const t=(l+r)/2;return x===0?0:x===1?1:3*(1-t)*t*t+t*t*t;}
// Hold the curtain closed until the actual receipt stage reaches the viewport.
// The receipt gets a dedicated opening runway before its own animation begins.
function state(){
 if(mq.matches)return {active:false,center:0,close:0,back:0,copy:1,nav:1};
 const h=innerHeight,s=space.getBoundingClientRect();
 const receipt=tail.querySelector('#tear'),r=receipt.getBoundingClientRect();
 const stage=receipt.querySelector('[data-stage]');
 const stageHeight=stage?.getBoundingClientRect().height||h;
 const openingDistance=Math.max(1,stageHeight*.25);
 const runway=openingDistance+stageHeight*.08;
 const q=clamp((h-s.top)/Math.max(1,s.height));
 const open=clamp(-r.top/openingDistance);
 const active=q>0&&open<1;
 const center=ease(clamp(q/.45));
 const closing=ease(clamp((q-.45)/.55));
 const opening=ease(open);
 const close=closing*(1-opening);
 // Once the next stage is in position, dissolve the backing as the panels part.
 const backing=ease(clamp((q-.82)/.18))*(1-opening);
 return {active,center:active?center*(1-opening):0,close,back:backing,copy:1-center,nav:1-center+center*opening,runway,open,revealed:open>=1};
}
window.campusHandoffState=state;
let ready=false, generation=0, pending=false;
window.ldiCurtainGate={ready:false};
function publish(ready){window.ldiCurtainGate={ready};window.dispatchEvent(new Event("ldi-handoff-frame"));}
let raf=0;function render(){raf=0;const v=state();root.classList.toggle('campus-handoff-active',v.active);curtain.classList.toggle('is-active',v.active&&(v.close>0||v.back>0));root.style.setProperty('--handoff-copy',v.active?v.copy:1);root.style.setProperty('--handoff-nav',v.active?v.nav:1);gold.style.transform=`translate3d(${-105*(1-v.close)}%,0,0)`;aqua.style.transform=`translate3d(${105*(1-v.close)}%,0,0)`;back.style.opacity=v.back;
const stage=tail.querySelector('#tear [data-stage]'),bounds=stage.getBoundingClientRect();
const panelsClear=gold.getBoundingClientRect().right<=1&&aqua.getBoundingClientRect().left>=innerWidth-1;
const fullyVisible=bounds.top<=1&&bounds.bottom>=Math.min(innerHeight,bounds.height)-1;
const passed=tail.querySelector('#tear').getBoundingClientRect().bottom<=bounds.height+1;
const eligible=mq.matches||(v.revealed&&panelsClear&&!curtain.classList.contains('is-active')&&(fullyVisible||passed));
if(!eligible){ready=false;pending=false;generation++;publish(false);}
else if(ready){publish(true);}
else if(!pending){pending=true;const token=++generation;publish(false);requestAnimationFrame(()=>requestAnimationFrame(()=>{if(token!==generation)return;pending=false;ready=true;render();}));}
else publish(false);
}
function schedule(){if(!raf)raf=requestAnimationFrame(render)}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});addEventListener('pageshow',schedule);mq.addEventListener?.('change',schedule);addEventListener('ldi-ready',schedule);render();
})();
