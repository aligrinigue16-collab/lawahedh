import {tr} from './language.js';
// The first four IDs retain their original order for returning customers.
export const products = [
  {title:'Baklawa',accent:'Bourgeois',unit:'pièce',tags:['Pistache','Fruits secs'],text:'Des éclats de pistache et des couches de fruits secs sous un fin feuilletage doré.'},
  {title:'Perle',accent:'Pistache',unit:'pièce',tags:['Pistache'],text:'Une coque nacrée qui révèle un cœur coulant à la pistache.'},
  {title:'Plateau',accent:'Fleuri',unit:'plateau',tags:['Assortiments'],text:'Un assortiment de douceurs roses et ivoire, présenté sur un plateau fleuri.'},
  {title:'Coffret',accent:'Signature',unit:'coffret',tags:['Assortiments'],text:'Un écrin de pâtisseries tunisiennes aux pétales de rose et aux fruits secs.'},
  {title:'Boule',accent:'Pignons',unit:'pièce',tags:['Pignons','Fruits secs'],text:'Une bouchée ronde sertie de pignons aux reflets dorés.'},
  {title:'Perle',accent:'Noisette',unit:'pièce',tags:['Noisette','Fruits secs'],text:'Une perle couleur bronze à la garniture crémeuse.'},
  {title:'Figue',accent:'Fondante',unit:'pièce',tags:['Fruits'],text:'Une douceur en forme de figue qui cache un cœur fondant.'},
  {title:'Citron',accent:'Gourmand',unit:'pièce',tags:['Fruits'],text:'Un petit citron en trompe-l’œil, avec une feuille verte et un cœur coulant.'}
];
export const productName = p => p.title + ' ' + p.accent;
export const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export function matches(p, term, category) {
  const arabicNames=['بقلاوة بورجوا','لؤلؤة الفستق','طبق مزهر','علبة سيغنتشر','كرة الصنوبر','لؤلؤة البندق','تينة','ليمونة'];
  const text = fold([productName(p),arabicNames[products.indexOf(p)],p.unit,...p.tags,p.text,tr(p.text)].join(' '));
  return (!category || p.tags.includes(category)) && fold(term).split(/\s+/).every(t => text.includes(t));
}
export const ribbons = ['Champagne','Rose','Prune'];
export const sizes = [6,12,24];
export const singles = products.flatMap((p,i) => p.unit === 'pièce' ? [i] : []);
export function validBox(b) {
  return sizes.includes(b?.size) && (b.card===undefined || (typeof b.card==='string' && b.card.length<=120)) &&
     (b.ribbon === undefined || ribbons.includes(b.ribbon)) && Array.isArray(b.pieces) && b.pieces.length === b.size &&
    b.pieces.every(i=>singles.includes(i));
}
export function boxLines(box) {
  if (!validBox(box)) throw Error('Terminez votre coffret.');
  return singles.map(i=>[i,box.pieces.filter(v=>v===i).length])
    .filter(([,n])=>n).map(([i,n])=>n+' × '+productName(products[i]));
}
