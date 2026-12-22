export const recipient = '21622634998';
import {products,productName,boxLines} from './catalog.js';
export {products,productName};
export const events = ['Mariage','Fiançailles','Anniversaire','Naissance','Autre occasion'];
export const emptyCart = () => products.map(() => 0);
export function safeCart(data) {
  return products.map((_,i) => Number.isInteger(data?.[i]) && data[i] >= 0 && data[i] <= 999 ? data[i] : 0);
}
export function tunisToday(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Tunis'}).format(now);
}
export function draft(cart, form, eventMode, today = tunisToday(), box = null) {
  const name = (form.name || '').replace(/\s+/g,' ').trim();
  if (!name || name.length > 60) throw Error('Indiquez votre nom.');
  const items = safeCart(cart).flatMap((q,i) => q ? ['• '+q+' × '+productName(products[i])] : []);
  const lines = ['Bonjour Hlou Lawahedh, je suis ' + name + '.'];
  if (eventMode) {
    if (!events.includes(form.occasion) || !/^[1-9]\d{0,3}$/.test(form.guests || '')) throw Error('Vérifiez l’occasion et le nombre de personnes.');
    lines.push('Je souhaite un devis pour un événement.', 'Occasion : '+form.occasion, 'Personnes : '+form.guests);
    if (form.budget) {
      if (!/^[1-9]\d{0,6}$/.test(form.budget)) throw Error('Vérifiez le budget.');
      lines.push('Budget souhaité : '+form.budget+' DT');
    }
    if (form.place?.trim()) lines.push('Lieu : '+form.place.trim().slice(0,80));
  } else {
    if (box) items.push('• Coffret personnalisé ('+box.size+' pièces) : '+boxLines(box).join(', '));
    if (box?.ribbon) items.push('  Ruban souhaité : '+box.ribbon);
    if (!items.length) throw Error('Ajoutez au moins une création.');
    lines.push('Je souhaite commander les articles suivants.', ...items);
  }
  if (form.date) {
    const day = new Date(form.date + 'T00:00:00Z');
    if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0,10) !== form.date || form.date < today) throw Error('Vérifiez la date souhaitée.');
    lines.push('Date souhaitée : '+form.date.split('-').reverse().join('/'));
  }
  if (form.note?.trim()) lines.push('Précisions : '+form.note.trim().slice(0,350));
  if (form.fulfilment === 'livraison') {
    if (!form.city?.trim()) throw Error('Indiquez la ville souhaitée.');
    lines.push('Livraison souhaitée à '+form.city.trim().slice(0,80)+' si possible.');
    lines.push('Pouvez-vous me confirmer la disponibilité, le tarif et les frais de livraison ? Merci !');
  } else lines.push('Pouvez-vous me confirmer la disponibilité, le tarif et les modalités de retrait ? Merci !');
  return lines.join('\n');
}
export function whatsapp(message) {
  return 'https://wa.me/'+recipient+'?text='+encodeURIComponent(message);
}
