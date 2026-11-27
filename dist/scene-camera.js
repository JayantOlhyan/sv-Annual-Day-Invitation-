/* Original authored camera tracks. Native scrolling is the only story clock. */
(function(scope){
 'use strict';
 const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
 const smooth=n=>n*n*(3-2*n);
 const tracks={
  prologue:[
   {selector:'.hero-art',keys:[{at:0,x:0,y:0,scale:1.015},{at:1,x:-1,y:-2,scale:1.055}]},
   {selector:'.depth-sky',keys:[{at:0,x:0,y:0,scale:1.06},{at:1,x:-.8,y:-1.2,scale:1.08}]},
   {selector:'.depth-gateway',keys:[{at:0,x:4,y:2,scale:1.015},{at:.55,x:-1,y:-.5,scale:1.06},{at:1,x:-4,y:-2,scale:1.10}]}
  ],
  spark:[
   {selector:'.spark-art',keys:[{at:0,x:0,y:0,scale:1.11},{at:.5,x:-1.2,y:-1,scale:1.145},{at:1,x:-2,y:-2,scale:1.17}]},
   {selector:'.spark-people',keys:[{at:0,x:3.5,y:2,scale:.98},{at:.45,x:-1,y:-1,scale:1.045},{at:1,x:-3,y:-3,scale:1.09}]}
  ],
  dawn:[
   {selector:'.dawn-art',keys:[{at:0,x:0,y:0,scale:1.075},{at:.64,x:-.7,y:-1,scale:1.035},{at:1,x:-1,y:-1.5,scale:1.025}]},
   {selector:'.dawn-monochrome',keys:[{at:0,x:0,y:0,scale:1.075},{at:.64,x:-.7,y:-1,scale:1.035},{at:1,x:-1,y:-1.5,scale:1.025}]}
  ]
 };
 function poseAt(keys,progress){
  const p=clamp(Number.isFinite(progress)?progress:0);
  if(!Array.isArray(keys)||!keys.length)throw new Error('Camera track requires keyframes');
  if(p<=keys[0].at)return {x:keys[0].x,y:keys[0].y,scale:keys[0].scale};
  let i=keys.findIndex(k=>k.at>=p);if(i<0)i=keys.length-1;
  const a=keys[Math.max(0,i-1)],b=keys[i];
  const t=a===b?0:smooth(clamp((p-a.at)/(b.at-a.at)));
  return Object.fromEntries(['x','y','scale'].map(k=>[k,a[k]+(b[k]-a[k])*t]));
 }
 function apertureAt(progress){
  const p=Number.isFinite(progress)?progress:0;
  const opening=smooth(clamp((p-.36)/.24));
  const radius=opening*1120;
  // Fixed harmonics create a ragged organic edge that is identical in reverse.
  const points=Array.from({length:96},(_,i)=>{
   const a=i*Math.PI/48;
   const r=radius*(1+.035*Math.sin(a*7+.4)+.019*Math.sin(a*17)+.012*Math.sin(a*31+.8));
   return `${(500+Math.cos(a)*r).toFixed(2)} ${(560+Math.sin(a)*r).toFixed(2)}`;
  });
  return {opening,path:'M'+points.join('L')+'Z',edgeAlpha:Math.sin(opening*Math.PI)*.72};
 }
 function tierFor({reduced=false,finePointer=false,saveData=false,lowMemory=false}={}){
  return reduced?'still':finePointer&&!saveData&&!lowMemory?'depth':'light';
 }
 function create(scenes){
  const root=document.documentElement;
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  const entries=new Map();let reduced=false,pointerFrame=0;
  const hero=document.querySelector('#prologue .scene-stage');
  const composition=hero?.querySelector('.depth-composition');
  const artwork=composition?[...composition.querySelectorAll('img')]:[];
  const markReady=()=>{if(artwork.length&&artwork.every(i=>i.complete&&i.naturalWidth))hero.classList.add('depth-ready');};
  artwork.forEach(i=>i.addEventListener('load',markReady));markReady();
  scenes.forEach(scene=>{
   if(!tracks[scene.id])return;
   const nodes=tracks[scene.id].map(track=>({...track,node:scene.querySelector(track.selector)})).filter(t=>t.node);
   entries.set(scene.id,nodes);
  });
  const dawn=document.querySelector('#dawn .scene-stage');
  let veil,hole,edge,lastOpening=-1;
  if(dawn){
   veil=document.createElementNS('http://www.w3.org/2000/svg','svg');
   veil.setAttribute('viewBox','0 0 1000 1000');veil.setAttribute('preserveAspectRatio','none');veil.setAttribute('aria-hidden','true');veil.classList.add('ink-aperture');
   veil.innerHTML='<defs><mask id="midnight-aperture-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><rect width="1000" height="1000" fill="white"/><path class="aperture-hole" fill="black"/></mask></defs><rect width="1000" height="1000" fill="#101f29" mask="url(#midnight-aperture-mask)"/><path class="aperture-edge" fill="none" stroke="#e8aa61" stroke-width="1.5"/>';
   dawn.append(veil);dawn.classList.add('aperture-ready');hole=veil.querySelector('.aperture-hole');edge=veil.querySelector('.aperture-edge');
  }
  const tier=()=>{
   const chosen=tierFor({reduced,finePointer:fine.matches,saveData:!!navigator.connection?.saveData,lowMemory:navigator.deviceMemory>0&&navigator.deviceMemory<=4});
   root.dataset.cameraTier=chosen;return chosen;
  };
  let currentTier=tier();
  const neutral=()=>{if(composition){composition.style.removeProperty('--gaze-x');composition.style.removeProperty('--gaze-y');}};
  fine.addEventListener('change',()=>{currentTier=tier();neutral();});
  addEventListener('pointermove',event=>{
   if(currentTier!=='depth'||!hero?.closest('.scene').classList.contains('is-near'))return;
   cancelAnimationFrame(pointerFrame);
   pointerFrame=requestAnimationFrame(()=>{
    if(currentTier!=='depth')return;
    const x=clamp(event.clientX/innerWidth)*2-1,y=clamp(event.clientY/innerHeight)*2-1;
    composition?.style.setProperty('--gaze-x',`${x*-5}px`);composition?.style.setProperty('--gaze-y',`${y*-3}px`);
   });
  },{passive:true});
  document.documentElement.addEventListener('pointerleave',neutral);
  return {
   update(id,progress){
    if(reduced)return;
    const strength=currentTier==='depth'?1:.65;
    for(const track of entries.get(id)||[]){
     const v=poseAt(track.keys,progress);
     track.node.style.transform=`translate3d(${v.x*strength}%,${v.y*strength}%,0) scale(${1+(v.scale-1)*strength})`;
    }
    if(id==='dawn'&&veil){
     const a=apertureAt(progress);
     if(a.opening!==lastOpening){
      hole.setAttribute('d',a.path);edge.setAttribute('d',a.path);edge.style.opacity=String(a.edgeAlpha);
      veil.style.visibility=a.opening>=1?'hidden':'visible';lastOpening=a.opening;
     }
    }
   },
   setReduced(value){
    reduced=value;currentTier=tier();cancelAnimationFrame(pointerFrame);neutral();
    entries.forEach(nodes=>nodes.forEach(({node})=>node.style.removeProperty('transform')));
    if(veil)veil.style.display=value?'none':'';
    lastOpening=-1;
   }
  };
 }
 const api={tracks,poseAt,apertureAt,tierFor,create};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else scope.BharatCamera=api;
})(globalThis);
