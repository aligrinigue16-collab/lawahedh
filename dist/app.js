import {tr,arabic,localize} from './language.js';
import {setupModel} from './model.js';
import {intro,fly} from './cinema.js';
import {showcase,setupGallery,setZoom,enter} from './motion.js';
import {matches,validBox,boxLines} from './catalog.js';
import {setupBuilder} from './builder.js';
import {products, events, productName, safeCart, emptyCart, draft, whatsapp, tunisToday} from './order.js';
const $ = id => document.getElementById(id);
localize();
const film = $('film');
const player = film.querySelector('iframe');
$('interview').addEventListener('click', e => {
  if (!film.showModal || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  film.showModal();
  film.scrollTop = 0;
  player.src = player.dataset.src;
});
film.querySelector('button').onclick = () => film.close();
film.addEventListener('click', e => {
  if (e.target === film) film.close();
});
film.addEventListener('close', () => {
  if (!film.open) player.removeAttribute('src');
});
const panel = $('panel');
const form = $('details');
const storageKey = 'hlou.cart.v1';
let box = null;
const boxKey = 'hlou.box.v1';
try {
  const stored = JSON.parse(localStorage.getItem(boxKey));
  if (validBox(stored)) box = stored;
} catch {}
let selected = 0, cart = emptyCart(), eventMode = false, startX, swiped = false;
try { cart = safeCart(JSON.parse(localStorage.getItem(storageKey))); } catch {}
const art = i => '<span class="art" data-p="'+i+'"></span>';
const thumbs = products.slice(0,4).map((p,i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', productName(p));
  b.innerHTML = art(i);
  b.onclick = () => i === selected ? openPanel('detail') : select(i);
  $('thumbs').append(b);
  return b;
});
for (const i of [2,3]) {
  const card = document.createElement('button');
  card.innerHTML = art(i) + productName(products[i]);
  card.onclick = () => {select(i);openPanel('detail')};
  $('giftCards').append(card);
}
events.forEach(e => form.elements.occasion.add(new Option(tr(e),e)));
function select(index) {
  const direction = index < selected ? -1 : 1;
  selected = (index + thumbs.length) % thumbs.length;
  const p = products[selected];
  document.querySelector('.controls .experience').hidden=selected!==0;
  $('name').textContent = p.title;
  $('accent').textContent = p.accent;
  $('desc').textContent = tr(p.text);
  $('photo').setAttribute('aria-label',arabic?'تفاصيل '+productName(p):'Voir '+productName(p)+' en détail');
  const frame = $('photo').firstElementChild;
  showcase(frame,selected,direction);
  thumbs.forEach((b,i) => b.setAttribute('aria-pressed', i === selected));
}
$('prev').onclick = () => select(selected-1);
$('next').onclick = () => select(selected+1);
window.addEventListener('keydown', e => {
  if (e.defaultPrevented || film.open || panel.open || e.target.matches("input,textarea,select") || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') select(selected + (e.key === 'ArrowLeft'?-1:1));
});
$('photo').onpointerdown = e => {startX = e.clientX; swiped = false};
$('photo').onpointerup = e => {
  const delta = e.clientX-startX;
  if (Math.abs(delta)>48) {swiped = true;select(selected+(delta>0?-1:1))}
  startX = undefined;
};
$('photo').onpointercancel = () => {startX=undefined};
const rows = products.map((p,i) => {
  const row = document.createElement('div');
  row.className = 'row';
  row.innerHTML = art(i)+'<span>'+productName(p)+'<small>'+tr('Par '+p.unit)+'</small></span><div class="adjust"><button aria-label="'+(arabic?'احذف ':'Retirer ')+productName(p)+'">−</button><output>0</output><button aria-label="'+(arabic?'أضف ':'Ajouter ')+productName(p)+'">+</button></div>';
  const [minus,plus] = row.querySelectorAll('button');
  minus.onclick = () => {cart[i]--;persist()};
  plus.onclick = () => {cart[i]++;persist()};
  $('items').append(row);
  return {row,minus,plus,qty:row.querySelector('output')};
});
function persist() {
  try {
    localStorage.setItem(storageKey,JSON.stringify(cart));
    if(box) localStorage.setItem(boxKey,JSON.stringify(box));
    else localStorage.removeItem(boxKey);
  } catch {}
  $('customBox').hidden=!box;
  if(box) {
    $('boxTitle').textContent=tr('Coffret personnalisé')+' · '+box.size+' '+tr('pièces');
    $('wrap').textContent=box.ribbon?tr('Ruban souhaité')+' · '+tr(box.ribbon):'';
    $('cardPreview').hidden=!box.card;
    $('cardPreview').textContent=box.card||'';
    $('breakdown').textContent=boxLines(box).join(' · ');
  }
  let total = box?1:0;
  rows.forEach(({row,minus,plus,qty},i) => {
    row.hidden = !cart[i];
    total += cart[i];
    qty.value=cart[i];
    minus.disabled = !cart[i];
    plus.disabled = cart[i] >= 999;
  });
  $('emptyBasket').hidden = total!==0;
  $('clear').hidden=$('continue').hidden=document.querySelector('.again').hidden=!total;
  $('qty').textContent=total;
  $('count').textContent = total;
  $('count').hidden = total === 0;
  $('total').textContent = arabic?'عدد المنتجات '+total:total+' article'+(total>1?'s':'');
  $('continue').disabled = $('clear').disabled = total === 0;
  document.querySelector('.cart').setAttribute('aria-label',tr('Mon panier')+', '+$('total').textContent);
}
$('clear').onclick = () => {cart=emptyCart();box=null;persist()};
$('add').onclick = () => {
  if (cart[detailId] < 999) cart[detailId]++;
  persist();
  openPanel('basket');
};
let detailId=0;
const showModel=setupModel();
$('addModel').onclick=()=>{detailId=0;$('add').click()};
const buildBox=setupBuilder(value=>{box=value;persist();openPanel('basket')});
$('deleteBox').onclick=()=>{box=null;persist()};
const titles = {explore:'Baklawa Bourgeois',basket:'Mon panier', builder:'Mon coffret', boxes:'Les coffrets', info:'La maison', order:'Ma commande', event:'Mon événement',review:'Ma demande'};
const drafts = {event:null,order:null};
function openPanel(view, productId=selected) {
  let section = view;
  $('notice').hidden=true;
  if (['home','shop','about'].includes(view)) {
    panel.close();
    if(view==='home') select(0);
    const target = view==='home'?document.querySelector('main'):$(view==='shop'?'boutique':'histoire');
    target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    if(view==='shop') $('shopTitle').focus({preventScroll:true});
    if(view==='about') target.focus({preventScroll:true});
    return;
  }
  if (view === 'builder') buildBox(box);
  if (view === 'detail') {
    setZoom(false);
    detailId=productId;
    document.querySelector('#detail .experience').hidden=detailId!==0;
    $('large').dataset.p = detailId;
    $('description').textContent = tr(products[detailId].text);
    $('add').textContent = tr(cart[detailId] >= 999 ? 'Voir ma sélection' : 'Ajouter à ma sélection');
  }
  if (view === 'event' || view === 'order') {
    section='formStep';
    eventMode = view === 'event';
    form.reset();
    for (const [key,value] of Object.entries(drafts[view] || {})) form.elements[key].value=value;
    $('occasionFields').hidden = $('occasionFields').disabled = !eventMode;
    $('editBasket').hidden = eventMode;
    $('summary').textContent = eventMode ? tr('Préparez votre demande de devis sur WhatsApp.') : products.map((p,i) => cart[i] ? cart[i]+' × '+productName(p) : '').filter(Boolean).join('\n');
    if(box && !eventMode) $('summary').textContent+='\n'+tr('Coffret de')+' '+box.size+' '+tr('pièces')+' · '+boxLines(box).join(', ');
    if(box?.ribbon && !eventMode) $('summary').textContent+='\n'+tr('Ruban souhaité')+' · '+tr(box.ribbon);
    if(box?.card && !eventMode) $('summary').textContent+='\n'+tr('Carte cadeau')+' · '+box.card;
    updateCity();
    form.elements.date.min = tunisToday();
    $('error').textContent='';
  }
  if (view === 'review') $('copy').textContent=tr('Copier le message');
  $('panelTitle').textContent = tr(titles[view]) || productName(products[detailId]);
  panel.querySelectorAll('.sheet > section').forEach(el => el.hidden = el.id !== section);
  if (!panel.open) panel.showModal();
  if(view==='explore')showModel();
  panel.scrollTop=0;
  panel.querySelector('[data-close]').focus({preventScroll:true});
}
document.querySelectorAll('[data-open]').forEach(b => b.onclick = e => {
  if (b === $('photo') && swiped && e.detail > 0) {swiped=false;return}
  openPanel(b.dataset.open);
});
panel.querySelector('[data-close]').onclick = () => panel.close();
panel.addEventListener('click',e => {if (e.target === panel) panel.close()});
form.oninput = () => {drafts[eventMode?'event':'order']=Object.fromEntries(new FormData(form))};
form.onsubmit = e => {
  e.preventDefault();
  try {
    const fields = Object.fromEntries(new FormData(form));
    drafts[eventMode?'event':'order']=fields;
    const message = draft(cart,fields,eventMode,tunisToday(),box);
    $('message').textContent=message;
    $('send').href=whatsapp(message);
    openPanel('review');
  } catch(err) { $('error').textContent=tr(err.message) }
};
$('edit').onclick = () => openPanel(eventMode?'event':'order');
$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('message').textContent);
    $('copy').textContent=tr('Message copié');
  } catch {
    const r=document.createRange();
    r.selectNodeContents($('message'));
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(r);
    $('copy').textContent=tr('Texte sélectionné');
  }
};

