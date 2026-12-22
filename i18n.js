// =====================================================================
//  AGRI PET – langues (Français / العربية)
//  Bouton "ع / FR" f l header. L'ikhtiyar kayt7fed f localStorage.
//  Bach tzid tarjama: zid "texte français": "النص بالعربية" f UI_AR,
//  ola meta f META_AR, ola smiya dyal produit f NAME_AR (b l id).
//  Needs products.js loaded before this file, and index.js after it.
// =====================================================================

const LANG_KEY = 'agripet-lang';
const LANG = (() => { try { return localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'fr'; } catch (e) { return 'fr'; } })();
const IS_AR = LANG === 'ar';

// ---------------------------------------------------------------------
//  Interface (pages + panier + fenêtre produit)
// ---------------------------------------------------------------------
const UI_AR = {
    // header / nav
    "Accueil": "الرئيسية",
    "Produits": "المنتجات",
    "Commander": "اطلب",
    "Le magasin": "المتجر",
    "Panier": "السلة",
    "Menu": "القائمة",
    // hero
    "Animalerie · Terminiss, El Qliaa": "متجر الحيوانات · ترمينيس، القليعة",
    "Tout pour vos animaux,": "كل ما يحتاجه حيوانك،",
    "au meilleur prix.": "بأفضل ثمن.",
    "Voir les produits": "شاهد المنتجات",
    "Commander sur WhatsApp": "اطلب عبر واتساب",
    "univers": "أقسام",
    "1 clic": "نقرة واحدة",
    "commande WhatsApp": "للطلب عبر واتساب",
    "El Qliaa": "القليعة",
    "magasin à Terminiss": "متجرنا في ترمينيس",
    "Croquettes": "أعلاف جافة",
    "Litière": "رمل القطط",
    "Bétail & 🪴 plantes": "المواشي و🪴 النباتات",
    "Bétail &": "المواشي و",
    "plantes": "النباتات",
    // marquee
    "Pâtées": "أكل رطب",
    "Friandises": "مكافآت",
    "Accessoires": "إكسسوارات",
    "Oiseaux": "الطيور",
    "Rongeurs": "القوارض",
    "Aliments bétail": "أعلاف المواشي",
    "Plantes": "النباتات",
    // categories
    "Nos univers": "أقسامنا",
    "Un seul magasin, six univers.": "متجر واحد، لكل الحيوانات.",
    "Des aliments et accessoires pour les animaux de compagnie, mais aussi pour le bétail et la maison.": "أكل وإكسسوارات للحيوانات الأليفة، وأيضا للمواشي والدواجن والمنزل.",
    "Chiens": "الكلاب",
    "Chats": "القطط",
    "Bétail": "المواشي",
    "Volailles": "الدواجن",
    "Poissons": "الأسماك",
    "Croquettes, pâtées, harnais, dressage.": "أعلاف جافة، أكل رطب، أطواق وتدريب.",
    "Croquettes, sachets, boîtes, litière.": "أعلاف جافة، أكياس، علب ورمل.",
    "Pâtées d'élevage, jouets, échelles.": "أكل التربية، ألعاب وسلالم.",
    "Muesli, cages pour hamsters et lapins.": "أكل وأقفاص للهامستر والأرانب.",
    "Aliments pour moutons, chèvres, vaches.": "أعلاف للأغنام والماعز والأبقار.",
    "Plantes d'intérieur et d'extérieur.": "نباتات داخلية وخارجية.",
    "Voir": "شاهد",
    // featured
    "Best-sellers": "الأكثر مبيعا",
    "Les incontournables.": "منتجات لا غنى عنها.",
    "Tous les produits": "كل المنتجات",
    "Et bien plus en magasin…": "وأكثر بكثير في المتجر…",
    "Voir tout le catalogue ou demandez-nous directement.": "شاهد كل المنتجات أو اسألنا مباشرة.",
    "Tout voir": "شاهد الكل",
    // steps
    "Simple & rapide": "سهل وسريع",
    "Commander en 3 étapes.": "اطلب في 3 خطوات.",
    "Pas besoin de compte ni de carte bancaire.": "بدون حساب وبدون بطاقة بنكية.",
    "Choisissez": "اختر",
    "Ajoutez les produits qu'il vous faut au panier, depuis votre téléphone.": "أضف المنتجات التي تحتاجها إلى السلة من هاتفك.",
    "Envoyez sur WhatsApp": "أرسل عبر واتساب",
    "Un clic et votre commande part sur notre WhatsApp. On vous confirme les prix et la disponibilité.": "بنقرة واحدة يصل طلبك إلى واتساب ديالنا، ونأكد لك الأثمنة والتوفر.",
    "Récupérez": "استلم",
    "Passez au magasin à Terminiss, El Qliaa. Votre commande vous attend.": "مر على المتجر في ترمينيس، القليعة. طلبك في انتظارك.",
    // store
    "Venez nous rendre visite.": "مرحبا بك عندنا.",
    "Notre équipe vous conseille pour choisir le meilleur pour votre compagnon à poils, à plumes ou à moustaches.": "فريقنا ينصحك لتختار الأفضل لحيوانك، كيفما كان نوعه.",
    "Adresse": "العنوان",
    "Téléphone / WhatsApp": "الهاتف / واتساب",
    "Itinéraire": "الطريق",
    "Nouveautés chaque semaine": "جديد كل أسبوع",
    // CTA
    "Une question ? On vous répond sur WhatsApp.": "عندك سؤال؟ نجاوبك على واتساب.",
    "Écrire sur WhatsApp": "راسلنا على واتساب",
    "Vous ne trouvez pas un produit ?": "ما لقيتيش المنتج لي بغيتي؟",
    // footer
    "Animalerie et aliments pour bétail à Terminiss, El Qliaa.": "متجر الحيوانات وأعلاف المواشي في ترمينيس، القليعة.",
    "Contact": "اتصل بنا",
    "Magasin": "المتجر",
    "Itinéraire Google Maps": "الطريق على Google Maps",
    "El Qliaa, Maroc": "القليعة، المغرب",
    // products page
    "/ Produits": "/ المنتجات",
    "Nos": "",
    "produits.": "منتجاتنا.",
    "Ajoutez au panier puis envoyez votre commande sur WhatsApp. On vous répond avec les prix et la disponibilité.": "أضف إلى السلة ثم أرسل طلبك عبر واتساب. نجاوبك بالأثمنة والتوفر.",
    "Rechercher : croquettes, Reflex, chat…": "ابحث: أعلاف، قطط، Reflex…",
    "Tout": "الكل",
    "🐶 Chiens": "🐶 الكلاب",
    "🐱 Chats": "🐱 القطط",
    "🦜 Oiseaux": "🦜 الطيور",
    "🐹 Rongeurs": "🐹 القوارض",
    "🐑 Bétail": "🐑 المواشي",
    "🐔 Volailles": "🐔 الدواجن",
    "🐠 Poissons": "🐠 الأسماك",
    "🪴 Plantes": "🪴 النباتات",
    "Aucun produit trouvé": "ما لقينا حتى منتج",
    "On a sûrement ce que vous cherchez en magasin. Demandez-nous !": "أكيد عندنا داكشي لي كتقلب عليه فالمتجر. سولنا!",
    "Demander sur WhatsApp": "اسأل على واتساب",
    // cards
    "Prix sur": "الثمن على",
    "Ajouter": "أضف",
    "Ajouté": "تمت الإضافة",
    "produit": "منتج",
    "produits": "منتجات",
    "Vous cherchez autre chose ?": "كتقلب على شي حاجة أخرى؟",
    "On a beaucoup d'autres produits en magasin.": "عندنا منتجات أخرى بزاف فالمتجر.",
    "Demander": "اسأل",
    "Voir ": "شاهد ",
    "Best seller": "الأكثر مبيعا",
    "New": "جديد",
    // cart
    "Mon panier 🛍️": "سلتي 🛍️",
    "Fermer": "إغلاق",
    "Vider le panier": "إفراغ السلة",
    "Votre panier est vide.": "السلة فارغة.",
    "Voir les produits →": "شاهد المنتجات ←",
    "Prix en magasin": "الثمن فالمتجر",
    "Les prix vous seront confirmés sur WhatsApp.": "غادي نأكدو ليك الأثمنة على واتساب.",
    "produit(s) prix en magasin": "منتج(ات) الثمن فالمتجر",
    "Moins": "ناقص",
    "Plus": "زائد",
    // quick view
    "Détails du produit": "تفاصيل المنتج",
    "Prix en magasin – demandez-nous sur WhatsApp": "الثمن فالمتجر – سولنا على واتساب",
    "Demander le prix": "اسأل على الثمن",
    "Disponible au magasin à El Qliaa": "متوفر فالمتجر بالقليعة",
    "Réponse rapide sur WhatsApp": "جواب سريع على واتساب",
    // icons that point forward
    "arrow_forward": "arrow_back",
    // <title>
    "AGRI PET | Animalerie à El Qliaa": "AGRI PET | متجر الحيوانات بالقليعة",
    "Nos produits | AGRI PET El Qliaa": "منتجاتنا | AGRI PET القليعة"
};

