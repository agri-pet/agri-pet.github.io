// =====================================================================
//  AGRI PET – store info + product list
//  Bach tzid produit: copy wa7d { ... } o bddel l ma3lomat dyalo.
//  price: 249  -> kayban "249 MAD"
//  price: null -> kayban "Prix en magasin"
//  oldPrice: 279 (optionnel) -> taman l9dim mchtob (promo)
//  image: "images/xxx.jpg"  ola  null (ila ma kantch tswira, kayban icon)
//  pet: "dog" | "cat" | "bird" | "rodent"
//  badge: "Best seller" | "New" | "-10%" | null
// =====================================================================

const STORE = {
    name: 'AGRI PET',
    whatsapp: '212717731983',            // 0717731983 b format international (bla 0)
    phoneDisplay: '07 17 73 19 83',
    instagram: 'https://www.instagram.com/pet.agri/',
    maps: 'https://maps.app.goo.gl/Sqkj2fBoy7sNLPz68',
    address: 'Terminiss, El Qliaa (القليعة)',
    currency: 'MAD'
};

const PRODUCTS = [
    // ---------------- DOGS ----------------
    {
        id: 'mera-pure-sensitive',
        pet: 'dog',
        brand: 'MERA',
        name: 'Pure Sensitive Adult – Lamb & Rice',
        meta: 'Adult · Sensitive',
        price: null,
        image: 'images/dog1.jpg',
        badge: 'Best seller'
    },
    {
        id: 'avenal-puppy',
        pet: 'dog',
        brand: 'Avenal',
        name: 'Puppy – Chicken & Rice',
        meta: 'Puppy · Croquettes',
        price: null,
        image: 'images/ig-avenal-puppy.jpg',
        badge: 'New'
    },
    {
        id: 'dog-harness',
        pet: 'dog',
        brand: 'Accessoire',
        name: 'Harnais pour chien',
        meta: 'Plusieurs tailles et couleurs',
        price: null,
        image: 'images/dog_acs1.jpg',
        cover: true
    },

    // ---------------- CATS ----------------
    {
        id: 'reflex-plus-sterilised',
        pet: 'cat',
        brand: 'Reflex Plus',
        name: 'Adult Cat Sterilised – Chicken',
        meta: 'Adult · Stérilisé',
        price: null,
        image: 'images/ig-reflex-plus.jpg',
        badge: 'Best seller'
    },
    {
        id: 'felinor',
        pet: 'cat',
        brand: 'Felinor',
        name: 'Croquettes pour chat',
        meta: 'Adult',
        price: null,
        image: null,
        icon: 'set_meal'
    },
    {
        id: 'brit-care-sterilized',
        pet: 'cat',
        brand: 'Brit Care',
        name: 'Sterilized Weight Control – Duck & Turkey',
        meta: 'Adult · Stérilisé',
        price: null,
        image: 'images/cat4.jpg'
    },
    {
        id: 'felix-duo',
        pet: 'cat',
        brand: 'Felix',
        name: 'Duo – Sachets en gelée',
        meta: '4 × 85 g · Adult',
        price: null,
        image: 'images/cat2.jpg'
    },
    {
        id: 'tomy-wild-world',
        pet: 'cat',
        brand: 'Tomy',
        name: 'Wild World – Volaille en gelée',
        meta: 'Boîte 415 g · Adult',
        price: null,
        image: 'images/images.jpg'
    },
    {
        id: 'plaisir-pack',
        pet: 'cat',
        brand: 'Les repas Plaisir',
        name: 'Émincés en sauce – Saumon & Truite',
        meta: 'Multipack sachets · Adulte & stérilisé',
        price: null,
        image: 'images/ig-plaisir-pack.jpg',
        cover: true,
        badge: 'New'
    },
    {
        id: 'plaisir-sachet',
        pet: 'cat',
        brand: 'Les repas Plaisir',
        name: 'Sachet fraîcheur pour chat',
        meta: 'Adulte & stérilisé · Fabriqué en France',
        price: null,
        image: 'images/ig-plaisir-sachet.jpg',
        cover: true
    },
    {
        id: 'plaisir-barquette',
        pet: 'cat',
        brand: 'Les repas Plaisir',
        name: 'Barquette à la dinde',
        meta: 'Adulte & stérilisé · Sans colorants',
        price: null,
        image: 'images/ig-plaisir-barquette.jpg',
        cover: true
    },
    {
        id: 'sachet-poulet',
        pet: 'cat',
        brand: 'Pâtée chat',
        name: 'Sachet au poulet',
        meta: 'Chat adulte',
        price: null,
        image: 'images/ig-sachet-poulet.jpg',
        cover: true
    },
    {
        id: 'nrj-gold',
        pet: 'cat',
        brand: 'NRJ Gold',
        name: 'Complete Wet Pet Food',
        meta: 'Boîte 400 g · Chat adulte',
        price: null,
        image: 'images/ig-nrj-gold.jpg',
        cover: true
    },
    {
        id: 'harnais-chat',
        pet: 'cat',
        brand: 'Accessoire',
        name: 'Harnais pour chat avec ailes',
        meta: 'Avec laisse · Rose',
        price: null,
        image: 'images/ig-harnais-chat.jpg',
        cover: true,
        badge: 'New'
    },
    {
        id: 'collier-chat',
        pet: 'cat',
        brand: 'Pet Vogue',
        name: 'Collier pour chat à fleurs',
        meta: 'Avec clochette',
        price: null,
        image: 'images/ig-collier-chat.jpg',
        cover: true
    },
    {
        id: 'cat-litter',
        pet: 'cat',
        brand: 'Hygiène',
        name: 'Litière pour chat',
        meta: 'Plusieurs marques en magasin',
        price: null,
        image: null,
        icon: 'inventory_2'
    },

    // ---------------- BIRDS ----------------
    {
        id: 'nutribird-a21',
        pet: 'bird',
        brand: 'Versele-Laga',
        name: 'NutriBird A21 – Élevage à la main',
        meta: 'Pâtée pour oisillons',
        price: null,
        image: null,
        icon: 'egg',
        badge: 'New'
    },
    {
        id: 'bird-toys',
        pet: 'bird',
        brand: 'Accessoire',
        name: 'Jouets & échelles pour oiseaux',
        meta: 'Perroquets, perruches, inséparables',
        price: null,
        image: 'images/ig-accessoires-oiseaux.jpg',
        cover: true
    },
    {
        id: 'vinci-agapornis',
        pet: 'bird',
        brand: 'Vinci',
        name: 'Mélange Agapornis (inséparables)',
        meta: 'Graines · Fer, vitamine B, magnésium',
        price: null,
        image: 'images/vinci-agapornis.jpg',
        badge: 'New'
    },
    {
        id: 'vinci-perruches',
        pet: 'bird',
        brand: 'Vinci',
        name: 'Mélange Perruches',
        meta: 'Graines · Vitamine C, calcium',
        price: null,
        image: 'images/vinci-perruches.jpg'
    },
    {
        id: 'vinci-calopsittes',
        pet: 'bird',
        brand: 'Vinci',
        name: 'Mélange Calopsittes & Perruches ondulées',
        meta: 'Graines avec tournesol',
        price: null,
        image: 'images/vinci-calopsittes.jpg'
    },
    {
        id: 'vinci-canaris',
        pet: 'bird',
        brand: 'Vinci',
        name: 'Mélange Canaris',
        meta: 'Canaris & oiseaux chanteurs · Oméga 3',
        price: null,
        image: 'images/vinci-canaris.jpg'
    },

    // ---------------- RODENTS ----------------
    {
        id: 'versele-muesli',
        pet: 'rodent',
        brand: 'Versele-Laga',
        name: 'Muesli pour rongeurs',
        meta: 'Lapins, cochons d\'Inde, hamsters',
        price: null,
        image: null,
        icon: 'grass'
    },
    {
        id: 'hamster-cage',
        pet: 'rodent',
        brand: 'Accessoire',
        name: 'Cage pour hamster',
        meta: 'Disponible en magasin',
        price: null,
        image: null,
        icon: 'house'
    },

    // ---------------- LIVESTOCK (أعلاف للمواشي) ----------------
    {
        id: 'alf-sahel-orange',
        pet: 'livestock',
        brand: 'Alf Sahel',
        name: 'Aliment composé – étiquette orange',
        meta: 'Sac 50 kg · علف الساحل',
        price: null,
        image: 'images/alf-sahel-orange.jpg',
        badge: 'Best seller'
    },
    {
        id: 'alf-sahel-jaune',
        pet: 'livestock',
        brand: 'Alf Sahel',
        name: 'Aliment composé – étiquette jaune',
        meta: 'Sac 50 kg · علف الساحل',
        price: null,
        image: 'images/alf-sahel-jaune.jpg'
    },
    {
        id: 'alf-sahel-rouge',
        pet: 'livestock',
        brand: 'Alf Sahel',
        name: 'Aliment composé – étiquette rouge',
        meta: 'Sac 50 kg · علف الساحل',
        price: null,
        image: 'images/alf-sahel-rouge.jpg'
    },
    {
        id: 'chaair-50kg',
        pet: 'livestock',
        brand: 'Moulins Ait Melloul',
        name: 'Orge – شعير',
        meta: 'Sac 50 kg · مطاحن آيت ملول',
        price: null,
        image: 'images/chaair-50kg.jpg'
    },
    {
        id: 'nkhala-40kg',
        pet: 'livestock',
        brand: 'Moulins Ait Melloul',
        name: 'Son de blé – نخالة',
        meta: 'Sac 40 kg · مطاحن آيت ملول',
        price: null,
        image: 'images/nkhala-40kg.jpg'
    },

    // ---------------- PLANTS (نباتات) ----------------
    {
        id: 'plants',
        pet: 'plants',
        brand: 'Plantes',
        name: "Plantes d'intérieur et d'extérieur",
        meta: 'نباتات داخلية وخارجية',
        price: null,
        image: null,
        icon: 'potted_plant'
    }
];

