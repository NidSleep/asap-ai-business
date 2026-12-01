'use strict';
(() => {
 const root=document.documentElement, stage=document.querySelector('.product-stage'), toggle=document.querySelector('.motion-toggle'), preference=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=false, queued=false, responseAnimation;
 function disabled(){return paused||preference.matches}
 function update(){queued=false;const top=document.querySelector('.hero').getBoundingClientRect().top;stage.style.setProperty('--depth',disabled()?'0':Math.max(0,Math.min(1,(92-top)/550)).toFixed(4));}
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
 function sync(){root.classList.toggle('motion-enabled',!disabled());root.classList.toggle('motion-paused',disabled());if(disabled()){responseAnimation?.cancel();document.querySelector('.story').style.setProperty('--progress','0')}toggle.textContent=preference.matches?'Reduced motion enabled':paused?'Resume motion':'Pause motion';toggle.setAttribute('aria-pressed',String(disabled()));schedule()}
 toggle.addEventListener('click',()=>{paused=!paused;sync()});preference.addEventListener('change',sync);addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
 document.querySelector('.demo').addEventListener('click',event=>{if(!event.target.closest('button')||disabled())return;responseAnimation?.cancel();responseAnimation=document.querySelector('#demo-answer').animate([{opacity:.35,transform:'translateY(12px) scale(.975)'},{opacity:1,transform:'translateY(-2px) scale(1.006)',offset:.72},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:420,easing:'cubic-bezier(.2,.7,.3,1)'});});
 sync();
})();