function t(s) {
    if (!IS_AR) return s;
    const v = UI_AR[s];
    return v === undefined ? s : v;
}

// ---------------------------------------------------------------------
//  Catégories
// ---------------------------------------------------------------------
const PET_TITLE_AR = {
    dog: 'الكلاب', cat: 'القطط', bird: 'الطيور', rodent: 'القوارض',
    livestock: 'المواشي', poultry: 'الدواجن', fish: 'الأسماك والسلاحف', plants: 'النباتات'
};
function petTitle(sec) { return IS_AR ? (PET_TITLE_AR[sec.pet] || sec.title) : sec.title; }

// ---------------------------------------------------------------------
//  Marques génériques
// ---------------------------------------------------------------------
const BRAND_AR = {
    "Accessoire": "إكسسوار", "Hygiène": "نظافة", "Céréales": "حبوب", "Fourrage": "علف",
    "Minéraux": "معادن", "Tourteau": "كسبة", "Pâtée chat": "أكل رطب للقطط"
};
function pBrand(p) { return IS_AR ? (BRAND_AR[p.brand] || p.brand) : p.brand; }

// ---------------------------------------------------------------------
//  Smiyat dyal les produits (ghir li machi smiya dyal marque)
// ---------------------------------------------------------------------
const NAME_AR = {
    'mera-pure-sensitive': 'Pure Sensitive للكلاب البالغة – خروف وأرز',
    'avenal-puppy': 'Puppy للجراء – دجاج وأرز',
    'dog-harness': 'حزام صدر للكلب',
    'pd-adult-boeuf': 'Adult – لحم البقر والخضر',
    'pd-junior': 'Junior – دواجن وخضر',
    'pd-mini': 'Mini Adult – دواجن وخضر',
    'pd-rodeo': 'Rodeo – لحم البقر',
    'pp-medium-adult': 'Medium Adult – دجاج',
    'pp-large-puppy': 'Large Athletic Puppy – دجاج',
    'fk-chien-active': 'Active – لحم البقر',
    'fk-chien-junior': 'Junior – دجاج',
    'fk-chien-mini': 'Mini Menu – دجاج',
    'fp-laisse-ergo': 'مقود Ergocomfort',
    'fp-laisse-amigo': 'مقود أوتوماتيكي Amigo',
    'fp-collier-daytona': 'طوق Daytona',
    'fp-coussin-relax': 'وسادة Relax',
    'fp-duo-feed': 'صحن مزدوج Duo Feed',
    'fp-pull-max': 'حلقة شد Pull Max',
    'fp-smile-bone': 'عظمة Smile Bone',
    'fp-brosse': 'فرشاة بوجهين',
    'fp-harnais-agila': 'حزام صدر Agila Reflex',
    'fp-harnais-ergo': 'حزام صدر Ergocomfort',
    'fp-laisse-club': 'مقود Club Colours',
    'fp-laisse-twist': 'مقود Twist',
    'fp-museliere': 'كمامة شبكية',
    'fp-niche-clicko': 'بيت خشبي Clicko',
    'fp-cage-doginn': 'قفص قابل للطي Dog-Inn',
    'fp-caisse-clipper': 'صندوق نقل Clipper',
    'fp-panier-dandy': 'سلة نوم Dandy',
    'fp-lit-cuddly': 'سرير Cuddly',
    'fp-coussin-polo': 'وسادة Polo',
    'fp-tapis-jolly': 'فراش Jolly',
    'fp-gourde': 'قنينة ماء للنزهة',
    'fp-lanceur-balle': 'قاذف الكرة',
    'fp-balles-friandises': 'كرات المكافآت',
    'fp-coupe-ongles': 'مقص الأظافر',
    'fp-sachets-crottes': 'أكياس الفضلات',
    'fp-alezes-genico': 'مفارش Genico',
    'fp-impermeable': 'معطف مطر للكلب',
    'fp-manteau-sailor': 'معطف Sailor',
    'reflex-plus-sterilised': 'Adult Cat Sterilised – دجاج',
    'felinor': 'أعلاف جافة للقطط',
    'brit-care-sterilized': 'Sterilized Weight Control – بط وديك رومي',
    'felix-duo': 'Duo – أكياس بالجيلي',
    'tomy-wild-world': 'Wild World – دواجن بالجيلي',
    'plaisir-pack': 'قطع بالصلصة – سلمون وتروت',
    'plaisir-sachet': 'كيس طازج للقطط',
    'plaisir-barquette': 'علبة بالديك الرومي',
    'sachet-poulet': 'كيس بالدجاج',
    'harnais-chat': 'حزام صدر للقط بأجنحة',
    'collier-chat': 'طوق للقط بالورود',
    'cat-litter': 'رمل القطط',
    'rc-kitten-mousse': 'Kitten – موس',
    'wk-saumon-steril': 'معقم – سلمون',
    'wk-junior': 'Junior – دجاج',
    'pp-kitten': 'Kitten – دجاج',
    'pp-liveclear': 'LiveClear Sterilised – سلمون',
    'po-one-sterilise': 'معقم – دجاج',
    'cc-sterilise': 'Sterilised – ديك رومي',
    'fk-chat-boeuf': 'بالغ – لحم البقر ودجاج',
    'fk-chat-lapin': 'بالغ – أرنب ودجاج',
    'fk-chat-sterilise': 'معقم – دجاج وديك رومي',
    'fx-delices': 'شرائح لذيذة',
    'fp-prima-cabrio': 'مرحاض القط Prima Cabrio',
    'fp-sahara': 'مرحاض القط Sahara',
    'fp-atlas': 'صندوق نقل Atlas',
    'fp-fontaine-vega': 'نافورة ماء Vega',
    'fp-arbre-chat': 'مخدش من الكرتون',
    'fp-gamelle-orion': 'صحن إينوكس Orion',
    'fp-griffoir-poteau': 'عمود خدش من السيزال',
    'fp-griffoir-souris': 'مخدش الفأر',
    'fp-griffoirs-suspendus': 'مخدشات للتعليق',
    'fp-canne-chat': 'صنارة بالريش',
    'fp-souris-chat': 'فأر بالريش',
    'fp-tornado': 'لعبة Tornado',
    'fp-turbine': 'مسار Turbine',
    'fp-lit-queen': 'سرير Queen',
    'fp-panier-etoile': 'سلة نوم Étoile',
    'fp-brosse-chat': 'فرشاة بالأسنان',
    'fp-peigne-chat': 'مشط Premium',
    'fp-maxi-bella': 'مرحاض القط Maxi Bella',
    'fp-pelle-litiere': 'مجرفة الرمل',
    'fp-tapis-litiere': 'فرشة الرمل Tapix',
    'fp-distributeur-zenith': 'موزع الأعلاف Zenith',
    'fp-gamelle-venere': 'صحن Venere',
    'fp-collier-chat': 'طوق القط بجرس',
    'fp-sac-safari': 'حقيبة نقل Safari',
    'fp-sac-milu': 'حقيبة نقل Milù',
    'fp-tunnel-chat': 'نفق اللعب',
    'nutribird-a21': 'NutriBird A21 – تربية باليد',
    'bird-toys': 'ألعاب وسلالم للطيور',
    'vinci-agapornis': 'خليط البادجي الحب (Agapornis)',
    'vinci-perruches': 'خليط البادجي',
    'vinci-calopsittes': 'خليط الكوكاتيل والبادجي',
    'vinci-canaris': 'خليط الكناري',
    'fp-cage-piano': 'قفص Piano',
    'fp-cage-viola': 'قفص Viola',
    'vl-prestige-canaris': 'Prestige الكناري',
    'vl-prestige-perruches': 'Prestige البادجي',
    'vl-prestige-exotiques': 'Prestige Premium الطيور الغريبة',
    'fp-cage-nota': 'قفص كبير Nota',
    'fp-mangeoire-oiseau': 'معلف شامل',
    'fp-abreuvoir-oiseau': 'مشرب',
    'fp-baignoire': 'حمام Trevi',
    'fp-perchoir': 'مجاثم خشبية',
    'fp-nid': 'ألياف العش',
    'fp-cage-rekord': 'قفص Rekord',
    'fp-cage-ibiza': 'قفص Ibiza',
    'fp-cage-canto': 'قفص Canto',
    'fp-cage-planeta': 'قفص كبير Planeta',
    'fp-cage-max': 'قفص دائري Max',
    'fp-housse-cage': 'غطاء القفص',
    'fp-nid-bois': 'عش خشبي',
    'fp-nid-mirto': 'عش Mirto',
    'fp-nid-osier': 'عش مغلق من الخيزران',
    'fp-nid-panier': 'عش سلة من الخيزران',
    'fp-mangeoire-brava': 'معلف Brava',
    'fp-mangeoire-angle': 'معلف الزاوية',
    'fp-mangeoire-godet': 'معلف كأس',
    'fp-distributeur-oiseau': 'موزع الماء / الحبوب',
    'fp-baignoire-rio': 'حمام Rio',
    'fp-perchoir-angle': 'مجثم الزاوية',
    'fp-perchoir-corde': 'مجثم من الحبل',
    'fp-echelle-oiseau': 'سلم خشبي',
    'fp-balancoire-oiseau': 'أرجوحة',
    'fp-miroir-oiseau': 'مرآة قلب بجرس',
    'fp-jouet-perles': 'لعبة بالخرز',
    'fp-jouet-perchoir': 'مجثم معلق',
    'fp-jouet-cloche': 'لعبة معلقة',
    'fp-os-seiche': 'عظم الحبار',
    'versele-muesli': 'موسلي للقوارض',
    'fp-hamster-duna': 'قفص Duna للهامستر',
    'fp-hamster-criceti': 'قفص Criceti',
    'fp-roue-silea': 'عجلة Silea',
    'fp-hamster-multipla': 'قفص Multipla للهامستر',
    'fp-cage-lapin': 'قفص الأرنب Rabbit 120',
    'fp-maison-arcade': 'بيت خشبي Arcade',
    'fp-biberon-sippy': 'رضاعة Sippy',
    'fp-gamelle-gela': 'صحن Gela',
    'fp-tunnel': 'نفق منحني',
    'fp-boule-baloon': 'كرة التمرين Baloon',
    'fp-hamster-duo': 'قفص Hamster Duo',
    'fp-criceti-9': 'قفص Criceti 9',
    'fp-cage-milos': 'قفص Milos',
    'fp-circus-fun': 'قفص Circus Fun',
    'fp-hamsterville': 'قفص Hamsterville',
    'fp-cage-furat': 'قفص Furat',
    'fp-enclos-freerun': 'سياج Freerun',
    'fp-transport-aladino': 'علبة نقل Aladino',
    'fp-maison-mirto': 'بيت Mirto',
    'fp-pont-bois': 'جسر خشبي',
    'fp-arche-bois': 'قوس خشبي',
    'fp-labyrinthe': 'متاهة خشبية',
    'fp-echelle-hamster': 'سلم خشبي',
    'fp-balancoire-hamster': 'أرجوحة خشبية',
    'fp-hamac': 'أرجوحة شبكية',
    'fp-roue-bois': 'عجلة خشبية Arcade',
    'fp-roue-classique': 'عجلة التمرين',
    'fp-kit-tubes': 'طقم أنابيب',
    'fp-tunnel-t': 'نفق على شكل T',
    'fp-biberon-drinky': 'رضاعة Drinky 150 مل',
    'fp-gamelle-veggie': 'صحن Veggie Bites',
    'fp-ratelier-foin': 'معلف التبن',
    'fp-batonnets-ronger': 'عيدان القضم',
    'fp-brosse-rongeur': 'فرشاة القوارض',
    'alf-sahel-orange': 'علف مركب – الملصق البرتقالي',
    'alf-sahel-jaune': 'علف مركب – الملصق الأصفر',
    'alf-sahel-rouge': 'علف مركب – الملصق الأحمر',
    'chaair-50kg': 'شعير',
    'nkhala-40kg': 'نخالة القمح',
    'mais-grain': 'ذرة حبوب',
    'luzerne-botte': 'فصة',
    'paille-botte': 'تبن',
    'tourteau-soja': 'كسبة الصوجا',
    'pierre-lecher-corde': 'حجرة الملح بالحبل',
    'bloc-sel': 'قالب الملح',
    'gaun-abreuvoir-seau': 'مشرب سطل مجلفن',
    'bassine-souple': 'قصرية مرنة',
    'mangeoire-basse': 'معلف منخفض',
    'seau-plastique': 'سطل 15 لتر',
    'pelle-grain': 'مغرفة الحبوب',
    'kb-vers-farine': 'دود الدقيق المجفف',
    'kb-boule-picorage': 'كرة النقر',
    'kb-abreuvoir-vert': 'مشرب الدجاج',
    'kb-abreuvoir-rouge': 'مشرب الكتاكيت',
    'kb-abreuvoir-bleu': 'مشرب بمقبض',
    'kb-seau-abreuvoir': 'سطل مشرب بالحلمات',
    'kb-abreuvoir-auto': 'مشرب أوتوماتيكي',
    'kb-nourrisseur': 'معلف قادوس بأرجل',
    'kb-couveuse-16': 'فقاسة Covatutto 16',
    'kb-couveuse-54': 'فقاسة Covatutto 54',
    'kb-mire-oeufs': 'كاشف البيض LED',
    'kb-lampe-infrarouge': 'مصباح الأشعة تحت الحمراء',
    'kb-protecteur-lampe': 'واقي المصباح',
    'kb-plaque-chauffante': 'لوحة تدفئة CosyHeat',
    'kb-perchoir-poules': 'مجثم الدجاج',
    'kb-cage-transport': 'قفص النقل',
    'kb-boite-oeufs': 'علبة البيض',
    'kb-alveoles-oeufs': 'صينية البيض',
    'kb-bagues': 'حلقات التعريف',
    'kb-diatomite': 'تراب الدياتومي',
    'fp-elba-60': 'حوض سمك Elba 60',
    'fp-geo-aquarium': 'حوض Geo',
    'fp-tortugas': 'حوض السلاحف Tortugas',
    'fp-oasi': 'حوض السلاحف Oasi',
    'tt-filtre-in': 'فلتر داخلي Tetra IN plus',
    'tt-pompe-air': 'مضخة هواء Tetra APS',
    'tt-diffuseur-air': 'حجرة هواء AS 25',
    'tt-tuyau-air': 'أنبوب هواء AH 50-400',
    'tt-thermometre': 'ميزان حرارة رقمي TH',
    'tt-magnet-cleaner': 'منظف مغناطيسي',
    'fp-epuisette': 'شبكة السمك',
    'fp-plante-acorus': 'نبتة اصطناعية Acorus',
    'fp-deco-souche': 'ديكور جذع شجرة',
    'fp-deco-volcan': 'ديكور بركان بالفقاعات'
};
function pName(p) { return IS_AR ? (NAME_AR[p.id] || p.name) : p.name; }