const PET_SECTIONS = [
    { pet: 'dog',    title: 'Chiens',   emoji: '🐶', bg: ['bg-dog-1', 'bg-dog-2', 'bg-dog-3'] },
    { pet: 'cat',    title: 'Chats',    emoji: '🐱', bg: ['bg-cat-1', 'bg-cat-2', 'bg-cat-3'] },
    { pet: 'bird',   title: 'Oiseaux',  emoji: '🦜', bg: ['bg-dog-3', 'bg-cat-3', 'bg-cat-1'] },
    { pet: 'rodent', title: 'Rongeurs', emoji: '🐹', bg: ['bg-cat-2', 'bg-dog-2', 'bg-dog-1'] },
    { pet: 'livestock', title: 'Bétail', emoji: '🐑', bg: ['bg-dog-1', 'bg-cat-1'] },
    { pet: 'plants', title: 'Plantes', emoji: '🪴', bg: ['bg-dog-3', 'bg-cat-2'] }
];

// Produits li kaybanou f l page lwla ("Les incontournables") – 7tt l id dyalhom hna
const FEATURED = [
    'mera-pure-sensitive',
    'reflex-plus-sterilised',
    'plaisir-pack',
    'harnais-chat',
    'nrj-gold',
    'alf-sahel-orange',
    'vinci-agapornis'
];