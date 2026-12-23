(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse=matchMedia('(pointer: coarse)').matches;

/* Restore saved theme on pages that do not run the main theme code */
(()=>{try{const t=localStorage.getItem('aryam-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}})();

/* Lightbox for certificate previews */
const dlg=document.createElement('dialog');dlg.className='rf-lightbox';
dlg.innerHTML='<form method="dialog"><button class="rf-close" aria-label="Close">✕</button></form><img alt="">';
document.body.appendChild(dlg);
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a.zoom');if(!a)return;e.preventDefault();dlg.querySelector('img').src=a.getAttribute('href');dlg.showModal()});

/* Scroll reveal (skipped for reduced motion) */
if(!reduce&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target)}),{rootMargin:'0px 0px -8% 0px'});
 document.querySelectorAll('main .sec-head,main .project-card,main .skill-cat,main .certs>li,main .recommendation-card,main .project-tags,main .project-hero-image,main .workflow-viewer,main .content-section>*').forEach(el=>{el.classList.add('rf-reveal');io.observe(el)});
}

/* Hero map: pointer, touch drag and device tilt */
const st=document.getElementById('mapStage');
if(st&&!reduce){
 const img=st.querySelector('.map-img'),hud=[...st.querySelectorAll('[data-depth]')];
 let tx=0,ty=0,cx=0,cy=0,raf=0;
 const paint=()=>{img.style.transform=`rotateY(${cx*12}deg) rotateX(${-cy*12}deg) translateZ(12px)`;hud.forEach(h=>h.style.transform=`translate(${cx*h.dataset.depth}px,${cy*h.dataset.depth}px)`)};
 const loop=()=>{cx+=(tx-cx)*.15;cy+=(ty-cy)*.15;paint();raf=Math.abs(tx-cx)+Math.abs(ty-cy)>.001?requestAnimationFrame(loop):0};
 const aim=(x,y)=>{tx=Math.max(-.5,Math.min(.5,x));ty=Math.max(-.5,Math.min(.5,y));if(!raf)raf=requestAnimationFrame(loop)};
 st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect();aim((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)});
 ['pointerleave','pointercancel','pointerup'].forEach(n=>st.addEventListener(n,()=>aim(0,0)));
 st.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')st.setPointerCapture(e.pointerId)});
 st.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&e.buttons===1){const r=st.getBoundingClientRect();aim((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)}});
 if(coarse&&'DeviceOrientationEvent' in window){
  const on=()=>window.addEventListener('deviceorientation',e=>{if(e.gamma==null)return;aim(Math.max(-.5,Math.min(.5,e.gamma/90)),Math.max(-.5,Math.min(.5,(e.beta-45)/90)))});
  if(typeof DeviceOrientationEvent.requestPermission==='function'){
   st.addEventListener('touchend',()=>DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted')on()}).catch(()=>{}),{once:true});
  }else on();
 }
}

/* ModelBuilder viewer: zoom buttons, drag to pan, ctrl+wheel zoom */
document.querySelectorAll('.workflow-viewer').forEach(v=>{
 const pan=v.querySelector('.svg-pan'),img=v.querySelector('img');if(!pan||!img)return;
 let k=1,x=0,y=0,drag=null;
 const paint=()=>{img.style.transform=`translate(${x}px,${y}px) scale(${k})`};
 const zoom=f=>{k=Math.min(6,Math.max(.6,k*f));paint()};
 v.querySelectorAll('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{const z=b.dataset.zoom;if(z==='reset'){k=1;x=0;y=0;paint()}else zoom(z==='in'?1.25:.8)}));
 pan.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();zoom(e.deltaY<0?1.1:.9)},{passive:false});
 pan.addEventListener('pointerdown',e=>{drag=[e.clientX-x,e.clientY-y];pan.setPointerCapture(e.pointerId);pan.style.cursor='grabbing'});
 pan.addEventListener('pointermove',e=>{if(!drag)return;x=e.clientX-drag[0];y=e.clientY-drag[1];paint()});
 ['pointerup','pointercancel'].forEach(n=>pan.addEventListener(n,()=>{drag=null;pan.style.cursor=''}));
});
})();
