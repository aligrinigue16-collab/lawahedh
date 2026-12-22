import {enter} from './motion.js';
import {ribbons,sizes,singles,validBox,products,productName} from './catalog.js';
const $ = id => document.getElementById(id);
export function setupBuilder(art, save) {
  let size, pieces, editing, ribbon;
  const swatches = ribbons.map(name=>{
    const b = document.createElement('button');
    b.textContent = name;
    b.dataset.ribbon = name;
    b.onclick = () => {
      ribbon = ribbon===name ? undefined : name;
      showWrap();
    };
    $('ribbonOptions').append(b);
    return b;
  });
  function showWrap(){
    $('gift').dataset.ribbon=ribbon || '';
    swatches.forEach(b=>b.setAttribute('aria-pressed',b.dataset.ribbon===ribbon));
  }
  const sizeButtons = sizes.map(n => {
    const b = document.createElement('button');
    b.textContent = n+' pièces';
    b.onclick = () => {size=n;render()};
    $('sizes').append(b);
    return b;
  });
  const options = singles.map(i => {
    const b = document.createElement('button');
    b.innerHTML = art(i) + '<span>'+productName(products[i])+'</span>';
    b.onclick = () => {if (pieces.length<size) {pieces.push(i);render(pieces.length-1)}};
    $('palette').append(b);
    return b;
  });
  function render(firstNew = size) {
    const left = size-pieces.length;
    sizeButtons.forEach((b,i)=>{
      b.setAttribute('aria-pressed',size===sizes[i]);
      b.disabled=sizes[i]<pieces.length;
    });
    document.querySelector('.meter div').style.transform='scaleX('+(pieces.length/size)+')';
    $('tray').dataset.size=size;
    $('tray').replaceChildren();
    for(let slot=0;slot<size;slot++){
      const i=pieces[slot];
      const tile=document.createElement(i===undefined?'span':'button');
      if(i!==undefined){
        tile.innerHTML=art(i);
        tile.setAttribute('aria-label','Retirer '+productName(products[i])+' en position '+(slot+1));
        tile.onclick=()=>{pieces.splice(slot,1);render()};
      }
      $('tray').append(tile);
      if(slot>=firstNew) enter(tile,-22,(slot-firstNew)*35);
    }
    $('filled').textContent=pieces.length+' / '+size+' pièces';
    $('restart').disabled=$('undo').disabled=!pieces.length;
    $('mix').disabled=!left;
    options.forEach(b=>b.disabled=!left);
    $('saveBox').disabled=!!left;
    $('saveBox').textContent=editing?'Mettre à jour le coffret':'Ajouter le coffret au panier';
  }
  $('mix').onclick=()=>{
    const firstNew=pieces.length;
    let start=0;
    while(pieces.length<size) pieces.push(singles[start++%singles.length]);
    render(firstNew);
  };
  $('undo').onclick=()=>{pieces.pop();render()};
  $('restart').onclick=()=>{pieces=[];render()};
  $('saveBox').onclick=()=>{
    const box={size,pieces:[...pieces],ribbon};
    if(validBox(box)) save(box);
  };
  return box=>{
    editing=!!box;
    ribbon=box?.ribbon;
    showWrap();
    size=box?.size??sizes[0];
    pieces=box?[...box.pieces]:[];
    render();
  };
}
