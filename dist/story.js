import {arabic} from './language.js';

export function setupStory(){
  const story = document.querySelector('.story');
  const frames = story.querySelectorAll('figure');
  const chapters = story.querySelectorAll('article');
  const pages = story.querySelectorAll('.turnPages [aria-pressed]');
  const [previous, next] = story.querySelectorAll('.turnPages > button');
  let current = 0;
  function show(index){
    current = (index + pages.length) % pages.length;
    pages.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === current));
      frames[i].hidden = chapters[i].hidden = i !== current;
    });
  }
  pages.forEach((button, i) => button.onclick = () => show(i));
  previous.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  const direction = arabic ? -1 : 1;
  story.addEventListener('keydown', e => {
    if(e.altKey || e.ctrlKey || e.metaKey || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    show(current + (e.key === 'ArrowRight' ? direction : -direction));
    if(e.target.matches('[aria-pressed]')) pages[current].focus({preventScroll:true});
  });
  const album = story.querySelector('.album');
  let start;
  album.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  album.addEventListener('touchcancel', () => start = null);
  album.addEventListener('touchend', e => {
    if (!start) return;
    const dx = start.clientX - e.changedTouches[0].clientX;
    const dy = start.clientY - e.changedTouches[0].clientY;
    start = null;
    if(Math.abs(dx) > Math.max(40, Math.abs(dy)*1.5)) show(current + Math.sign(dx)*direction);
  });
}
