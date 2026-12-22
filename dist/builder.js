import {sizes,singles,validBox,products,productName} from './catalog.js';
const $ = id => document.getElementById(id);
export function setupBuilder(art, save) {
  let size, pieces, editing;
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
    b.onclick = () => {if (pieces.length<size) pieces.push(i);render()};
    $('palette').append(b);
    return b;
  });
  function render() {
    const left = size-pieces.length;
    sizeButtons.forEach((b,i)=>{
      b.setAttribute('aria-pressed',size===sizes[i]);
      b.disabled=sizes[i]<pieces.length;
    });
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
    }
    $('filled').textContent=pieces.length+' / '+size+' pièces';
    $('restart').disabled=$('undo').disabled=!pieces.length;
    $('mix').disabled=!left;
    options.forEach(b=>b.disabled=!left);
    $('saveBox').disabled=!!left;
    $('saveBox').textContent=editing?'Mettre à jour le coffret':'Ajouter le coffret au panier';
  }
  $('mix').onclick=()=>{
    let start=0;
    while(pieces.length<size) pieces.push(singles[start++%singles.length]);
    render();
  };
  $('undo').onclick=()=>{pieces.pop();render()};
  $('restart').onclick=()=>{pieces=[];render()};
  $('saveBox').onclick=()=>{
    const box={size,pieces:[...pieces]};
    if(validBox(box)) save(box);
  };
  return box=>{
    editing=!!box;
    size=box?.size??sizes[0];
    pieces=box?[...box.pieces]:[];
    render();
  };
}
