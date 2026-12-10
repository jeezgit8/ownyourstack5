(()=>{'use strict';const section=document.getElementById('learning-studio');if(!section)return;
const mq=matchMedia('(prefers-reduced-motion: reduce)'),clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const outgoing=document.querySelector('#tear.ldi [data-stage]'),stage=section.querySelector('.lg-stage');
let raf=0;
function render(){raf=0;const r=section.getBoundingClientRect(),h=stage.offsetHeight||innerHeight,runway=(outgoing?.offsetHeight||h)*.60;
const t=mq.matches?1:clamp((runway-r.top)/runway),active=!mq.matches&&r.top>0&&r.top<runway;
const exit=ease(t/.82),arrive=ease((t-.16)/.84),background=ease((t-.35)/.65);
section.classList.toggle('lg-exchange-active',active);
section.classList.toggle('lg-exchange-waiting',!mq.matches&&r.top>=runway);
section.style.setProperty('--exchange-align',active?`${-r.top}px`:'0px');
section.style.setProperty('--exchange-in',active?arrive:1);
section.style.setProperty('--exchange-background',active?background:1);
if(outgoing){outgoing.classList.toggle('ldi-exchange-active',active);outgoing.style.setProperty('--exchange-out',active?exit:0);outgoing.style.setProperty('--exchange-depth',active?ease(t):0);}
const p=mq.matches?1:clamp(-r.top/Math.max(1,r.height-h));
const rise=(a,b)=>ease((p-a)/(b-a)),fall=(a,b)=>1-rise(a,b);const vars={enter:rise(0,.15),split:rise(.15,.30)*fall(.70,.85),ask:rise(.30,.45)*fall(.66,.82),result0:rise(.45,.53)*fall(.72,.85),result1:rise(.51,.59)*fall(.74,.85),result2:rise(.57,.65)*fall(.76,.85),progress:p};for(const [k,v] of Object.entries(vars))section.style.setProperty('--'+k,v);section.dataset.learningProgress=p.toFixed(4);section.dataset.exchangeProgress=t.toFixed(4);section.dataset.exchangePhase=mq.matches?'reduced':r.top>=runway?'waiting':active?'exchange':'complete';}
function schedule(){if(!raf)raf=requestAnimationFrame(render)}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});addEventListener('pageshow',schedule);mq.addEventListener?.('change',schedule);schedule();})();