// ---------------------------------------------------------------------
//  Détails (meta), tarjama b l9it3a: "Adult · Sensitive"
// ---------------------------------------------------------------------
const META_AR = {
    "1 à 10 kg": "من 1 إلى 10 كلغ", "1 à 7 ans": "من 1 إلى 7 سنوات", "1,4 kg": "1,4 كلغ", "1,5 kg": "1,5 كلغ",
    "11 à 25 kg": "من 11 إلى 25 كلغ", "14 jours": "14 يوما", "26 à 44 kg": "من 26 إلى 44 كلغ", "3 kg": "3 كلغ",
    "4 × 85 g": "4 × 85 غ", "4 à 12 mois": "من 4 إلى 12 شهرا", "60 L": "60 لتر", "85 g": "85 غ",
    "Abreuvoir anti-fuite": "مشرب ضد التسرب", "Abri + foin": "مخبأ + تبن", "Abri en plastique": "مخبأ بلاستيكي",
    "Abri pour hamster": "مخبأ للهامستر", "Adult": "بالغ", "Adulte & stérilisé": "بالغ ومعقم",
    "Agrandit la cage": "يوسع القفص", "Ajustable": "قابل للتعديل", "Aliment complet hamster": "أكل كامل للهامستر",
    "Anti boules de poils": "ضد كرات الشعر", "Anti-allergènes": "ضد الحساسية", "Anti-renversement": "ضد الانقلاب",
    "Anti-éclaboussures": "ضد الرش", "Automatique": "أوتوماتيكي", "Avec 2 balles": "مع كرتين",
    "Avec anse en métal": "بمقبض معدني", "Avec clochette": "بجرس", "Avec clochettes": "بأجراس",
    "Avec corde": "بحبل", "Avec effet bulles": "بفقاعات الهواء", "Avec hamac": "بأرجوحة شبكية",
    "Avec laisse": "مع مقود", "Avec pompon suspendu": "بكرة صوف معلقة", "Avec réflecteur": "بعاكس",
    "Avec support": "مع حامل", "Bac pour tortues avec île": "حوض للسلاحف بجزيرة",
    "Bac à litière + pelle": "حوض الرمل + مجرفة", "Bac à litière fermé": "حوض رمل مغلق",
    "Balade en sécurité": "نزهة آمنة", "Bassin rond pour tortues": "حوض دائري للسلاحف", "Bois": "خشب",
    "Bois coloré + clochette": "خشب ملون + جرس", "Bois et perles colorées": "خشب وخرز ملون", "Botte": "حزمة",
    "Boîte 400 g": "علبة 400 غ", "Boîte 415 g": "علبة 415 غ", "Bâtonnets": "عيدان",
    "Cachette & jeu": "مخبأ ولعب", "Cachette pour poissons": "مخبأ للأسماك", "Cage ludique pour enfants": "قفص ممتع للأطفال",
    "Cage tout équipée": "قفص مجهز بالكامل", "Calcium": "كالسيوم", "Camouflage": "تمويه",
    "Canaris": "الكناري", "Canaris & oiseaux chanteurs": "الكناري والطيور المغردة", "Canaris & perruches": "الكناري والبادجي",
    "Canaris, perruches, inséparables": "الكناري، البادجي، الحب", "Chat adulte": "قط بالغ", "Chat d'intérieur": "قط منزلي",
    "Chat stérilisé": "قط معقم", "Chaton": "قطيط", "Chats & petits chiens": "القطط والكلاب الصغيرة",
    "Chaud pour l’hiver": "دافئ للشتاء", "Chauffage des poussins": "تدفئة الكتاكيت", "Chien actif": "كلب نشيط",
    "Chiens & chats": "الكلاب والقطط", "Chiens moyens": "كلاب متوسطة", "Chiens moyens et grands": "كلاب متوسطة وكبيرة",
    "Chiot": "جرو", "Chiot de grande race": "جرو سلالة كبيرة", "Chiot de petite race": "جرو سلالة صغيرة",
    "Cichlidés": "سمك السيكليد", "Circuit à balle + plume": "مسار بكرة + ريشة", "Classique": "كلاسيكي",
    "Cochon d’Inde": "خنزير غينيا", "Coloré": "ملون", "Complément protéiné": "مكمل بروتيني",
    "Conditionneur d'eau du robinet": "معالج ماء الصنبور", "Confortable": "مريح", "Contre la pluie": "ضد المطر",
    "Contre les poux rouges": "ضد القمل الأحمر", "Contrôle de l’incubation": "مراقبة الحضانة", "Corde tressée": "حبل مضفور",
    "Couleurs vives": "ألوان زاهية", "Coussin amovible": "وسادة قابلة للنزع", "Crevettes séchées pour tortues": "قمرون مجفف للسلاحف",
    "Croissance": "النمو", "Croquettes": "أعلاف جافة", "Céramique": "سيراميك", "Dès 11 semaines": "من 11 أسبوعا",
    "Décoration": "ديكور", "Décorative": "مزخرفة", "Démarrage": "بداية", "Démêle sans tirer": "يفك الشعر بلا شد",
    "Eau + croquettes": "ماء + أعلاف", "Eau claire et saine": "ماء صافي وصحي", "Eau fraîche et filtrée": "ماء بارد ومصفى",
    "Eau ou aliment": "ماء أو أكل", "Eau pour la balade": "ماء للنزهة", "Eau propre pour la cage": "ماء نظيف للقفص",
    "Eau toujours propre": "ماء نظيف دائما", "Fabriqué en France": "صنع في فرنسا", "Facile à remplir": "سهل الملء",
    "Farine": "دقيق", "Fer, vitamine B, magnésium": "حديد، فيتامين B، مغنيزيوم", "Filet pour poissons": "شبكة للأسماك",
    "Flexible": "مرن", "Flocons": "رقائق", "Forme & élevage": "اللياقة والتربية", "Friandise": "مكافأة",
    "Friandise riche en protéines": "مكافأة غنية بالبروتين", "Friandise à mâcher": "مكافأة للمضغ",
    "Garde la litière dans le bac": "يحفظ الرمل داخل الحوض", "Graines": "حبوب", "Graines avec tournesol": "حبوب مع الزريعة",
    "Graines protégées": "حبوب محمية", "Graines toujours propres": "حبوب نظيفة دائما", "Graines, pâtée ou eau": "حبوب، أكل رطب أو ماء",
    "Grand bac fermé avec filtre": "حوض كبير مغلق بفلتر", "Grand espace": "مساحة كبيرة", "Grande cage sur roulettes": "قفص كبير بعجلات",
    "Grande cage à étage": "قفص كبير بطابق", "Grande réserve": "خزان كبير", "Grande réserve d’aliment": "خزان أكل كبير",
    "Grands chiens": "كلاب كبيرة", "Granulés": "حبيبات", "Griffoir + jouet": "مخدش + لعبة",
    "Hamsters": "الهامستر", "Hamsters & souris": "الهامستر والفئران", "Hygiène dentaire": "نظافة الأسنان",
    "Imperméable": "ضد الماء", "Incassable": "لا ينكسر", "Inox": "إينوكس", "Jeu d’exploration": "لعبة الاستكشاف",
    "Jeu d’éveil pour chat": "لعبة ذكاء للقط", "Jeu pour hamster": "لعبة للهامستر", "Jeu pour la cage": "لعبة للقفص",
    "Jeunes tortues": "سلاحف صغيرة", "Jouet": "لعبة", "Jouet + hygiène dentaire": "لعبة + نظافة الأسنان",
    "Jouet interactif": "لعبة تفاعلية", "Jouet perruches": "لعبة البادجي", "Jouet à mâcher": "لعبة للمضغ",
    "Jouet à tirer": "لعبة للشد", "Jusqu’à 16 œufs": "حتى 16 بيضة", "Jusqu’à 54 œufs": "حتى 54 بيضة",
    "Laisse rétractable": "مقود قابل للسحب", "Lapin nain": "أرنب قزم", "Lapins & cochons d’Inde": "الأرانب وخنازير غينيا",
    "Lapins & hamsters": "الأرانب والهامستر", "Lapins, cochons d'Inde, hamsters": "الأرانب، خنازير غينيا، الهامستر",
    "Large": "واسع", "Lavable": "قابل للغسل", "Lit douillet pour chat": "سرير ناعم للقط", "Lot": "مجموعة",
    "Lot de 10": "مجموعة من 10", "Lot de 2": "مجموعة من 2", "Maison & voiture": "المنزل والسيارة",
    "Mandarins, becs d’argent…": "الماندرين، منقار الفضة…", "Minéraux + occupation": "معادن + تسلية", "Motif chat": "رسمة قط",
    "Moutons & chèvres": "الأغنام والماعز", "Moutons, vaches, chevaux": "الأغنام، الأبقار، الخيول", "Multipack": "علبة متعددة",
    "Multipack sachets": "علبة أكياس متعددة", "Mélange de graines": "خليط حبوب", "Naturels": "طبيعية",
    "Nourriture vacances": "أكل العطلة", "Nylon": "نايلون", "Oméga 3": "أوميغا 3", "Panier rembourré": "سلة محشوة",
    "Parc pliable": "سياج قابل للطي", "Perles + clochettes": "خرز + أجراس",
    "Perroquets, perruches, inséparables": "الببغاوات، البادجي، الحب", "Perruches & inséparables": "البادجي والحب",
    "Petit aquarium": "حوض صغير", "Petit modèle": "حجم صغير", "Petite cage équipée": "قفص صغير مجهز",
    "Petite caisse de transport": "صندوق نقل صغير", "Petits chiens": "كلاب صغيرة", "Petits oiseaux": "طيور صغيرة",
    "Petits oiseaux exotiques": "طيور غريبة صغيرة", "Pierre à air": "حجرة هواء", "Plastique": "بلاستيك",
    "Pliable": "قابل للطي", "Plusieurs couleurs": "عدة ألوان", "Plusieurs marques en magasin": "عدة ماركات فالمتجر",
    "Plusieurs tailles": "عدة أحجام", "Plusieurs tailles et couleurs": "عدة أحجام وألوان", "Poignée confortable": "مقبض مريح",
    "Poissons rouges": "السمك الأحمر", "Poissons tropicaux": "الأسماك الاستوائية", "Porté épaule": "يحمل على الكتف",
    "Poules pondeuses": "الدجاج البياض", "Pour cage": "للقفص", "Pour cage ou voiture": "للقفص أو السيارة",
    "Pour chiens et chats": "للكلاب والقطط", "Pour couple d’oiseaux": "لزوج من الطيور", "Pour la nuit et le calme": "لليل والهدوء",
    "Pour la reproduction": "للتفريخ", "Pour l’extérieur": "للخارج", "Pour pompe à air": "لمضخة الهواء",
    "Pour poules": "للدجاج", "Pour poussins": "للكتاكيت", "Pour rats, furets & cochons d’Inde": "للجرذان، القوارض وخنازير غينيا",
    "Pour servir l’aliment": "لتقديم العلف", "Poussins 0–10 jours": "الكتاكيت 0–10 أيام",
    "Poussins jusqu’à 10 semaines": "الكتاكيت حتى 10 أسابيع", "Professional Nutrition": "تغذية احترافية",
    "Protège vos meubles": "يحمي الأثاث", "Précis et lisible": "دقيق وواضح", "Puppy": "جرو",
    "Pâtée pour oisillons": "أكل الفراخ الصغيرة", "Raccord pour tubes": "وصلة للأنابيب", "Rangement des œufs": "ترتيب البيض",
    "Rats & furets": "الجرذان والقوارض", "Rembourré": "محشو", "Renforce les couleurs": "يقوي الألوان",
    "Retire les poils morts": "يزيل الشعر الميت", "Riche en protéines": "غني بالبروتين", "Rond": "دائري", "Rose": "وردي",
    "Roue d'exercice": "عجلة التمرين", "Rouleaux de recharge": "لفائف احتياطية", "Réfléchissant": "عاكس",
    "Réserve de nourriture": "خزان الأكل", "Sac": "كيس", "Sac 40 kg": "كيس 40 كلغ", "Sac 50 kg": "كيس 50 كلغ",
    "Sachet fraîcheur": "كيس طازج", "Sachets fraîcheur": "أكياس طازجة", "Sans colorants": "بدون ملونات",
    "Se branche au tuyau": "يركب على الأنبوب", "Se fixe sur la cage": "يثبت على القفص", "Se fixe à la cage": "يثبت على القفص",
    "Se fixent à la porte": "تثبت على الباب", "Se suspend": "يعلق", "Sels minéraux naturels": "أملاح معدنية طبيعية",
    "Sensitive": "حساس", "Silencieuse": "صامتة", "Solide": "متين", "Solide et pratique": "متين وعملي",
    "Spirales colorées": "لوالب ملونة", "Stérilisé": "معقم", "Sur pied": "على أرجل", "Sur pied avec roulettes": "على أرجل بعجلات",
    "Suspendue": "معلقة", "Toilettage chiens & chats": "تجميل الكلاب والقطط", "Toit arrondi": "سقف دائري",
    "Tortues d'eau": "سلاحف الماء", "Tortues terrestres": "السلاحف البرية", "Tout équipée": "مجهزة بالكامل",
    "Transport": "النقل", "Transport sans casse": "نقل بلا كسر", "Trémie": "قادوس", "Ultra doux": "ناعم جدا",
    "Universel": "شامل", "Usure des dents": "برد الأسنان", "Vitamine C, calcium": "فيتامين C، كالسيوم",
    "Vitamines": "فيتامينات", "Vitres de l'aquarium": "زجاج الحوض", "Volailles": "الدواجن", "Volailles & bétail": "الدواجن والمواشي",
    "À étage": "بطابق", "À étages": "بطوابق", "Économique": "اقتصادي", "Éducation du chiot": "تربية الجرو",
    "Élastique de sécurité": "مطاط أمان", "Équipé": "مجهز", "Équipée": "مجهزة"
};
function pMeta(p) {
    if (!p.meta) return '';
    if (!IS_AR) return p.meta;
    return p.meta.split(' · ').map(s => META_AR[s] || s).join(' · ');
}
// Search text in both languages, so "قط" and "chat" both work
function pSearch(p) {
    return [p.brand, p.name, p.meta, p.pet, NAME_AR[p.id], BRAND_AR[p.brand], PET_TITLE_AR[p.pet],
        (p.meta || '').split(' · ').map(s => META_AR[s] || '').join(' ')].filter(Boolean).join(' ').toLowerCase();
}

