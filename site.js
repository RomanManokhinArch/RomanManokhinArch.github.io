// home: on a narrow screen frame the building, and draw the structural grid behind the project list
const hero=document.getElementById('hero');
if(hero){const m=matchMedia('(max-width:700px)'),f=()=>hero.setAttribute('viewBox',m.matches?'640 60 1000 1020':'0 0 1920 1080');m.onchange=f;f()}
const grid=document.querySelector('.grid');
if(grid){const lay=()=>{grid.querySelectorAll('.gl').forEach(x=>x.remove());if(innerWidth<=1100)return;const li=[...grid.querySelectorAll('li')],G=grid.getBoundingClientRect(),w=G.width/3,add=(c,k,v,t)=>{const d=document.createElement('div');d.className='gl '+c;d.setAttribute('aria-hidden','true');d.style[k]=v+'px';d.innerHTML='<i>'+t+'</i>';grid.append(d)};
 for(let i=0;i<4;i++)add('v','left',i*w,i+1);const y=[0,li[1].getBoundingClientRect().top-G.top,li[4].getBoundingClientRect().top-G.top,G.height];y.forEach((v,i)=>add('h','top',v,'ABCD'[i]))};
 new ResizeObserver(lay).observe(grid);document.fonts&&document.fonts.ready.then(lay)}
// films: load YouTube only after a click
document.querySelectorAll('.film>a').forEach(a=>a.addEventListener('click',e=>{if(!location.protocol.startsWith('http')||e.ctrlKey||e.metaKey)return;e.preventDefault();const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.v+'?autoplay=1&rel=0';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title=a.getAttribute('aria-label');a.replaceWith(f);f.focus()}));
// enlarge drawings: click to open, click again to zoom, drag to move
const lb=document.getElementById('lb');
if(lb){const z=[...document.querySelectorAll('.zoom')],pan=lb.querySelector('.pan'),im=pan.firstChild,cap=lb.querySelector('p');let n=0,drag=null,moved=false;
 const show=i=>{n=(i+z.length)%z.length;pan.classList.remove('in');im.src=z[n].dataset.full;im.alt=cap.textContent=z[n].parentNode.querySelector('figcaption').textContent};
 z.forEach((b,i)=>b.onclick=()=>{show(i);lb.showModal()});lb.querySelector('.x').onclick=()=>lb.close();lb.querySelector('.nx').onclick=()=>show(n+1);lb.querySelector('.pv').onclick=()=>show(n-1);
 lb.addEventListener('keydown',e=>{if(e.key=='ArrowRight')show(n+1);if(e.key=='ArrowLeft')show(n-1)});lb.addEventListener('close',()=>z[n].focus());
 im.draggable=false;
 im.onclick=e=>{if(moved){moved=false;return}const r=im.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;if(pan.classList.toggle('in')){pan.style.setProperty('--z',Math.max(im.naturalWidth,r.width*2.2)+'px');pan.scrollLeft=u*im.offsetWidth-pan.clientWidth/2;pan.scrollTop=v*im.offsetHeight-pan.clientHeight/2}};
 pan.onpointerdown=e=>{moved=false;if(e.pointerType=='mouse'&&pan.classList.contains('in'))drag=[e.clientX,e.clientY,pan.scrollLeft,pan.scrollTop]};
 addEventListener('pointermove',e=>{if(!drag)return;const x=e.clientX-drag[0],y=e.clientY-drag[1];if(Math.abs(x)+Math.abs(y)>5)moved=true;pan.scrollLeft=drag[2]-x;pan.scrollTop=drag[3]-y});addEventListener('pointerup',()=>drag=null)}
