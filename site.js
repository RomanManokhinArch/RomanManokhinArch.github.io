// home: on a narrow screen frame the building, and draw the structural grid behind the project list
const hero=document.getElementById('hero');
if(hero){const m=matchMedia('(max-width:700px)'),f=()=>hero.setAttribute('viewBox',m.matches?'640 60 1000 1020':'0 0 1920 1080');m.onchange=f;f()}
const grid=document.querySelector('.grid');
if(grid){const lay=()=>{grid.querySelectorAll('.gl').forEach(x=>x.remove());if(innerWidth<=1100)return;const li=[...grid.querySelectorAll('li')],G=grid.getBoundingClientRect(),w=G.width/3,add=(c,k,v,t)=>{const d=document.createElement('div');d.className='gl '+c;d.setAttribute('aria-hidden','true');d.style[k]=v+'px';d.innerHTML='<i>'+t+'</i>';grid.append(d)};if(!('IntersectionObserver' in window))grid.classList.add('in');
 for(let i=0;i<4;i++)add('v','left',i*w,i+1);const y=[0,li[1].getBoundingClientRect().top-G.top,li[4].getBoundingClientRect().top-G.top,G.height];y.forEach((v,i)=>add('h','top',v,'ABCD'[i]))};
 new ResizeObserver(lay).observe(grid);document.fonts&&document.fonts.ready.then(lay);
 new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){grid.classList.add('in');o.disconnect()}},{rootMargin:'0px 0px -25% 0px'}).observe(grid);
 // the bubbles around the bay you point at light up
 const on=(i,v)=>{const c=i?(i-1)%3:2,q=i?1+Math.floor((i-1)/3):0,V=grid.querySelectorAll('.gl.v'),H=grid.querySelectorAll('.gl.h');[V[c],V[c+1],H[q],H[q+1]].forEach(g=>g&&g.classList.toggle('on',v))};
 grid.querySelectorAll('li').forEach((l,i)=>{l.addEventListener('pointerenter',()=>on(i,true));l.addEventListener('pointerleave',()=>on(i,false));l.addEventListener('focusin',()=>on(i,true));l.addEventListener('focusout',()=>on(i,false))})}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// home hero: the view shifts with the pointer and the perspective lines near it get stronger
if(hero&&!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches){const box=hero.parentNode,L=[...hero.querySelectorAll('line')].map(l=>[l,...['x1','y1','x2','y2'].map(k=>+l.getAttribute(k))]);let tx=0,ty=0,x=0,y=0,run=0;
 const tick=()=>{x+=(tx-x)*.07;y+=(ty-y)*.07;hero.style.transform='scale(1.03) translate('+(-x*14).toFixed(2)+'px,'+(-y*9).toFixed(2)+'px)';run=Math.abs(tx-x)+Math.abs(ty-y)>.002?requestAnimationFrame(tick):0};hero.style.transform='scale(1.03)';
 box.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!run)run=requestAnimationFrame(tick);const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(hero.getScreenCTM().inverse());
  L.forEach(([l,a,b,c,d])=>{const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((p.x-a)*u+(p.y-b)*v)/(u*u+v*v))),q=Math.hypot(p.x-a-t*u,p.y-b-t*v);l.style.strokeWidth=q<90?1.6+2.4*(1-q/90):''})});
 box.addEventListener('pointerleave',()=>L.forEach(k=>k[0].style.strokeWidth=''))}
// header comes back when you scroll up; project pages show reading progress and a slow drift on the top image
const top_=document.querySelector('.top'),ph=document.querySelector('.ph img');let ly=scrollY,bar;
if(document.body.classList.contains('proj')){bar=document.createElement('div');bar.className='prog';document.body.append(bar)}
const onS=()=>{const y=scrollY,far=y>innerHeight*.75;if(far!=top_.classList.contains('fix')){top_.classList.remove('go2','show');top_.classList.toggle('fix',far);if(far)requestAnimationFrame(()=>requestAnimationFrame(()=>top_.classList.add('go2')))}else if(far&&Math.abs(y-ly)>4)top_.classList.toggle('show',y<ly);
 if(Math.abs(y-ly)>4)ly=y;if(bar)bar.style.transform='scaleX('+y/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';if(ph&&!calm&&y<innerHeight)ph.style.transform='translateY('+y*.16+'px)'};
addEventListener('scroll',onS,{passive:true});onS();
// things below the screen slide in once, images wipe open from the top
if(!calm&&'IntersectionObserver' in window&&Element.prototype.animate){const el=[...document.querySelectorAll('.txt,.row>figure,.grid li,.book>*,.about>h2,.about>h3,.about>.big,.about>.go,.job,.about dl>div,.tools li,.next span')].filter(x=>x.getBoundingClientRect().top>innerHeight*.95),E='cubic-bezier(.2,.7,.2,1)';
 const io=new IntersectionObserver(a=>a.forEach(x=>{if(!x.isIntersecting)return;const t=x.target;io.unobserve(t);t.classList.remove('rv');const delay=Math.min(8,[...t.parentNode.children].indexOf(t))*(t.matches('.row>figure,.tools li,.grid li,dl>div')?70:0),b=t.matches('figure')&&t.firstElementChild;
  if(b){b.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:750,delay,easing:E,fill:'backwards'});t.lastElementChild.animate([{opacity:0},{opacity:1}],{duration:400,delay:delay+350,fill:'backwards'})}
  else t.animate([{opacity:0,translate:'0 30px'},{opacity:1,translate:'0 0'}],{duration:550,delay,easing:E,fill:'backwards'})}),{rootMargin:'0px 0px -3% 0px'});
 el.forEach(x=>{x.classList.add('rv');io.observe(x)})}
