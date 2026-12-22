import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.location={search:'?lang=ar'};
const {draft,whatsapp}=await import('../dist/order.js');
test('Arabic orders preserve product names and gift text in the draft',()=>{
  const box={size:6,pieces:[0,0,7,7,4,4],ribbon:'Rose',card:'Bonne fête & مبروك'};
  const msg=draft([],{name:'آية'},false,undefined,box);
  for(const line of ['آية','وردي',box.card,'2 × Baklawa Bourgeois','بني خلاد'])assert.ok(msg.includes(line));
  assert.equal(new URL(whatsapp(msg)).searchParams.get('text'),msg);
});
test('The Arabic event message translates the occasion and presentation',()=>{
  const msg=draft([],{name:'Test',guests:'6',occasion:'Mariage',format:'Coffrets pour les invités'},true);
  assert.match(msg,/عرس/);
  assert.match(msg,/علب للضيوف/);
});
