import {test} from 'node:test';
import assert from 'node:assert/strict';
import {draft,safeCart,tunisToday,whatsapp} from '../dist/order.js';
const order = {name:'Test',note:'Cadeau & ورد #1',date:'2030-01-02'};
test('WhatsApp recipient and exact message survive URL encoding',()=>{
  const text=draft([2,0,0,1],order,false,'2030-01-02');
  const url=new URL(whatsapp(text));
  assert.equal(url.origin+url.pathname,'https://wa.me/21622634998');
  assert.equal(url.searchParams.get('text'),text);
  for (const part of ['2 × Baklawa Bourgeois','1 × Coffret Signature','02/01/2030',order.note]) assert.ok(text.includes(part));
  assert.doesNotMatch(text,/Perle|Plateau/);
});
test('Event quotes are independent of the shopping basket',()=>{
  const text=draft([4],{...order,occasion:'Mariage',guests:'120'},true,'2030-01-01');
  assert.match(text,/Mariage\nPersonnes : 120/);
  assert.doesNotMatch(text,/Baklawa/);
  assert.throws(()=>draft([],{...order,occasion:'Mariage',guests:'0'},true));
});
test('Invalid local quantities and empty bags',()=>{
  assert.deepEqual(safeCart([NaN,2,-1,1000,1,0,0,0,9]),[0,2,0,0,1,0,0,0]);
  assert.throws(()=>draft([],order,false));
  assert.throws(()=>draft([1],{name:'   '},false));
});
test('Tunisian midnight, invalid and past dates',()=>{
  assert.equal(tunisToday(new Date('2026-12-22T23:01Z')),'2026-12-23');
  for (const date of ['2030-02-30','2029-12-31']) assert.throws(()=>draft([1],{...order,date},false,'2030-01-01'));
});
import {validBox,products,matches} from '../dist/catalog.js';
test('A box must be exactly full and each slot must contain an individual pastry',()=>{
  for (const pieces of [[0,1],[0,1,2,3,4,5],[0,1,4,5,6,99]]) {
    assert.equal(validBox({size:6,pieces}),false);
    assert.throws(()=>draft([],order,false,'2029-01-01',{size:6,pieces}));
  }
  assert.equal(validBox({size:7,pieces:Array(7).fill(0)}),false);
});
test('A custom box alone is orderable and grouped, delivery is requested',()=>{
  const box={size:6,pieces:[0,1,4,1,6,7]};
  const text=draft([],{...order,fulfilment:'livraison',city:'Béja'},false,'2029-01-01',box);
  assert.match(text,/6 pièces/);
  assert.match(text,/2 × Perle Pistache/);
  assert.match(text,/Béja/);
  assert.doesNotMatch(text,/retrait/);
  assert.throws(()=>draft([],{...order,fulfilment:'livraison'},false,'2029-01-01',box));
});
test('Gift box and standalone items are omitted from event enquiries',()=>{
  const text=draft([2],{...order,occasion:'Naissance',guests:'33',budget:'540',place:'Tunis'},true,'2029-01-01',{size:6,pieces:Array(6).fill(7)});
  assert.match(text,/540 DT/);
  assert.match(text,/Tunis/);
  assert.doesNotMatch(text,/Citron|coffret|Baklawa/);
});
test('Filter respects accents, format, category and multiple terms',()=>{
  assert.ok(matches(products[2],'plateau FLEURI','Assortiments'));
  assert.ok(matches(products[0],'pistache piece',''));
  assert.equal(matches(products[1],'perle','Pignons'),false);
});
test('Ribbon requests persist in orders only, and old boxes still work',()=>{
  const box={size:6,pieces:[0,0,4,5,6,7]};
  assert.doesNotMatch(draft([],order,false,'2029-01-01',box),/Ruban/);
  for (const ribbon of ['Champagne','Rose','Prune']) {
    const wrapped = {...box,ribbon};
    const message = draft([],order,false,'2029-01-01',wrapped);
    assert.ok(message.includes('Ruban souhaité : '+ribbon));
    assert.doesNotMatch(draft([],{...order,occasion:'Mariage',guests:'24'},true,'2029-01-01',wrapped),/Ruban/);
  }
  assert.equal(validBox({...box,ribbon:'unlisted'}),false);
});
test('A personal card survives transfer and is excluded from unrelated events',()=>{
  const box={size:6,pieces:[7,6,1,0,5,4],card:'مبروك يا آية ♥ & #1',ribbon:'Rose'};
  const url=new URL(whatsapp(draft([],order,false,'2029-01-01',box)));
  assert.ok(url.searchParams.get('text').includes(box.card));
  assert.ok(!draft([],{...order,guests:'2',occasion:'Mariage'},true,'2029-01-01',box).includes(box.card));
  for(const card of [42,'a'.repeat(121),{}])assert.equal(validBox({...box,card}),false);
});
test('Event presentation and color requests are separate from shopping orders',()=>{
  const f={...order,occasion:'Mariage',guests:'45',format:'Coffrets pour les invités',style:'Rose et or'};
  const msg=draft([],f,true,'2029-01-01');
  assert.ok(msg.includes(f.format)&&msg.includes(f.style));
  assert.throws(()=>draft([],{...f,format:'invalid'},true,'2029-01-01'));
  assert.doesNotMatch(draft([1],f,false,'2029-01-01'),/invités|Rose et or/);
});
test('Ordering supports all box sizes and Arabic searches',()=>{
  assert.ok(matches(products[0],'بقلاوة',''));
  assert.ok(matches(products[1],'الفستق',''));
  for(const size of [6,12,24]){
    const text=draft([],order,false,'2029-01-01',{size,pieces:Array(size).fill(6)});
    assert.ok(text.includes(size+' × Figue Fondante'));
  }
});
import {pastryMesh} from '../dist/model.js';
test('Baklawa mesh has four independently movable solids and valid texture coordinates',()=>{
  const {verts,indices}=pastryMesh(), ids=new Set();
  assert.equal(verts.length%10,0);
  assert.ok(indices.length>0 && indices.every(i=>i<verts.length/10));
  assert.ok(verts.every(Number.isFinite));
  for(let i=0;i<verts.length;i+=10){
    ids.add(verts[i+9]);
    assert.ok(verts[i+6]>0&&verts[i+6]<1&&verts[i+7]>0&&verts[i+7]<1);
  }
  assert.deepEqual([...ids],[0,1,2,3]);
});