// moving between pages: the picture you click grows into the next page's top image
document.querySelectorAll('.grid li a,.next').forEach(a=>a.addEventListener('click',()=>{const h=document.querySelector('.ph');if(h)h.style.viewTransitionName='none';(a.querySelector('.pic')||a).style.viewTransitionName='shot'}));
addEventListener('pageshow',e=>{if(e.persisted)document.querySelectorAll('.ph,.pic,.next').forEach(x=>x.style.viewTransitionName='')});
// drag slider
document.querySelectorAll('.cmpb').forEach(c=>{const n=c.querySelector('input'),set=()=>c.style.setProperty('--x',n.value+'%');n.addEventListener('input',set);set()});
const watch=document.getElementById('watch');if(watch)watch.addEventListener('click',()=>{const a=document.querySelector('.film>a');if(a&&location.protocol.startsWith('http'))a.click()});
// films: load YouTube only after a click
document.querySelectorAll('.film>a').forEach(a=>a.addEventListener('click',e=>{if(!location.protocol.startsWith('http')||e.ctrlKey||e.metaKey)return;e.preventDefault();const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.v+'?autoplay=1&rel=0';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title=a.getAttribute('aria-label');a.replaceWith(f);f.focus({preventScroll:true})}));
// enlarge drawings: click to open, click again to zoom, drag to move
const lb=document.getElementById('lb');
if(lb){const z=[...document.querySelectorAll('.zoom')],pan=lb.querySelector('.pan'),im=pan.firstChild,cap=lb.querySelector('p');let n=0,drag=null,moved=false;
 const show=i=>{n=(i+z.length)%z.length;pan.classList.remove('in');im.src=z[n].dataset.full;im.alt=cap.textContent=z[n].parentNode.querySelector('figcaption').textContent};
 z.forEach((b,i)=>b.onclick=()=>{show(i);lb.showModal()});lb.querySelector('.x').onclick=()=>lb.close();lb.querySelector('.nx').onclick=()=>show(n+1);lb.querySelector('.pv').onclick=()=>show(n-1);
 lb.addEventListener('keydown',e=>{if(e.key=='ArrowRight')show(n+1);if(e.key=='ArrowLeft')show(n-1)});lb.addEventListener('close',()=>z[n].focus());
 im.draggable=false;let sx=null;pan.addEventListener('touchstart',e=>{sx=e.touches.length==1&&!pan.classList.contains('in')?e.touches[0].clientX:null},{passive:true});pan.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>60)show(n+(d<0?1:-1))});
 im.onclick=e=>{if(moved){moved=false;return}const r=im.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;if(pan.classList.toggle('in')){pan.style.setProperty('--z',Math.max(im.naturalWidth,r.width*2.2)+'px');pan.scrollLeft=u*im.offsetWidth-pan.clientWidth/2;pan.scrollTop=v*im.offsetHeight-pan.clientHeight/2}};
 pan.onpointerdown=e=>{moved=false;if(e.pointerType=='mouse'&&pan.classList.contains('in'))drag=[e.clientX,e.clientY,pan.scrollLeft,pan.scrollTop]};
 addEventListener('pointermove',e=>{if(!drag)return;const x=e.clientX-drag[0],y=e.clientY-drag[1];if(Math.abs(x)+Math.abs(y)>5)moved=true;pan.scrollLeft=drag[2]-x;pan.scrollTop=drag[3]-y});addEventListener('pointerup',()=>drag=null)}
