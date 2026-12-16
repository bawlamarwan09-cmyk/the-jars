export default function setup(T,g){
 const $=q=>document.querySelector(q), hero=$('#top'),jar=$('#jar'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Prices in AED from The Jars Menu Final, pages 1 and 2.
 const products=[
 ['salads','Caesar Salad','chicken',45,39],
 ['salads','Garden Salad','salad',38,33],
 ['salads','Root Salad','root-salad',40,35],
 ['cakes','Carrot Cake (200)','carrot-cake',29.50,24.50],
 ['cakes','Chocolate Fudge Cake','chocolate',35,30],
 ['cheesecakes','Passion Fruit Cheesecake','passion',36,31],
 ['cheesecakes','Strawberry Cheesecake','cheese',35,30],
 ['cookies','Double Chocolate Cookies','dark',35,30],
 ['cookies','Oreo Chocolate Cookies','cookies',30,25],
 ['acai','Açaí Bowl (250 ml)','bowl',38,32],
 ['acai','Açaí Bowl (350 ml)','bowl',48,40],
 ['chia','Chia Pudding','berry',33,27],
 ['chia','Signature Chia','chia',40,33],
 ['brownies','Brownies','brownies',29.50,24.50],
 ['tiramisu','Tiramisu','tiramisu-menu',35,29]
 ];
 const categories=[['All','All'],['salads','Salads'],['cakes','Cakes'],['cheesecakes','Cheesecakes'],['cookies','Cookies'],['acai','Açaí'],['chia','Chia'],['brownies','Brownies'],['tiramisu','Tiramisu']];
 const money=n=>'AED '+n.toFixed(2);
 let discounted=false;
 const categoryName=id=>categories.find(c=>c[0]===id)?.[1]||id;
 const price=p=>discounted?p[4]:p[3];
 function button(parent,text,click){
 const b=document.createElement('button'); b.textContent=text;b.onclick=click;$(parent).append(b);return b
 }
 const modal=$('dialog');
 $('#close').onclick=$('dialog a').onclick=()=>modal.close();
 modal.onclick=e=>{if(e.target===modal)modal.close()};
 let current='All',expanded=false;
 function menu(filter='All',all=false){
 current=filter;expanded=all;
 for(const b of $('#tabs').children)b.setAttribute('aria-pressed',b.dataset.category===filter);
 $('#grid').replaceChildren();
 const items=products.filter(p=>filter==='All'||p[0]===filter);
 for(const p of items.slice(0,all?undefined:6)){
 const [category,name,id]=p;
 const b=button('#grid','',()=>{
   const photo=$('dialog img');photo.hidden=false;photo.alt=name;photo.src=id+'.webp';
   $('h3').textContent=name;$('#detail-price').textContent=money(price(p));
   $('#detail-category').textContent=categoryName(category);modal.showModal()
 });
 const visual=document.createElement('div');visual.className='product-visual';
 const img=new Image();img.loading='lazy';img.decoding='async';img.alt='';img.src=id+'.webp';visual.append(img)
 b.append(visual);
 const label=document.createElement('span');label.textContent=name;b.append(label);
 const cost=document.createElement('small');cost.className='price';cost.textContent=money(price(p));b.append(cost)
 }
 $('#more').hidden=items.length<=6;
 $('#more').textContent=all?'Show less ↑':'See all jars ↓';
 $('#more').onclick=()=>{menu(filter,!all);if(all)$('#menu').scrollIntoView()};
 if(!reduced)g.from('#grid button',{y:16,duration:.4,stagger:.03})
 }
 for(const [id,label] of categories){const b=button('#tabs',label,()=>menu(id));b.dataset.category=id}
 for(const [id,label] of [['regular','Regular prices'],['discount','After discount']]){
 const b=button('#pricing',label,()=>{discounted=id==='discount';for(const el of $('#pricing').children)el.setAttribute('aria-pressed',el===b);menu(current,expanded)});
 b.setAttribute('aria-pressed',id==='regular')
 }
 menu();
 let index=0,start,swiped=false;
 const slides=[
 ['Strawberry','Strawberry Cheesecake','cheese','#ffd2d1'],
 ['Brownies','Brownies','brownies','#e6b48d'],
 ['Chia','Signature Chia','chia','#d2dfff'],
 ['Tiramisu','Tiramisu','tiramisu','#efcdad'],
 ['Passion','Passion Fruit Cheesecake','passion','#ffe293'],
 ['Chocolate','Chocolate Fudge Cake','chocolate','#e4b29f'],
 ];
 const total=slides.length;
 let timer,paused=reduced,visible=true;
 function schedule(){
   clearTimeout(timer);
   if(!paused&&visible&&!document.hidden&&!modal.open)
     timer=setTimeout(()=>slide(index+1),4000);
 }
 const pause=$('#pause');
 function playback(){
   pause.textContent=paused?'▶':'Ⅱ';
   pause.setAttribute('aria-label',paused?'Play carousel':'Pause carousel');
   schedule();
 }
 pause.onclick=()=>{paused=!paused;playback()};
 document.addEventListener('visibilitychange',schedule);
 modal.addEventListener('close',schedule);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.35}).observe(hero);
 const cards=slides.map(([title,name,file],i)=>{
   button('#dots','',()=>slide(i)).setAttribute('aria-label',title);
   const card=button('#rail','',()=>slide(i));
   const img=new Image();img.alt=name;img.className=file;
   if(i===0)img.fetchPriority='high';
   img.src=file+'.webp';card.append(img);return card;
 });
 function slide(n){
   index=(n+total)%total;
   const [title,name,file,tint]=slides[index];
   $('h1').textContent=title;
   $('strong').textContent=name;$('#count').textContent='0'+(index+1)+' — 0'+total;
   hero.style.setProperty('--tint',tint);
   cards.forEach((card,i)=>{
     const d=(i-index+total)%total;
     card.className=d===0?'front':d===1?'right':d===total-1?'left':d===2?'offRight':'offLeft';
     card.disabled=d!==1&&d!==total-1;
     card.setAttribute('aria-hidden',String(card.disabled));
   });
   document.querySelectorAll('.orbit img:nth-child(odd)').forEach(img=>{img.src=index===0||index===2?'straw.webp':'crumb.webp';});
   Array.from($('#dots').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
   schedule();
 }
 playback();
 slide(0);
 $('#prev').onclick=()=>slide(index-1);$('#next').onclick=()=>slide(index+1);
 hero.onpointerdown=e=>{clearTimeout(timer);start=e.clientX;swiped=false};
 hero.onpointercancel=()=>{start=null;schedule()};
 hero.addEventListener?.('click',e=>{if(swiped){e.preventDefault();e.stopPropagation();swiped=false}},true);
 hero.onpointerup=e=>{if(start!=null&&Math.abs(e.clientX-start)>45){swiped=true;slide(index+(e.clientX<start?1:-1))}start=null;schedule()};
 document.addEventListener('keydown',e=>{if(modal.open||scrollY>hero.offsetHeight)return;if(e.key==='ArrowRight')slide(index+1);if(e.key==='ArrowLeft')slide(index-1)});
 if(reduced){$('.hint').textContent='Next flavour';jar.onclick=()=>slide(index+1);return}
 for(const el of [jar,$('h1')]){el.style.translate='none';g.set(el,{xPercent:-50,yPercent:-50,x:0,y:0})}
 g.to("#rail img",{y:'2%',duration:2,yoyo:true,repeat:-1,ease:'sine.inOut'});
 g.to('.orbit img',{y:18,rotation:10,duration:2.6,stagger:.24,repeat:-1,yoyo:true,ease:'sine.inOut'});
 hero.onpointermove=e=>{if(e.pointerType==="touch")return;const x=e.clientX/innerWidth-.5,y=e.clientY/hero.offsetHeight-.5;
 g.to("#rail",{rotationY:x*38,rotationX:-y*22,x:x*28,overwrite:'auto'});
 g.to('.orbit img',{x:-x*50,overwrite:'auto'})};
 hero.onpointerleave=()=>g.to("#rail",{rotationX:0,rotationY:0,x:0});
 addEventListener('scroll',()=>{if(scrollY<hero.offsetHeight){g.set("#rail",{y:scrollY*.17,rotation:scrollY*.023});g.set('h1',{y:scrollY*.32})}},{passive:true});
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){g.from(e.target,{y:38,duration:.82,ease:'power3.out'});observer.unobserve(e.target)}}));
 document.querySelectorAll('h2,#story img,#events img').forEach(el=>observer.observe(el));
 jar.onclick=()=>{for(let i=0;i<32;i++){
 const p=document.createElement('span');p.style='position:absolute;left:50%;top:48%;width:10px;height:8px;background:#ca7929;border-radius:36%;pointer-events:none;z-index:3';hero.append(p);
 g.to(p,{x:(Math.random()-.5)*innerWidth,y:(Math.random()-.55)*innerHeight,rotation:500,opacity:0,duration:1,onComplete:()=>p.remove()})}};
 const fallback=jar.onclick;
 jar.onclick=()=>{
 jar.onclick=fallback;
 const canvas=$('canvas'),ctx=canvas.getContext('webgl2',{alpha:true,antialias:true});if(!ctx)return fallback();
 const renderer=new T.WebGLRenderer({canvas,context:ctx,alpha:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(45,1,.1,3000);
 scene.add(new T.HemisphereLight(0xfff4db,0xb85312,1.8));const sun=new T.DirectionalLight(0xffebc7,3);sun.position.set(-1,2,1);scene.add(sun);
 function resize(){let w=hero.clientWidth,h=hero.clientHeight;renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setSize(w,h);camera.aspect=w/h;camera.position.z=h/2/Math.tan(Math.PI/8);camera.updateProjectionMatrix()}
 resize();addEventListener('resize',resize);
 const geo=new T.DodecahedronGeometry(1),mat=new T.MeshStandardMaterial({color:0xdf923a,flatShading:true}),bits=Array.from({length:85},()=>{const mesh=new T.Mesh(geo,mat);scene.add(mesh);return mesh});
 let frame;
 jar.onclick=()=>{
 cancelAnimationFrame(frame);const now=performance.now();
 for(const b of bits){const a=Math.random()*Math.PI*2,v=innerWidth*(.18+Math.random()*.4);b.position.set(0,0,0);b.velocity=new T.Vector3(Math.cos(a)*v,Math.sin(a)*380+300,Math.random()*210);b.size=2+Math.random()*7}
 function draw(time){let t=(time-now)/1000;
 for(const b of bits){b.position.copy(b.velocity).multiplyScalar(t);b.position.y-=660*t*t;b.rotation.set(t*6,t*9,b.size);b.scale.setScalar(b.size*Math.max(0,1-t*.6))}
 renderer.render(scene,camera);if(t<1.7)frame=requestAnimationFrame(draw)}
 frame=requestAnimationFrame(draw)}
 jar.onclick();
 }
}
