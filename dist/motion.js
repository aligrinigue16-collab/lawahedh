import {tr} from './language.js';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const $ = id => document.getElementById(id);
const ease = 'cubic-bezier(.18,.8,.22,1)';
export function enter(node, distance = 18, delay = 0) {
  if (!reduced.matches) node.animate([
    {opacity:0, translate:'0 '+distance+'px'},
    {opacity:1, translate:'0 0'}
  ], {duration:490, easing:ease, delay, fill:'backwards'});
}

export function showcase(frame, next, direction) {
  const photo = $('photo');
  const previous = frame.dataset.p;
  frame.dataset.p = next;
  photo.querySelector('.leaving')?.remove();
  if (reduced.matches) return;
  if (String(next) !== previous) {
    const old = frame.cloneNode();
    old.dataset.p = previous;
    old.classList.add('leaving');
    frame.after(old);
    old.animate([{opacity:1},{opacity:0,translate:(-13*direction)+'% 0'}],
      {duration:380,easing:ease}).onfinish = () => old.remove();
  }
  frame.getAnimations().forEach(a=>a.cancel());
  frame.animate([{opacity:0,translate:(direction*16)+'% 0'},{opacity:1,translate:'0 0'}],
    {duration:680,easing:ease});
  enter($('name'),10);
  enter($('accent'),16,55);
  enter($('desc'),10,100);
  photo.querySelectorAll('.comet, .trail, .dust i').forEach(el=>{
    el.getAnimations().forEach(a=>{a.currentTime=0;a.play()});
  });
}

export function setupGallery(cards) {
  // Motes are independent of the photographic layer and settle after each transition.
  const dust = document.querySelector('.dust');
  for(let i=0;i<22;i++) {
    const dot = document.createElement('i');
    const angle = Math.PI*2*i/22;
    dot.style.left = (50+Math.cos(angle)*(42+i%5))+'%';
    dot.style.top = (49+Math.sin(angle)*(28+i%7)-Math.cos(angle)*12)+'%';
    dot.style.animationDelay = (i%8)*95+'ms';
    dust.append(dot);
  }
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries=>{
      let delay=0;
      for(const e of entries) if(e.isIntersecting) {
        enter(e.target,e.target.matches('article')?0:26,delay);
        delay+=55;
        reveal.unobserve(e.target);
      }
    },{threshold:.08});
    [...cards,document.querySelector('.occasion')].forEach(el=>reveal.observe(el));
  }
  const loupe = $('loupe');
  const point = e => {
    const r = loupe.getBoundingClientRect();
    const pct = n => Math.min(100,Math.max(0,n*100))+'%';
    $('large').style.transformOrigin = e ?
      pct((e.clientX-r.left)/r.width)+' '+pct((e.clientY-r.top)/r.height) : 'center';
  };
  loupe.onclick = e => {
    const zoom = loupe.getAttribute('aria-pressed') !== 'true';
    if (zoom) point(e.detail?e:null);
    setZoom(zoom);
  };
  loupe.onpointermove = e => {
    if (loupe.getAttribute('aria-pressed')==='true') point(e);
  };
}
export function setZoom(on) {
  $('loupe').setAttribute('aria-pressed',String(on));
  $('loupe').setAttribute('aria-label',tr(on?'Réduire le produit':'Agrandir le produit'));
  $('loupe').querySelector('.zoomLabel span').textContent=tr(on?'Réduire':'Zoom ×2');
}
