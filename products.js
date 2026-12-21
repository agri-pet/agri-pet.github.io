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
        id: 'fine-dog-food-adult',
        pet: 'dog',
        brand: 'Fine Dog',
        name: 'Fine Dog Food Adult',
        meta: 'Adult · Croquettes',
        price: null,
        image: null,
        icon: 'restaurant'
    },
    {
        id: 'pet-delicia-dog',
        pet: 'dog',
        brand: 'Pet Delicia',
        name: 'Caçarolinha – Viande (pâtée)',
        meta: 'Pâtée naturelle · Adult',
        price: null,
        image: null,
        icon: 'soup_kitchen'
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
        id: 'hills-science-diet-cat',
        pet: 'cat',
        brand: "Hill's",
        name: 'Science Diet – Chat adulte',
        meta: 'Adult · Croquettes',
        price: null,
        image: null,
        icon: 'health_and_safety'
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
        id: 'livestock-feed',
        pet: 'livestock',
        brand: 'Aliments',
        name: 'Aliments pour bétail – أعلاف للمواشي',
        meta: 'Moutons, chèvres, vaches, volailles',
        price: null,
        image: null,
        icon: 'agriculture'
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
    { pet: 'bird',   title: 'Oiseaux',  emoji: '🐦', bg: ['bg-dog-3', 'bg-cat-3', 'bg-cat-1'] },
    { pet: 'rodent', title: 'Rongeurs', emoji: '🐹', bg: ['bg-cat-2', 'bg-dog-2', 'bg-dog-1'] },
    { pet: 'livestock', title: 'Bétail', emoji: '🐑', bg: ['bg-dog-1', 'bg-cat-1'] },
    { pet: 'plants', title: 'Plantes', emoji: '🪴', bg: ['bg-dog-3', 'bg-cat-2'] }
];
