(()=>{const h=location.hash.slice(1);if(['uqda','idrm','wejhatna','graduation'].includes(h))location.replace(`project-${h}.html`);if(h==='work')location.replace('projects.html');
const d=document.createElement('dialog');d.innerHTML='<form method="dialog"><button aria-label="Close">✕</button></form><img alt="">';document.body.append(d);
document.querySelectorAll('a.zoom').forEach(a=>a.onclick=e=>{e.preventDefault();d.querySelector('img').src=a.href;d.showModal()});
document.querySelectorAll('.frame button').forEach(b=>b.onclick=()=>{const f=b.parentNode,i=document.createElement('iframe');i.src=f.dataset.src;i.title='IDRM Power BI';i.allowFullscreen=true;f.replaceChildren(i)});
document.querySelectorAll('.viewer').forEach(v=>{const s=v.querySelector('.stage'),i=s.firstElementChild;let k=1,x=0,y=0,p;const r=()=>i.style.transform=`translate(${x}px,${y}px) scale(${k})`;
v.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const z=b.dataset.z;if(z==='reset'){k=1;x=y=0}else k=Math.min(8,Math.max(.5,k*(z==='in'?1.3:1/1.3)));r()});
s.onpointerdown=e=>{p=[e.clientX-x,e.clientY-y];s.setPointerCapture(e.pointerId)};s.onpointermove=e=>{if(p){x=e.clientX-p[0];y=e.clientY-p[1];r()}};s.onpointerup=s.onpointercancel=()=>p=null})})();
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const st=document.getElementById('mapStage');
if(st){const img=st.querySelector('.map-img'),hud=st.querySelectorAll('[data-depth]');
const move=(x,y)=>{img.style.transform=`rotateY(${x*12}deg) rotateX(${-y*12}deg) translateZ(12px)`;hud.forEach(h=>h.style.transform=`translate(${x*h.dataset.depth}px,${y*h.dataset.depth}px)`)};
st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect();move((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)});
['pointerleave','pointercancel','pointerup'].forEach(n=>st.addEventListener(n,()=>move(0,0)))}
if(!('IntersectionObserver' in window))return;
const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{e.target.style.transitionDelay=Math.min(i,5)*90+'ms';e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>{e.target.classList.remove('rv','in');e.target.style.transitionDelay=''},1500)}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('main .sec-head, main .project-card, main .recommendation-card, main .skill-title, main .skill-list, main .certs>li, main .byproj>div, main .gal2>figure, main details, main .poster, main .viewer, main .frame, main .project-paragraphs, main .project-skills, main .contact-row, main form').forEach(el=>{if(el.parentElement.closest('.rv'))return;el.classList.add('rv');io.observe(el)})})();