function updateCity() {
  const hidden=form.elements.fulfilment.value!=='livraison';
  $('cityLabel').hidden=form.elements.city.disabled=hidden;
}
form.elements.fulfilment.onchange=updateCity;
let tag='',noticeTimer;
let favorites=new Set();
try{
  const saved=JSON.parse(localStorage.getItem('hlou.favorites'));
  if(Array.isArray(saved))favorites=new Set(saved.filter(i=>Number.isInteger(i)&&products[i]));
}catch{}
const filters=['','Favoris','Pistache','Noisette','Pignons','Fruits','Assortiments'];
const tagButtons=filters.map(t=>{
  const b=document.createElement('button');
  b.textContent=tr(t||'Tout');
  b.onclick=()=>{tag=t;filterList()};
  $('tags').append(b);
  return b;
});
const cards=products.map((p,i)=>{
  const el=document.createElement('article');
  const detail=document.createElement('button');
  detail.className='cardFace';
  detail.innerHTML=art(i)+'<span class="product">'+productName(p)+'</span><small>'+tr('Par '+p.unit)+'</small>';
  detail.onclick=()=>openPanel('detail',i);
  const add=document.createElement('button');
  add.className='icon quick';
  add.setAttribute('aria-label',arabic?'أضف إلى السلة '+productName(p):'Ajouter '+productName(p)+' au panier');
  add.textContent='+';
  add.onclick=()=>{
    if(cart[i] >= 999) return openPanel('basket');
    fly(detail.firstElementChild,$('qty'));
    cart[i]++;
    persist();
    $('notice').querySelector('span').textContent=cart[i]+' × '+productName(p);
    $('notice').hidden=false;
    enter($('notice'),12);
    clearTimeout(noticeTimer);
    noticeTimer=setTimeout(()=>{$('notice').hidden=true},3500);
  };
  const like=document.createElement('button');
  like.className='icon love';
  like.innerHTML='<svg><use href="#heart"/></svg>';
  like.setAttribute('aria-label',(arabic?'المفضلة · ':'Favori · ')+productName(p));
  like.setAttribute('aria-pressed',favorites.has(i));
  like.onclick=()=>{
    if(favorites.has(i))favorites.delete(i);else favorites.add(i);
    like.setAttribute('aria-pressed',favorites.has(i));
    try{localStorage.setItem('hlou.favorites',JSON.stringify([...favorites]))}catch{}
    filterList();
  };
  el.append(detail,add,like);
  $('list').append(el);
  return el;
});
function filterList(){
  tagButtons.forEach((b,i)=>b.setAttribute('aria-pressed',tag===filters[i]));
  cards.forEach((el,i)=>{el.hidden=(tag==='Favoris'&&!favorites.has(i))||!matches(products[i],$('search').value,tag==='Favoris'?'':tag)});
  $('empty').querySelector('p').textContent=tr(tag==='Favoris'&&!favorites.size?'Touchez un cœur pour retrouver vos douceurs ici.':'Aucune création ne correspond à votre recherche.');
  $('empty').hidden=cards.some(el=>!el.hidden);
}
$('reset').onclick=()=>{tag='';$('search').value='';filterList()};
$('search').oninput=filterList;
intro();
setupGallery(cards);
filterList();
select(0);
persist();
