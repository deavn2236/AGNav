'use strict';
(() => {
  const story=document.querySelector('#motivation');
  const play=document.querySelector('#story-play');
  const replay=document.querySelector('#story-replay');
  const slider=document.querySelector('#story-progress');
  const robot=document.querySelector('#moving-robot');
  const route=document.querySelector('#story-route');
  const status=document.querySelector('#story-status');
  const reply=document.querySelector('#story-reply');
  const bubble=document.querySelector('#verification-bubble');
  const stages=[...document.querySelectorAll('.story-stages span')];
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const phases=[
    {start:0,end:3,status:'Receiving the reference',reply:'I have the visual reference.'},
    {start:3,end:7,status:'Composing the goal',reply:'Keep the pattern. Change the color to dark green.'},
    {start:7,end:12,status:'Exploring the scene',reply:'I’ll search for the intended jacket.'},
    {start:12,end:17,status:'Checking candidate instances',reply:'A similar object can still be the wrong target.'},
    {start:17,end:22,status:'Navigating to the target',reply:'This jacket satisfies the reference and the modification.'},
    {start:22,end:26,status:'Intended target found',reply:'Found the dark green jacket near the closet.'}
  ];
  // A conceptual search path on the motivation scene; not a measured trajectory.
  const keyframes=[
    {time:0,x:379,y:298},{time:7,x:379,y:298},
    {time:8.3,x:379,y:350},{time:10,x:485,y:350},{time:11.4,x:563,y:360},
    {time:13.3,x:563,y:360},{time:14.4,x:485,y:350},{time:15.1,x:379,y:350},
    {time:15.9,x:379,y:218},{time:16.8,x:285,y:218},{time:18,x:285,y:195},
    {time:19,x:218,y:195},{time:20.2,x:171,y:195},{time:22,x:123,y:155},{time:26,x:123,y:155}
  ];
  let time=0,playing=!reduceMotion.matches,lastTimestamp=null,phase=-1,frameId=null,inView=true;
  const positionAt=(t)=>{
    let index=keyframes.findIndex(point=>point.time>t);
    if(index<0)index=keyframes.length-1;
    if(index===0)return keyframes[0];
    const a=keyframes[index-1],b=keyframes[index];
    const f=Math.max(0,Math.min(1,(t-a.time)/(b.time-a.time)));
    const smooth=f*f*(3-2*f);
    return {x:a.x+(b.x-a.x)*smooth,y:a.y+(b.y-a.y)*smooth};
  };
  function render(){
    const current=phases.findIndex(p=>time>=p.start && time<p.end);
    const newPhase=current<0?5:current;
    if(newPhase!==phase){
      phase=newPhase;story.dataset.phase=String(phase);status.textContent=phases[phase].status;reply.textContent=phases[phase].reply;
      stages.forEach((stage,index)=>stage.classList.toggle('active',index===phase));
    }
    const pos=positionAt(time);robot.setAttribute('transform',`translate(${pos.x.toFixed(2)} ${pos.y.toFixed(2)})`);
    const completed=keyframes.filter(p=>p.time>=7 && p.time<=time);
    route.setAttribute('d','M379 298'+completed.map(p=>` L${p.x} ${p.y}`).join('')+` L${pos.x.toFixed(2)} ${pos.y.toFixed(2)}`);
    route.setAttribute('stroke',time>=17?'#7ba88c':'#9dc3d9');
    const showBlue=time>=11.6 && time<13.6,showRed=time>=16.2 && time<18;
    bubble.style.opacity=showBlue||showRed?'1':'0';
    bubble.setAttribute('transform',showBlue?'translate(390 426)':'translate(300 90)');
    document.querySelector('#verification-title').textContent=showBlue?'Similar to the reference':'Same object category';
    document.querySelector('#verification-detail').textContent=showBlue?'But the color is unchanged.':'But a different visual identity.';
    slider.value=String(time);
    document.querySelector('#story-time').textContent=`0:${String(Math.floor(time)).padStart(2,'0')} / 0:26`;
    story.classList.toggle('is-paused',!playing);
    play.textContent=playing?'Pause animation':'Play animation';
  }
  function tick(timestamp){
    frameId=null;
    if(!playing || !inView || document.hidden){lastTimestamp=null;return;}
    if(lastTimestamp!==null)time=(time+(timestamp-lastTimestamp)/1000)%26;
    lastTimestamp=timestamp;render();frameId=requestAnimationFrame(tick);
  }
  function schedule(){if(frameId===null && playing && inView && !document.hidden)frameId=requestAnimationFrame(tick);}
  play.addEventListener('click',()=>{playing=!playing;lastTimestamp=null;render();schedule();});
  replay.addEventListener('click',()=>{time=0;playing=true;lastTimestamp=null;render();schedule();});
  slider.addEventListener('input',()=>{time=Number(slider.value);lastTimestamp=null;render();});
  document.addEventListener('visibilitychange',()=>{lastTimestamp=null;schedule();});
  reduceMotion.addEventListener('change',()=>{if(reduceMotion.matches){playing=false;render();}});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;lastTimestamp=null;schedule();},{threshold:.08}).observe(story);
  render();schedule();
})();
