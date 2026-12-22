import {tr,arabic} from './language.js';
import {ribbons,sizes,singles,validBox,products,productName} from './catalog.js';
const $ = id => document.getElementById(id);
const candy = id => '<span class="candy" data-c="'+singles.indexOf(id)+'"></span>';
export function setupBuilder(save) {
  let size, slots, editing, ribbon, wrapping, history, drag;
  const gift=$('gift'), tray=$('tray'), card=$('cardText');
  const swatches = ribbons.map(name=>{
    const b = document.createElement('button');
    b.textContent=tr(name);
    b.dataset.ribbon=name;
    b.onclick=()=>{ribbon=ribbon===name?undefined:name;showWrap()};
    $('ribbonOptions').append(b);
    return b;
  });
  function showWrap(){
    gift.dataset.ribbon=ribbon||'';
    swatches.forEach(b=>b.setAttribute('aria-pressed',b.dataset.ribbon===ribbon));
  }
  const sizeButtons=sizes.map(n=>{
    const b=document.createElement('button');
    b.textContent=n+' '+tr('pièces');
    b.onclick=()=>{
      if(size===n)return;
      const pieces=slots.filter(Number.isInteger);
      size=n;
      slots=Array.from({length:n},(_,i)=>pieces[i]??null);
      history=pieces.map((_,i)=>i);
      render();
    };
    $('sizes').append(b);
    return b;
  });
  function add(id,index=slots.indexOf(null)){
    if(slots[index]!==null)return;
    slots[index]=id;history.push(index);render([index]);
  }
  function remove(index){
    slots[index]=null;
    history=history.filter(i=>i!==index);render();
  }
  function stopDrag(){
    if(!drag)return;
    drag.ghost?.remove();drag.target?.classList.remove('target');
    drag=null;
  }
  const options=singles.map(id=>{
    const b=document.createElement('button');
    b.innerHTML=candy(id)+'<span>'+productName(products[id])+'</span>';
    let ignore=false;
    b.onclick=e=>{if(!ignore||!e.detail)add(id);ignore=false};
    b.onpointerdown=e=>{
      if(e.button||!e.isPrimary)return;
      ignore=false;
      b.setPointerCapture(e.pointerId);
      drag={x:e.clientX,y:e.clientY};
    };
    b.onpointermove=e=>{
      if(!drag||!b.hasPointerCapture(e.pointerId))return;
      if(!drag.ghost){
        if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;
        ignore=true;
        drag.ghost=b.firstElementChild.cloneNode();
        drag.ghost.classList.add('ghost');
        $('panel').append(drag.ghost);
      }
      const r=$('panel').getBoundingClientRect();
      drag.ghost.style.left=e.clientX-r.left+'px';
      drag.ghost.style.top=e.clientY-r.top+$('panel').scrollTop+'px';
      drag.target?.classList.remove('target');
      drag.target=document.elementFromPoint(e.clientX,e.clientY)?.closest('#tray > span');
      drag.target?.classList.add('target');
    };
    b.onpointerup=()=>{
      const index=drag?.target?.dataset.index;
      stopDrag();
      if(index!==undefined)add(id,Number(index));
    };
    b.onlostpointercapture=stopDrag;
    $('palette').append(b);
    return b;
  });
  function render(added=[]){
    const count=history.length;
    sizeButtons.forEach((b,i)=>{
      b.setAttribute('aria-pressed',size===sizes[i]);
      b.disabled=sizes[i]<count;
    });
    document.querySelector('.meter div').style.transform='scaleX('+count/size+')';
    tray.dataset.size=size;
    tray.replaceChildren();
    slots.forEach((id,index)=>{
      const tile=document.createElement(id===null?'span':'button');
      tile.dataset.index=index;
      if(id!==null){
        tile.innerHTML=candy(id);
        tile.setAttribute('aria-label',(arabic?'احذف ':'Retirer ')+productName(products[id])+(arabic?' من الخانة ':' en position ')+(index+1));
        tile.onclick=()=>remove(index);
        if(added.includes(index)){
          tile.className='land';
          tile.style.animationDelay=added.indexOf(index)*34+'ms';
        }
      }
      tray.append(tile);
    });
    $('filled').textContent=count+' / '+size+' '+tr('pièces');
    $('restart').disabled=$('undo').disabled=!count;
    $('mix').disabled=count===size;
    options.forEach(b=>b.disabled=count===size);
    $('saveBox').disabled=count!==size;
    $('saveBox').textContent=tr(wrapping?(editing?'Mettre à jour le coffret':'Ajouter le coffret au panier'):'Emballer mon coffret');
  }
  function setWrapping(on){
    wrapping=on;tray.inert=on;
    gift.classList.toggle('wrapped',on);
    $('boxTools').hidden=$('sizes').hidden=on;
    $('wrapTools').hidden=!on;
    $('guidance').textContent=tr(on?'Choisissez un ruban et ajoutez un mot. La maison confirmera vos souhaits.':'Touchez une douceur ou glissez-la dans votre coffret.');
    $('panel').scrollTop=0;
    render();
  }
  $('unpack').onclick=()=>setWrapping(false);
  $('mix').onclick=()=>{
    const filled=[];
    slots.forEach((id,i)=>{
      if(id===null){
        slots[i]=singles[filled.length%singles.length];
        filled.push(i);history.push(i);
      }
    });
    render(filled);
  };
  $('undo').onclick=()=>remove(history.at(-1));
  $('restart').onclick=()=>{slots.fill(null);history=[];render()};
  $('saveBox').onclick=()=>{
    if(!wrapping)return setWrapping(true);
    const box={size,pieces:[...slots],ribbon,card:card.value.trim()};
    if(validBox(box))save(box);
  };
  return box=>{
    stopDrag();
    editing=!!box;
    ribbon=box?.ribbon;
    card.value=box?.card||'';
    showWrap();
    size=box?.size??sizes[0];
    slots=box?[...box.pieces]:Array(size).fill(null);
    history=box?slots.map((_,i)=>i):[];
    setWrapping(false);
  };
}
