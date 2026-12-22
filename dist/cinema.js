const reduced=matchMedia('(prefers-reduced-motion: reduce)');
export function intro(){
  const store=document.querySelector('.store'), stage=document.querySelector('.stage');
  const petals=document.querySelector('.airborne');
  const skip=document.getElementById('skip');
  const logo=document.querySelector('.signature');
  let played=false;
  try{played=sessionStorage.getItem('hlou.intro6');sessionStorage.setItem('hlou.intro6','1')}catch{}
  if(!played&&!reduced.matches&&scrollY<10&&!location.hash){
    const rect=logo.getBoundingClientRect();
    logo.style.setProperty('--x',innerWidth/2-rect.left-rect.width/2+'px');
    logo.style.setProperty('--y',innerHeight*.44-rect.top-rect.height/2+'px');
    store.classList.add('opening');
    skip.hidden=false;
    const end=()=>{
      store.classList.remove('opening');
      skip.hidden=true;
      document.removeEventListener('keydown',end);
      store.removeEventListener('pointerdown',end);
    };
    skip.onclick=end;
    document.addEventListener('keydown',end);
    store.addEventListener('pointerdown',end);
    setTimeout(end,2050);
  }
  [[15,26,23,-38],[88,62,13,55],[78,18,11,-12],[25,76,10,52],[10,52,8,0],[92,32,14,62]].forEach(([x,y,size,r],i)=>{
    const item=document.createElement('i');
    item.style.cssText='left:'+x+'%;top:'+y+'%;width:'+size+'px;--spin:'+r+'deg;animation-delay:'+i*85+'ms';
    petals.append(item);
  });
  stage.onpointermove=e=>{
    if(reduced.matches||e.pointerType==='touch')return;
    const r=stage.getBoundingClientRect();
    petals.style.translate=((e.clientX-r.left)/r.width-.5)*36+'px '+((e.clientY-r.top)/r.height-.5)*26+'px';
  };
  stage.onpointerleave=()=>petals.style.translate='0 0';
  const story=document.querySelector('.story');
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)){
        story.classList.add('visible');
        observer.disconnect();
      }
    },{threshold:.22});
    observer.observe(story);
  }
}
export function fly(art,target){
  if(reduced.matches)return;
  const start=art.getBoundingClientRect();
  const end=target.getBoundingClientRect();
  const x=start.left+start.width*.5,y=start.top+start.height*.5;
  const clone=art.cloneNode();
  clone.classList.add('flying');
  clone.style.left=(x-32)+'px';clone.style.top=(y-32)+'px';
  document.body.append(clone);
  const dx=end.bottom<0?innerWidth-x-36:end.left-x;
  const dy=Math.max(6,end.top)-y;
  clone.animate([{transform:'scale(.8)'},{transform:'translate('+dx*.45+'px,'+(dy*.5-50)+'px) scale(1.1)',opacity:1},
    {transform:'translate('+dx+'px,'+dy+'px) scale(.16)',opacity:0}],{duration:590,easing:'ease-in-out'}).onfinish=()=>clone.remove();
  target.animate([{scale:1},{scale:1.6},{scale:1}],{duration:260,delay:460});
}