// ---------------------------------------------------------------------
//  Translate the static page (text + placeholder/aria-label/title)
// ---------------------------------------------------------------------
function translatePage(root) {
    if (!IS_AR) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: n => (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
        const raw = n.nodeValue;
        const key = raw.trim();
        if (!key || UI_AR[key] === undefined) return;
        const lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
        n.nodeValue = lead + UI_AR[key] + trail;
    });
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el => {
        ['placeholder', 'aria-label', 'title'].forEach(a => {
            const v = el.getAttribute(a);
            if (v && UI_AR[v] !== undefined) el.setAttribute(a, UI_AR[v]);
        });
    });
}

if (IS_AR) {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    STORE.address = 'ترمينيس، القليعة';
    if (UI_AR[document.title]) document.title = UI_AR[document.title];
    translatePage(document.body);
}

// ---------------------------------------------------------------------
//  Language button (in the header, next to the cart)
// ---------------------------------------------------------------------
document.querySelectorAll('.nav-actions').forEach(actions => {
    const btn = document.createElement('button');
    btn.className = 'lang-btn';
    btn.type = 'button';
    btn.lang = IS_AR ? 'fr' : 'ar';
    btn.textContent = IS_AR ? 'FR' : 'ع';
    btn.setAttribute('aria-label', IS_AR ? 'Version française' : 'النسخة العربية');
    btn.addEventListener('click', () => {
        try { localStorage.setItem(LANG_KEY, IS_AR ? 'fr' : 'ar'); } catch (e) { /* private mode */ }
        location.reload();
    });
    actions.insertBefore(btn, actions.firstChild);
});
document.documentElement.classList.add('i18n-ready');
