export const arabic = typeof location!=='undefined' && new URLSearchParams(location.search).get('lang')==='ar';
const phrases = {
  'Passer':'تخطّي','Menu':'القائمة','Boutique':'المتجر','Coffrets':'علب الهدايا','Événements':'المناسبات',
  'Béni Khalled · Tunisie':'بني خلاد · تونس','Voir en détail':'التفاصيل','Vue 3D':'ثلاثي الأبعاد','Composer mon coffret':'شكّل علبتك',
  'La collection':'تشكيلتنا','Nos créations':'حلوياتنا','Panier':'السلة','Rechercher une douceur…':'ابحث عن حلويات…',
  'Réinitialiser':'عرض الكل','Aucune création ne correspond à votre recherche.':'لا توجد نتائج مطابقة لبحثك.',
  'Visuels illustratifs. La maison confirme les compositions, les formats et les tarifs sur WhatsApp.':'الصور توضيحية. نؤكّد المكوّنات والأحجام والأسعار عبر واتساب.',
  'Histoire':'حكايتنا','La maison · Béni Khalled':'حلويات لواحظ · بني خلاد',
  'L’histoire de Madame Lawahedh':'حكاية مدام لواحظ','Madame Lawahedh':'مدام لواحظ',
  'Madame Lawahedh, souriante, en blanc':'مدام لواحظ تضحك ولابسة بالأبيض',
  'Le gâteau de Madame Lawahedh avec son sapin et ses petits oursons':'ڨاطو مدام لواحظ مزيّن بشجرة ودباديب صغار',
  'Madame Lawahedh aux côtés de la mariée':'مدام لواحظ بحذا العروسة',
  'La première':'أوّل','baklawa':'طبق بقلاوة',
  'Avant les grands plateaux de mariage, il y avait un plat de baklawa, dans la cuisine de Madame Lawahedh. C’est chez elle, à Béni Khalled, que l’histoire a commencé.':'قبل صواني العرس الكبار، كان فمّا طبق بقلاوة في كوجينة مدام لواحظ. غادي، في دارها في بني خلاد، بدات الحكاية.',
  'Une maison':'دار','en sucre':'من السكّر',
  'Un sapin, une couronne à la porte, un ourson avec son nœud papillon… Quand Madame Lawahedh prépare un gâteau de fête, il y a toute une histoire à découvrir avant la première part.':'شجرة، إكليل عالباب ودبدوب صغير لابس پاپيون… كي تحضّر مدام لواحظ ڨاطو للعيد، تلقى حكاية كاملة قبل ما تقصّ أوّل طرف.',
  'Auprès de':'بحذا','la mariée':'العروسة',
  'Le jour du mariage, on retrouve Madame Lawahedh aux côtés de la mariée. La baklawa qui a vu le jour dans sa cuisine se partage désormais entre deux familles.':'نهار العرس نلقاو مدام لواحظ بحذا العروسة. والبقلاوة اللي بدات في كوجينتها، اليوم يتقاسموها زوز عايلات في فرحتهم.',
  'Chapitres':'فصول الحكاية','Chapitre précédent':'الفصل اللي فات','Chapitre suivant':'الفصل الجاي',
  'Les débuts':'البداية','Les gâteaux de fête':'ڨاطو الأفراح','Les mariages':'الأعراس',
  'Vos mots':'كلامكم','pour Madame Lawahedh':'لمدام لواحظ',
  'Les créations sur Instagram':'شاهد حلوياتنا على إنستغرام','Mariages · Fiançailles · Naissances':'أعراس · خطوبات · مواليد',
  'Vos moments':'نشارككم','de fête':'أفراحكم','Une date, un nombre d’invités, une envie particulière ? Préparez votre demande avec la maison.':'أخبرونا بتاريخ المناسبة وعدد الضيوف وما ترغبون فيه لنحضّر لكم عرضًا خاصًا.',
  'Demander un devis':'اطلب عرض سعر','Retrouvez-nous':'عنواننا','En face de Monoprix':'مقابل مونوبري','Béni Khalled, Tunisie':'بني خلاد، تونس',
  'Voir sur Google Maps':'الموقع على خرائط جوجل','La maison':'عنّا','Retour en haut':'العودة إلى الأعلى','Voir le panier':'عرض السلة',
  'Retrouvez Hlou Lawahedh en face de Monoprix, à Béni Khalled.':'تجدوننا مقابل مونوبري في بني خلاد.','Notre histoire et accès':'حكايتنا وعنواننا',
  'Demander un devis événementiel':'اطلب عرض سعر لمناسبتك','Appeler le +216 22 634 998':'اتصل على ‎+216 22 634 998',
  'Glissez pour faire tourner la baklawa':'اسحب لتدوير قطعة البقلاوة','Entière':'كاملة','En couches':'طبقات',
  'Illustration 3D. Composition et allergènes à confirmer auprès de la maison.':'مجسّم توضيحي. يرجى التأكد من المكوّنات ومسبّبات الحساسية معنا.',
  'Ajouter à ma sélection':'أضف إلى السلّة','Voir ma sélection':'عرض السلّة','Explorer les couches en 3D':'استكشف الطبقات بالأبعاد الثلاثة',
  'Visuel illustratif. Vérifiez la composition et les allergènes auprès de la pâtisserie.':'الصورة توضيحية. تأكّد معنا من المكوّنات ومسبّبات الحساسية.',
  'Choisissez un assortiment ou composez votre propre sélection.':'اختر تشكيلة جاهزة أو كوّن علبتك بنفسك.',
  'Touchez une douceur ou glissez-la dans votre coffret.':'اضغط على الحلوى أو اسحبها إلى علبتك.',
  'Choisissez un ruban et ajoutez un mot. La maison confirmera vos souhaits.':'اختر شريطًا وأضف إهداءً. سنؤكّد معك توفّر الخيارات.',
  'Assortir le reste':'أكمل بتشكيلة','Annuler le dernier ajout':'تراجع عن آخر إضافة','Recommencer':'ابدأ من جديد','Ruban souhaité':'لون الشريط',
  'Carte cadeau':'بطاقة إهداء','· facultatif':'· اختياري','Quelques mots pour la personne qui recevra le coffret…':'اكتب إهداءك هنا…','Modifier les douceurs':'غيّر الحلويات',
  'Emballer mon coffret':'غلّف علبتي','Mettre à jour le coffret':'احفظ التغييرات','Ajouter le coffret au panier':'أضف العلبة إلى السلّة',
  'Choisissez les quantités souhaitées. La pâtisserie vous confirmera le tarif sur WhatsApp.':'اختر الكميات وسنؤكّد لك السعر على واتساب.',
  'Modifier le coffret':'تعديل العلبة','Retirer le coffret':'حذف العلبة','Votre panier est vide.':'سلّتك فارغة.','Découvrir la boutique':'تصفّح المتجر',
  'Vider le panier':'إفراغ السلّة','Continuer':'متابعة','Ajouter des créations':'أضف حلويات أخرى',
  'Occasion':'المناسبة','Nombre de personnes':'عدد الضيوف','Présentation souhaitée':'طريقة التقديم','À définir ensemble':'نختار معًا',
  'Plateaux à partager':'أطباق للمشاركة','Coffrets pour les invités':'علب للضيوف','Buffet de pâtisseries':'بوفيه حلويات',
  'Ambiance (facultatif)':'الألوان والطابع (اختياري)','Ivoire et or, thème floral…':'عاجي وذهبي، زهور…','Budget en DT (facultatif)':'الميزانية بالدينار (اختياري)','Budget total':'الميزانية الإجمالية',
  'Lieu de réception (facultatif)':'مكان الحفل (اختياري)','Votre nom':'اسمك','Prénom et nom':'الاسم واللقب','Date souhaitée (facultatif)':'التاريخ (اختياري)',
  'Mode souhaité':'طريقة الاستلام','Retrait à Béni Khalled':'الاستلام من بني خلاد','Livraison, si possible':'التوصيل إن أمكن',
  'Ville de livraison':'مدينة التوصيل','Précisions (facultatif)':'تفاصيل أخرى (اختياري)','Présentation, retrait, allergies…':'التقديم، الاستلام، الحساسية…',
  'Vérifier le message':'مراجعة الرسالة','Modifier ma sélection':'تعديل اختياراتي','Pour Hlou Lawahedh · +216 22 634 998':'إلى المحل · ‎+216 22 634 998',
  'Appuyez sur':'اضغط على','Envoyer':'إرسال','dans WhatsApp. Votre demande sera confirmée directement par la pâtisserie.':'في واتساب. سنؤكّد طلبك مباشرة عبر المحادثة.',
  'Ouvrir WhatsApp':'افتح واتساب','Modifier':'تعديل','Copier le message':'نسخ الرسالة','Message copié':'تم نسخ الرسالة','Texte sélectionné':'تم تحديد النص',
  'Mon panier':'سلّتي','Mon coffret':'علبتي','Les coffrets':'العلب','Ma commande':'طلبي','Mon événement':'مناسبتي','Ma demande':'رسالتي',
  'Préparez votre demande de devis sur WhatsApp.':'حضّر طلب عرض السعر عبر واتساب.','Touchez un cœur pour retrouver vos douceurs ici.':'اضغط على القلب لحفظ حلوياتك المفضّلة هنا.',
  'Tout':'الكل','Favoris':'المفضّلة','Pistache':'فستق','Noisette':'بندق','Pignons':'صنوبر','Fruits':'فواكه','Assortiments':'تشكيلات',
  'Mariage':'عرس','Fiançailles':'خطوبة','Anniversaire':'عيد ميلاد','Naissance':'مولود جديد','Autre occasion':'مناسبة أخرى',
  'Champagne':'شمبانيا','Rose':'وردي','Prune':'برقوقي','pièces':'قطعة','Par pièce':'بالقطعة','Par plateau':'بالطبق','Par coffret':'بالعلبة',
  'Coffret personnalisé':'علبة حسب اختيارك','Coffret de':'علبة من','Feuilletage':'الورقات','Fruits secs':'مكسّرات',
  'Des feuilles très fines et dorées qui craquent sous la dent.':'ورقات ذهبية رقيقة ومقرمشة.','Des éclats de pistache au cœur de la bouchée.':'قطع فستق في قلب البقلاوة.',
  'Une couche plus dense de fruits secs finement moulus.':'طبقة كثيفة من المكسّرات المطحونة.','Sélectionnez une couche pour découvrir sa texture.':'اختر طبقة لاكتشاف قوامها.',
  'Agrandir le produit':'تكبير الصورة','Réduire le produit':'تصغير الصورة','Zoom ×2':'تكبير ×٢','Réduire':'تصغير','Fermer':'إغلاق',
  'Création précédente':'السابق','Création suivante':'التالي','Rotation de la baklawa':'تدوير البقلاوة','Séparer les couches':'فصل الطبقات',
  'Rechercher une création':'ابحث عن حلويات','Filtrer par catégorie':'تصفية حسب النوع','Taille du coffret':'حجم العلبة','Couleur du ruban souhaitée':'لون الشريط المطلوب',
  'Galerie des produits':'صور المنتجات','Choisir une création':'اختر منتجًا','Découvrir les couches':'اكتشف الطبقات','Assortiment fleuri':'طبق مزهّر',
  'Des éclats de pistache et des couches de fruits secs sous un fin feuilletage doré.':'فستق مجروش وطبقات من المكسرات تحت ورقات ذهبية رقيقة.',
  'Une coque nacrée qui révèle un cœur coulant à la pistache.':'قشرة لؤلؤية تخفي قلبًا سائلًا بنكهة الفستق.',
  'Un assortiment de douceurs roses et ivoire, présenté sur un plateau fleuri.':'تشكيلة بالوردي والعاجي في طبق مزيّن بالزهور.',
  'Un écrin de pâtisseries tunisiennes aux pétales de rose et aux fruits secs.':'علبة حلويات تونسية ببتلات الورد والمكسّرات.',
  'Une bouchée ronde sertie de pignons aux reflets dorés.':'كرية مكسوّة بحبّات الصنوبر الذهبية.',
  'Une perle couleur bronze à la garniture crémeuse.':'لؤلؤة برونزية بحشوة كريمية.',
  'Une douceur en forme de figue qui cache un cœur fondant.':'حلوى على شكل تينة بقلب يذوب في الفم.',
  'Un petit citron en trompe-l’œil, avec une feuille verte et un cœur coulant.':'حلوى على شكل ليمونة صغيرة بورقة خضراء وحشوة سائلة.',
  'Indiquez votre nom.':'أدخل اسمك.','Vérifiez la date souhaitée.':'تحقق من التاريخ.','Indiquez la ville souhaitée.':'أدخل المدينة.',
  'Vérifiez l’occasion et le nombre de personnes.':'تحقق من المناسبة وعدد الأشخاص.','Vérifiez le budget.':'تحقق من الميزانية.'
};
export const tr=s=>arabic ? phrases[s]??s : s;
export function localize(){
  if(!arabic)return;
  const root=document.documentElement;
  root.lang='ar';root.dir='rtl';
  const link=document.getElementById('language');
  link.textContent='FR';link.lang='fr';link.href='?lang=fr';
  document.querySelectorAll('option').forEach(o=>o.value=o.value);
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const n=walker.currentNode;
    const key=n.data.trim();
    if(key && phrases[key])n.data=n.data.replace(key,phrases[key]);
  }
  for(const attr of ['aria-label','alt','placeholder']){
    for(const el of document.querySelectorAll('['+attr+']'))el.setAttribute(attr,tr(el.getAttribute(attr)));
  }
}
