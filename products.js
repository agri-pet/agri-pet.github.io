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
    {
        id: 'rc-mini-adult',
        pet: 'dog',
        brand: 'Royal Canin',
        name: 'Mini Adult',
        meta: 'Petits chiens · 1 à 10 kg',
        price: null,
        image: 'images/rc-mini-adult.jpg',
        badge: 'Best seller'
    },
    {
        id: 'rc-medium-adult',
        pet: 'dog',
        brand: 'Royal Canin',
        name: 'Medium Adult',
        meta: 'Chiens moyens · 11 à 25 kg',
        price: null,
        image: 'images/rc-medium-adult.jpg',
        badge: null
    },
    {
        id: 'rc-maxi-adult',
        pet: 'dog',
        brand: 'Royal Canin',
        name: 'Maxi Adult',
        meta: 'Grands chiens · 26 à 44 kg',
        price: null,
        image: 'images/rc-maxi-adult.jpg',
        badge: null
    },
    {
        id: 'rc-mini-puppy',
        pet: 'dog',
        brand: 'Royal Canin',
        name: 'Mini Puppy',
        meta: 'Chiot de petite race',
        price: null,
        image: 'images/rc-mini-puppy.jpg',
        badge: null
    },
    {
        id: 'rc-maxi-puppy',
        pet: 'dog',
        brand: 'Royal Canin',
        name: 'Maxi Puppy',
        meta: 'Chiot de grande race',
        price: null,
        image: 'images/rc-maxi-puppy.jpg',
        badge: null
    },
    {
        id: 'pd-adult-boeuf',
        pet: 'dog',
        brand: 'Pedigree',
        name: 'Adult – Bœuf & légumes',
        meta: 'Croquettes · Professional Nutrition',
        price: null,
        image: 'images/pd-adult-boeuf.jpg',
        badge: null
    },
    {
        id: 'pd-junior',
        pet: 'dog',
        brand: 'Pedigree',
        name: 'Junior – Volaille & légumes',
        meta: 'Chiot · Croquettes',
        price: null,
        image: 'images/pd-junior.jpg',
        badge: null
    },
    {
        id: 'pd-mini',
        pet: 'dog',
        brand: 'Pedigree',
        name: 'Mini Adult – Volaille & légumes',
        meta: 'Petits chiens · Croquettes',
        price: null,
        image: 'images/pd-mini.jpg',
        badge: null
    },
    {
        id: 'pd-dentastix',
        pet: 'dog',
        brand: 'Pedigree',
        name: 'Dentastix',
        meta: 'Friandise · Hygiène dentaire',
        price: null,
        image: 'images/pd-dentastix.jpg',
        badge: null
    },
    {
        id: 'pd-rodeo',
        pet: 'dog',
        brand: 'Pedigree',
        name: 'Rodeo – Bœuf',
        meta: 'Friandise à mâcher',
        price: null,
        image: 'images/pd-rodeo.jpg',
        badge: null
    },
    {
        id: 'pp-medium-adult',
        pet: 'dog',
        brand: 'Purina Pro Plan',
        name: 'Medium Adult – Poulet',
        meta: 'Chiens moyens · Croquettes',
        price: null,
        image: 'images/pp-medium-adult.jpg',
        badge: 'New'
    },
    {
        id: 'pp-large-puppy',
        pet: 'dog',
        brand: 'Purina Pro Plan',
        name: 'Large Athletic Puppy – Poulet',
        meta: 'Chiot de grande race',
        price: null,
        image: 'images/pp-large-puppy.jpg',
        badge: null
    },
    {
        id: 'fk-chien-active',
        pet: 'dog',
        brand: 'Friskies',
        name: 'Active – Bœuf',
        meta: 'Chien actif · 3 kg',
        price: null,
        image: 'images/fk-chien-active.jpg',
        badge: null
    },
    {
        id: 'fk-chien-junior',
        pet: 'dog',
        brand: 'Friskies',
        name: 'Junior – Poulet',
        meta: 'Chiot · 3 kg',
        price: null,
        image: 'images/fk-chien-junior.jpg',
        badge: null
    },
    {
        id: 'fk-chien-mini',
        pet: 'dog',
        brand: 'Friskies',
        name: 'Mini Menu – Poulet',
        meta: 'Petits chiens · 1,5 kg',
        price: null,
        image: 'images/fk-chien-mini.jpg',
        badge: null
    },
    {
        id: 'fp-laisse-ergo',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Laisse Ergocomfort',
        meta: 'Poignée confortable',
        price: null,
        image: 'images/fp-laisse-ergo.jpg',
        badge: null
    },
    {
        id: 'fp-laisse-amigo',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Laisse enrouleur Amigo',
        meta: 'Laisse rétractable',
        price: null,
        image: 'images/fp-laisse-amigo.jpg',
        badge: 'New'
    },
    {
        id: 'fp-collier-daytona',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Collier Daytona',
        meta: 'Plusieurs tailles',
        price: null,
        image: 'images/fp-collier-daytona.jpg',
        badge: null
    },
    {
        id: 'fp-coussin-relax',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Coussin Relax',
        meta: 'Pour chiens et chats',
        price: null,
        image: 'images/fp-coussin-relax.jpg',
        badge: null
    },
    {
        id: 'fp-duo-feed',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Gamelle double Duo Feed',
        meta: 'Eau + croquettes · Inox',
        price: null,
        image: 'images/fp-duo-feed.jpg',
        badge: null
    },
    {
        id: 'fp-pull-max',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Anneau Pull Max',
        meta: 'Jouet à tirer',
        price: null,
        image: 'images/fp-pull-max.jpg',
        badge: null
    },
    {
        id: 'fp-smile-bone',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Os Smile Bone',
        meta: 'Jouet à mâcher',
        price: null,
        image: 'images/fp-smile-bone.jpg',
        badge: null
    },
    {
        id: 'fp-brosse',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Brosse double face',
        meta: 'Toilettage chiens & chats',
        price: null,
        image: 'images/fp-brosse.jpg',
        badge: null
    },
    {
        id: 'fp-harnais-agila',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Harnais Agila Reflex',
        meta: 'Réfléchissant · Rembourré',
        price: null,
        image: 'images/fp-harnais-agila.jpg',
        badge: 'Best seller'
    },
    {
        id: 'fp-harnais-ergo',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Harnais Ergocomfort',
        meta: 'Confortable · Plusieurs tailles',
        price: null,
        image: 'images/fp-harnais-ergo.jpg',
        badge: null
    },
    {
        id: 'fp-laisse-club',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Laisse Club Colours',
        meta: 'Nylon · Plusieurs couleurs',
        price: null,
        image: 'images/fp-laisse-club.jpg',
        badge: null
    },
    {
        id: 'fp-laisse-twist',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Laisse Twist',
        meta: 'Corde tressée · Solide',
        price: null,
        image: 'images/fp-laisse-twist.jpg',
        badge: null
    },
    {
        id: 'fp-museliere',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Muselière en filet',
        meta: 'Ajustable',
        price: null,
        image: 'images/fp-museliere.jpg',
        badge: null
    },
    {
        id: 'fp-niche-clicko',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Niche en bois Clicko',
        meta: 'Pour l’extérieur',
        price: null,
        image: 'images/fp-niche-clicko.jpg',
        badge: 'New'
    },
    {
        id: 'fp-cage-doginn',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Cage pliante Dog-Inn',
        meta: 'Maison & voiture',
        price: null,
        image: 'images/fp-cage-doginn.jpg',
        badge: null
    },
    {
        id: 'fp-caisse-clipper',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Caisse de transport Clipper',
        meta: 'Chiens moyens et grands',
        price: null,
        image: 'images/fp-caisse-clipper.jpg',
        badge: null
    },
    {
        id: 'fp-panier-dandy',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Panier Dandy',
        meta: 'Coussin amovible',
        price: null,
        image: 'images/fp-panier-dandy.jpg',
        badge: null
    },
    {
        id: 'fp-lit-cuddly',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Lit Cuddly',
        meta: 'Ultra doux · Rond',
        price: null,
        image: 'images/fp-lit-cuddly.jpg',
        badge: null
    },
    {
        id: 'fp-coussin-polo',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Coussin Polo',
        meta: 'Imperméable · Lavable',
        price: null,
        image: 'images/fp-coussin-polo.jpg',
        badge: null
    },
    {
        id: 'fp-tapis-jolly',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Tapis Jolly',
        meta: 'Pour cage ou voiture',
        price: null,
        image: 'images/fp-tapis-jolly.jpg',
        badge: null
    },
    {
        id: 'fp-gourde',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Gourde de promenade',
        meta: 'Eau pour la balade',
        price: null,
        image: 'images/fp-gourde.jpg',
        badge: null
    },
    {
        id: 'fp-lanceur-balle',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Lanceur de balle',
        meta: 'Avec 2 balles',
        price: null,
        image: 'images/fp-lanceur-balle.jpg',
        badge: null
    },
    {
        id: 'fp-balles-friandises',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Balles à friandises',
        meta: 'Jouet + hygiène dentaire',
        price: null,
        image: 'images/fp-balles-friandises.jpg',
        badge: 'New'
    },
    {
        id: 'fp-coupe-ongles',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Coupe-ongles',
        meta: 'Chiens & chats',
        price: null,
        image: 'images/fp-coupe-ongles.jpg',
        badge: null
    },
    {
        id: 'fp-sachets-crottes',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Sachets à crottes',
        meta: 'Rouleaux de recharge',
        price: null,
        image: 'images/fp-sachets-crottes.jpg',
        badge: null
    },
    {
        id: 'fp-alezes-genico',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Alèses Genico',
        meta: 'Éducation du chiot · Lot de 10',
        price: null,
        image: 'images/fp-alezes-genico.jpg',
        badge: null
    },
    {
        id: 'fp-impermeable',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Imperméable pour chien',
        meta: 'Contre la pluie',
        price: null,
        image: 'images/fp-impermeable.jpg',
        badge: null
    },
    {
        id: 'fp-manteau-sailor',
        pet: 'dog',
        brand: 'Ferplast',
        name: 'Manteau Sailor',
        meta: 'Chaud pour l’hiver',
        price: null,
        image: 'images/fp-manteau-sailor.jpg',
        badge: null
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
    {
        id: 'rc-kitten',
        pet: 'cat',
        brand: 'Royal Canin',
        name: 'Kitten',
        meta: 'Chaton · 4 à 12 mois',
        price: null,
        image: 'images/rc-kitten.jpg',
        badge: 'Best seller'
    },
    {
        id: 'rc-sterilised-37',
        pet: 'cat',
        brand: 'Royal Canin',
        name: 'Sterilised 37',
        meta: 'Chat stérilisé · 1 à 7 ans',
        price: null,
        image: 'images/rc-sterilised-37.jpg',
        badge: 'Best seller'
    },
    {
        id: 'rc-indoor-27',
        pet: 'cat',
        brand: 'Royal Canin',
        name: 'Indoor 27',
        meta: 'Chat d\'intérieur',
        price: null,
        image: 'images/rc-indoor-27.jpg',
        badge: null
    },
    {
        id: 'rc-hairball',
        pet: 'cat',
        brand: 'Royal Canin',
        name: 'Hairball Care',
        meta: 'Anti boules de poils',
        price: null,
        image: 'images/rc-hairball.jpg',
        badge: null
    },
    {
        id: 'rc-kitten-mousse',
        pet: 'cat',
        brand: 'Royal Canin',
        name: 'Kitten – Mousse',
        meta: 'Sachet fraîcheur · 85 g',
        price: null,
        image: 'images/rc-kitten-mousse.jpg',
        badge: null
    },
    {
        id: 'wk-saumon-steril',
        pet: 'cat',
        brand: 'Whiskas',
        name: 'Stérilisé – Saumon',
        meta: 'Croquettes · 1,4 kg',
        price: null,
        image: 'images/wk-saumon-steril.jpg',
        badge: null
    },
    {
        id: 'wk-junior',
        pet: 'cat',
        brand: 'Whiskas',
        name: 'Junior – Poulet',
        meta: 'Chaton · 1,4 kg',
        price: null,
        image: 'images/wk-junior.jpg',
        badge: null
    },
    {
        id: 'pp-kitten',
        pet: 'cat',
        brand: 'Purina Pro Plan',
        name: 'Kitten – Poulet',
        meta: 'Chaton · Croquettes',
        price: null,
        image: 'images/pp-kitten.jpg',
        badge: 'New'
    },
    {
        id: 'pp-liveclear',
        pet: 'cat',
        brand: 'Purina Pro Plan',
        name: 'LiveClear Sterilised – Saumon',
        meta: 'Chat stérilisé · Anti-allergènes',
        price: null,
        image: 'images/pp-liveclear.jpg',
        badge: null
    },
    {
        id: 'po-one-sterilise',
        pet: 'cat',
        brand: 'Purina ONE',
        name: 'Stérilisé – Poulet',
        meta: 'Chat d\'intérieur · 1,5 kg',
        price: null,
        image: 'images/po-one-sterilise.jpg',
        badge: null
    },
    {
        id: 'cc-sterilise',
        pet: 'cat',
        brand: 'Purina Cat Chow',
        name: 'Sterilised – Dinde',
        meta: 'Chat stérilisé · Croquettes',
        price: null,
        image: 'images/cc-sterilise.jpg',
        badge: null
    },
    {
        id: 'fk-chat-boeuf',
        pet: 'cat',
        brand: 'Friskies',
        name: 'Adulte – Bœuf & poulet',
        meta: 'Croquettes · 1,5 kg',
        price: null,
        image: 'images/fk-chat-boeuf.jpg',
        badge: 'Best seller'
    },
    {
        id: 'fk-chat-lapin',
        pet: 'cat',
        brand: 'Friskies',
        name: 'Adulte – Lapin & poulet',
        meta: 'Croquettes · 1,5 kg',
        price: null,
        image: 'images/fk-chat-lapin.jpg',
        badge: null
    },
    {
        id: 'fk-chat-sterilise',
        pet: 'cat',
        brand: 'Friskies',
        name: 'Stérilisé – Poulet & dinde',
        meta: 'Croquettes · 1,5 kg',
        price: null,
        image: 'images/fk-chat-sterilise.jpg',
        badge: null
    },
    {
        id: 'fx-delices',
        pet: 'cat',
        brand: 'Felix',
        name: 'Délices tranchés',
        meta: 'Sachets fraîcheur · Multipack',
        price: null,
        image: 'images/fx-delices.jpg',
        badge: null
    },
    {
        id: 'fp-prima-cabrio',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Maison de toilette Prima Cabrio',
        meta: 'Bac à litière fermé',
        price: null,
        image: 'images/fp-prima-cabrio.jpg',
        badge: null
    },
    {
        id: 'fp-sahara',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Maison de toilette Sahara',
        meta: 'Bac à litière + pelle',
        price: null,
        image: 'images/fp-sahara.jpg',
        badge: 'New'
    },
    {
        id: 'fp-atlas',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Caisse de transport Atlas',
        meta: 'Chats & petits chiens',
        price: null,
        image: 'images/fp-atlas.jpg',
        badge: null
    },
    {
        id: 'fp-fontaine-vega',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Fontaine à eau Vega',
        meta: 'Eau fraîche et filtrée',
        price: null,
        image: 'images/fp-fontaine-vega.jpg',
        badge: 'New'
    },
    {
        id: 'fp-arbre-chat',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Griffoir en carton',
        meta: 'Protège vos meubles',
        price: null,
        image: 'images/fp-arbre-chat.jpg',
        badge: null
    },
    {
        id: 'fp-gamelle-orion',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Gamelle inox Orion',
        meta: 'Chats & petits chiens',
        price: null,
        image: 'images/fp-gamelle-orion.jpg',
        badge: null
    },
    {
        id: 'fp-griffoir-poteau',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Griffoir poteau en sisal',
        meta: 'Avec pompon suspendu',
        price: null,
        image: 'images/fp-griffoir-poteau.jpg',
        badge: 'Best seller'
    },
    {
        id: 'fp-griffoir-souris',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Griffoir Souris',
        meta: 'Griffoir + jouet',
        price: null,
        image: 'images/fp-griffoir-souris.jpg',
        badge: null
    },
    {
        id: 'fp-griffoirs-suspendus',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Griffoirs à suspendre',
        meta: 'Se fixent à la porte',
        price: null,
        image: 'images/fp-griffoirs-suspendus.jpg',
        badge: null
    },
    {
        id: 'fp-canne-chat',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Canne à pêche à plumes',
        meta: 'Jouet interactif',
        price: null,
        image: 'images/fp-canne-chat.jpg',
        badge: null
    },
    {
        id: 'fp-souris-chat',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Souris à plumes',
        meta: 'Lot de 2 · Jouet',
        price: null,
        image: 'images/fp-souris-chat.jpg',
        badge: null
    },
    {
        id: 'fp-tornado',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Jouet Tornado',
        meta: 'Circuit à balle + plume',
        price: null,
        image: 'images/fp-tornado.jpg',
        badge: 'New'
    },
    {
        id: 'fp-turbine',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Circuit Turbine',
        meta: 'Jeu d’éveil pour chat',
        price: null,
        image: 'images/fp-turbine.jpg',
        badge: null
    },
    {
        id: 'fp-lit-queen',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Lit Queen',
        meta: 'Lit douillet pour chat',
        price: null,
        image: 'images/fp-lit-queen.jpg',
        badge: 'New'
    },
    {
        id: 'fp-panier-etoile',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Panier Étoile',
        meta: 'Panier rembourré',
        price: null,
        image: 'images/fp-panier-etoile.jpg',
        badge: null
    },
    {
        id: 'fp-brosse-chat',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Brosse à picots',
        meta: 'Retire les poils morts',
        price: null,
        image: 'images/fp-brosse-chat.jpg',
        badge: null
    },
    {
        id: 'fp-peigne-chat',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Peigne Premium',
        meta: 'Démêle sans tirer',
        price: null,
        image: 'images/fp-peigne-chat.jpg',
        badge: null
    },
    {
        id: 'fp-maxi-bella',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Maison de toilette Maxi Bella',
        meta: 'Grand bac fermé avec filtre',
        price: null,
        image: 'images/fp-maxi-bella.jpg',
        badge: null
    },
    {
        id: 'fp-pelle-litiere',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Pelle à litière',
        meta: 'Solide et pratique',
        price: null,
        image: 'images/fp-pelle-litiere.jpg',
        badge: null
    },
    {
        id: 'fp-tapis-litiere',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Tapis de litière Tapix',
        meta: 'Garde la litière dans le bac',
        price: null,
        image: 'images/fp-tapis-litiere.jpg',
        badge: null
    },
    {
        id: 'fp-distributeur-zenith',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Distributeur de croquettes Zenith',
        meta: 'Réserve de nourriture',
        price: null,
        image: 'images/fp-distributeur-zenith.jpg',
        badge: null
    },
    {
        id: 'fp-gamelle-venere',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Gamelle Venere',
        meta: 'Céramique · Motif chat',
        price: null,
        image: 'images/fp-gamelle-venere.jpg',
        badge: null
    },
    {
        id: 'fp-collier-chat',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Collier chat avec grelot',
        meta: 'Élastique de sécurité',
        price: null,
        image: 'images/fp-collier-chat.jpg',
        badge: null
    },
    {
        id: 'fp-sac-safari',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Sac de transport Safari',
        meta: 'Porté épaule',
        price: null,
        image: 'images/fp-sac-safari.jpg',
        badge: null
    },
    {
        id: 'fp-sac-milu',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Sac de transport Milù',
        meta: 'Chats & petits chiens',
        price: null,
        image: 'images/fp-sac-milu.jpg',
        badge: null
    },
    {
        id: 'fp-tunnel-chat',
        pet: 'cat',
        brand: 'Ferplast',
        name: 'Tunnel de jeu',
        meta: 'Pliable · Camouflage',
        price: null,
        image: 'images/fp-tunnel-chat.jpg',
        badge: null
    },

    // ---------------- BIRDS ----------------
    {
        id: 'nutribird-a21',
        pet: 'bird',
        brand: 'Versele-Laga',
        name: 'NutriBird A21 – Élevage à la main',
        meta: 'Pâtée pour oisillons',
        price: null,
        image: 'images/nutribird-a21.jpg',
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
    {
        id: 'fp-cage-piano',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Cage Piano',
        meta: 'Canaris, perruches, inséparables',
        price: null,
        image: 'images/fp-cage-piano.jpg',
        badge: 'New'
    },
    {
        id: 'fp-cage-viola',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Cage Viola',
        meta: 'Petits oiseaux',
        price: null,
        image: 'images/fp-cage-viola.jpg',
        badge: null
    },
    {
        id: 'vl-prestige-canaris',
        pet: 'bird',
        brand: 'Versele-Laga',
        name: 'Prestige Canaris',
        meta: 'Mélange de graines',
        price: null,
        image: 'images/vl-prestige-canaris.jpg',
        badge: 'Best seller'
    },
    {
        id: 'vl-prestige-perruches',
        pet: 'bird',
        brand: 'Versele-Laga',
        name: 'Prestige Perruches',
        meta: 'Mélange de graines',
        price: null,
        image: 'images/vl-prestige-perruches.jpg',
        badge: null
    },
    {
        id: 'vl-prestige-exotiques',
        pet: 'bird',
        brand: 'Versele-Laga',
        name: 'Prestige Premium Oiseaux exotiques',
        meta: 'Mandarins, becs d’argent…',
        price: null,
        image: 'images/vl-prestige-exotiques.jpg',
        badge: null
    },
    {
        id: 'vl-omni-vit',
        pet: 'bird',
        brand: 'Oropharma',
        name: 'Omni-Vit',
        meta: 'Vitamines · Forme & élevage',
        price: null,
        image: 'images/vl-omni-vit.jpg',
        badge: null
    },
    {
        id: 'fp-cage-nota',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Volière Nota',
        meta: 'Grande cage sur roulettes',
        price: null,
        image: 'images/fp-cage-nota.jpg',
        badge: null
    },
    {
        id: 'fp-mangeoire-oiseau',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Mangeoire universelle',
        meta: 'Graines toujours propres',
        price: null,
        image: 'images/fp-mangeoire-oiseau.jpg',
        badge: null
    },
    {
        id: 'fp-abreuvoir-oiseau',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Abreuvoir',
        meta: 'Eau propre pour la cage',
        price: null,
        image: 'images/fp-abreuvoir-oiseau.jpg',
        badge: null
    },
    {
        id: 'fp-baignoire',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Baignoire Trevi',
        meta: 'Se fixe sur la cage',
        price: null,
        image: 'images/fp-baignoire.jpg',
        badge: null
    },
    {
        id: 'fp-perchoir',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Perchoirs en bois',
        meta: 'Naturels · Lot',
        price: null,
        image: 'images/fp-perchoir.jpg',
        badge: null
    },
    {
        id: 'fp-nid',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Fibres pour nid',
        meta: 'Pour la reproduction',
        price: null,
        image: 'images/fp-nid.jpg',
        badge: null
    },

    {
        id: 'fp-cage-rekord',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Cage Rekord',
        meta: 'Canaris & perruches · Équipée',
        price: null,
        image: 'images/fp-cage-rekord.jpg',
        badge: 'Best seller'
    },
    {
        id: 'fp-cage-ibiza',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Cage Ibiza',
        meta: 'Toit arrondi · Équipée',
        price: null,
        image: 'images/fp-cage-ibiza.jpg',
        badge: null
    },
    {
        id: 'fp-cage-canto',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Cage Canto',
        meta: 'Large · Pour couple d’oiseaux',
        price: null,
        image: 'images/fp-cage-canto.jpg',
        badge: null
    },
    {
        id: 'fp-cage-planeta',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Volière Planeta',
        meta: 'Sur pied avec roulettes',
        price: null,
        image: 'images/fp-cage-planeta.jpg',
        badge: 'New'
    },
    {
        id: 'fp-cage-max',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Cage ronde Max',
        meta: 'Décorative · Sur pied',
        price: null,
        image: 'images/fp-cage-max.jpg',
        badge: null
    },
    {
        id: 'fp-housse-cage',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Housse de cage',
        meta: 'Pour la nuit et le calme',
        price: null,
        image: 'images/fp-housse-cage.jpg',
        badge: null
    },
    {
        id: 'fp-nid-bois',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Nid en bois',
        meta: 'Perruches & inséparables',
        price: null,
        image: 'images/fp-nid-bois.jpg',
        badge: null
    },
    {
        id: 'fp-nid-mirto',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Nid Mirto',
        meta: 'Plastique · Se fixe à la cage',
        price: null,
        image: 'images/fp-nid-mirto.jpg',
        badge: null
    },
    {
        id: 'fp-nid-osier',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Nid en osier fermé',
        meta: 'Petits oiseaux exotiques',
        price: null,
        image: 'images/fp-nid-osier.jpg',
        badge: null
    },
    {
        id: 'fp-nid-panier',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Nid panier en osier',
        meta: 'Canaris',
        price: null,
        image: 'images/fp-nid-panier.jpg',
        badge: null
    },
    {
        id: 'fp-mangeoire-brava',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Mangeoire Brava',
        meta: 'Trémie · Graines protégées',
        price: null,
        image: 'images/fp-mangeoire-brava.jpg',
        badge: null
    },
    {
        id: 'fp-mangeoire-angle',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Mangeoire d’angle',
        meta: 'Se fixe à la cage',
        price: null,
        image: 'images/fp-mangeoire-angle.jpg',
        badge: null
    },
    {
        id: 'fp-mangeoire-godet',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Mangeoire godet',
        meta: 'Graines, pâtée ou eau',
        price: null,
        image: 'images/fp-mangeoire-godet.jpg',
        badge: null
    },
    {
        id: 'fp-distributeur-oiseau',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Distributeur eau / graines',
        meta: 'Grande réserve',
        price: null,
        image: 'images/fp-distributeur-oiseau.jpg',
        badge: null
    },
    {
        id: 'fp-baignoire-rio',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Baignoire Rio',
        meta: 'Anti-éclaboussures',
        price: null,
        image: 'images/fp-baignoire-rio.jpg',
        badge: null
    },
    {
        id: 'fp-perchoir-angle',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Perchoir d’angle',
        meta: 'Universel',
        price: null,
        image: 'images/fp-perchoir-angle.jpg',
        badge: null
    },
    {
        id: 'fp-perchoir-corde',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Perchoir en corde',
        meta: 'Flexible · Coloré',
        price: null,
        image: 'images/fp-perchoir-corde.jpg',
        badge: null
    },
    {
        id: 'fp-echelle-oiseau',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Échelle en bois',
        meta: 'Jeu pour la cage',
        price: null,
        image: 'images/fp-echelle-oiseau.jpg',
        badge: null
    },
    {
        id: 'fp-balancoire-oiseau',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Balançoire',
        meta: 'Bois et perles colorées',
        price: null,
        image: 'images/fp-balancoire-oiseau.jpg',
        badge: null
    },
    {
        id: 'fp-miroir-oiseau',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Miroir cœur avec clochette',
        meta: 'Jouet perruches',
        price: null,
        image: 'images/fp-miroir-oiseau.jpg',
        badge: 'New'
    },
    {
        id: 'fp-jouet-perles',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Jouet à perles',
        meta: 'Bois coloré + clochette',
        price: null,
        image: 'images/fp-jouet-perles.jpg',
        badge: null
    },
    {
        id: 'fp-jouet-perchoir',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Perchoir suspendu',
        meta: 'Avec clochettes',
        price: null,
        image: 'images/fp-jouet-perchoir.jpg',
        badge: null
    },
    {
        id: 'fp-jouet-cloche',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Jouet suspendu',
        meta: 'Perles + clochettes',
        price: null,
        image: 'images/fp-jouet-cloche.jpg',
        badge: null
    },
    {
        id: 'fp-os-seiche',
        pet: 'bird',
        brand: 'Ferplast',
        name: 'Os de seiche',
        meta: 'Calcium · Avec support',
        price: null,
        image: 'images/fp-os-seiche.jpg',
        badge: null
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
        id: 'fp-hamster-duna',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Cage Duna Hamster',
        meta: 'Cage tout équipée',
        price: null,
        image: 'images/fp-hamster-duna.jpg',
        badge: 'New'
    },
    {
        id: 'fp-hamster-criceti',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Cage Criceti',
        meta: 'Hamsters',
        price: null,
        image: 'images/fp-hamster-criceti.jpg',
        badge: null
    },
    {
        id: 'fp-roue-silea',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Roue Silea',
        meta: 'Roue d\'exercice',
        price: null,
        image: 'images/fp-roue-silea.jpg',
        badge: null
    },
    {
        id: 'vl-nature-hamster',
        pet: 'rodent',
        brand: 'Versele-Laga',
        name: 'Nature Hamster',
        meta: 'Aliment complet hamster',
        price: null,
        image: 'images/vl-nature-hamster.jpg',
        badge: 'Best seller'
    },
    {
        id: 'vl-cuni-adult',
        pet: 'rodent',
        brand: 'Versele-Laga',
        name: 'Complete Cuni Adult',
        meta: 'Lapin nain · Granulés',
        price: null,
        image: 'images/vl-cuni-adult.jpg',
        badge: null
    },
    {
        id: 'vl-cavia',
        pet: 'rodent',
        brand: 'Versele-Laga',
        name: 'Complete Cavia',
        meta: 'Cochon d’Inde · Granulés',
        price: null,
        image: 'images/vl-cavia.jpg',
        badge: null
    },
    {
        id: 'fp-hamster-multipla',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Cage Multipla Hamster',
        meta: 'Grande cage à étage',
        price: null,
        image: 'images/fp-hamster-multipla.jpg',
        badge: 'New'
    },
    {
        id: 'fp-cage-lapin',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Cage Rabbit 120',
        meta: 'Lapins & cochons d’Inde',
        price: null,
        image: 'images/fp-cage-lapin.jpg',
        badge: null
    },
    {
        id: 'fp-maison-arcade',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Maison en bois Arcade',
        meta: 'Abri pour hamster',
        price: null,
        image: 'images/fp-maison-arcade.jpg',
        badge: null
    },
    {
        id: 'fp-biberon-sippy',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Biberon Sippy',
        meta: 'Abreuvoir anti-fuite',
        price: null,
        image: 'images/fp-biberon-sippy.jpg',
        badge: null
    },
    {
        id: 'fp-gamelle-gela',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Gamelle Gela',
        meta: 'Anti-renversement',
        price: null,
        image: 'images/fp-gamelle-gela.jpg',
        badge: null
    },
    {
        id: 'fp-tunnel',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Tunnel coudé',
        meta: 'Jeu pour hamster',
        price: null,
        image: 'images/fp-tunnel.jpg',
        badge: null
    },
    {
        id: 'fp-boule-baloon',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Boule d’exercice Baloon',
        meta: 'Balade en sécurité',
        price: null,
        image: 'images/fp-boule-baloon.jpg',
        badge: null
    },

    {
        id: 'fp-hamster-duo',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Cage Hamster Duo',
        meta: 'À étage · Tout équipée',
        price: null,
        image: 'images/fp-hamster-duo.jpg',
        badge: 'Best seller'
    },
    {
        id: 'fp-criceti-9',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Cage Criceti 9',
        meta: 'Petite cage équipée',
        price: null,
        image: 'images/fp-criceti-9.jpg',
        badge: null
    },
    {
        id: 'fp-cage-milos',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Cage Milos',
        meta: 'Hamsters & souris',
        price: null,
        image: 'images/fp-cage-milos.jpg',
        badge: null
    },
    {
        id: 'fp-circus-fun',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Cage Circus Fun',
        meta: 'Cage ludique pour enfants',
        price: null,
        image: 'images/fp-circus-fun.jpg',
        badge: 'New'
    },
    {
        id: 'fp-hamsterville',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Cage Hamsterville',
        meta: 'Bois · Grand espace',
        price: null,
        image: 'images/fp-hamsterville.jpg',
        badge: null
    },
    {
        id: 'fp-cage-furat',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Cage Furat',
        meta: 'Rats & furets · À étages',
        price: null,
        image: 'images/fp-cage-furat.jpg',
        badge: null
    },
    {
        id: 'fp-enclos-freerun',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Enclos Freerun',
        meta: 'Parc pliable · Lapins & cochons d’Inde',
        price: null,
        image: 'images/fp-enclos-freerun.jpg',
        badge: null
    },
    {
        id: 'fp-transport-aladino',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Transport Aladino',
        meta: 'Petite caisse de transport',
        price: null,
        image: 'images/fp-transport-aladino.jpg',
        badge: null
    },
    {
        id: 'fp-maison-mirto',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Maison Mirto',
        meta: 'Abri en plastique',
        price: null,
        image: 'images/fp-maison-mirto.jpg',
        badge: null
    },
    {
        id: 'fp-pont-bois',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Pont en bois',
        meta: 'Avec hamac',
        price: null,
        image: 'images/fp-pont-bois.jpg',
        badge: null
    },
    {
        id: 'fp-arche-bois',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Arche en bois',
        meta: 'Cachette & jeu',
        price: null,
        image: 'images/fp-arche-bois.jpg',
        badge: null
    },
    {
        id: 'fp-labyrinthe',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Labyrinthe en bois',
        meta: 'Jeu d’exploration',
        price: null,
        image: 'images/fp-labyrinthe.jpg',
        badge: null
    },
    {
        id: 'fp-echelle-hamster',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Échelle en bois',
        meta: 'Pour cage',
        price: null,
        image: 'images/fp-echelle-hamster.jpg',
        badge: null
    },
    {
        id: 'fp-balancoire-hamster',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Balançoire en bois',
        meta: 'Suspendue',
        price: null,
        image: 'images/fp-balancoire-hamster.jpg',
        badge: null
    },
    {
        id: 'fp-hamac',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Hamac',
        meta: 'Pour rats, furets & cochons d’Inde',
        price: null,
        image: 'images/fp-hamac.jpg',
        badge: null
    },
    {
        id: 'fp-roue-bois',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Roue en bois Arcade',
        meta: 'Silencieuse',
        price: null,
        image: 'images/fp-roue-bois.jpg',
        badge: 'New'
    },
    {
        id: 'fp-roue-classique',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Roue d’exercice',
        meta: 'Classique · Avec support',
        price: null,
        image: 'images/fp-roue-classique.jpg',
        badge: null
    },
    {
        id: 'fp-kit-tubes',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Kit de tubes',
        meta: 'Agrandit la cage',
        price: null,
        image: 'images/fp-kit-tubes.jpg',
        badge: null
    },
    {
        id: 'fp-tunnel-t',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Tunnel en T',
        meta: 'Raccord pour tubes',
        price: null,
        image: 'images/fp-tunnel-t.jpg',
        badge: null
    },
    {
        id: 'fp-biberon-drinky',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Biberon Drinky 150 ml',
        meta: 'Se fixe à la cage',
        price: null,
        image: 'images/fp-biberon-drinky.jpg',
        badge: null
    },
    {
        id: 'fp-gamelle-veggie',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Gamelle Veggie Bites',
        meta: 'Céramique · Lapins & hamsters',
        price: null,
        image: 'images/fp-gamelle-veggie.jpg',
        badge: null
    },
    {
        id: 'fp-ratelier-foin',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Râtelier à foin',
        meta: 'Bois · Abri + foin',
        price: null,
        image: 'images/fp-ratelier-foin.jpg',
        badge: null
    },
    {
        id: 'fp-batonnets-ronger',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Bâtonnets à ronger',
        meta: 'Usure des dents',
        price: null,
        image: 'images/fp-batonnets-ronger.jpg',
        badge: null
    },
    {
        id: 'fp-brosse-rongeur',
        pet: 'rodent',
        brand: 'Ferplast',
        name: 'Brosse pour rongeurs',
        meta: 'Lapins & cochons d’Inde',
        price: null,
        image: 'images/fp-brosse-rongeur.jpg',
        badge: null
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
    {
        id: 'mais-grain',
        pet: 'livestock',
        brand: 'Céréales',
        name: 'Maïs grain – ذرة',
        meta: 'Sac · Volailles & bétail',
        price: null,
        image: 'images/mais-grain.jpg',
        cover: true,
        badge: null
    },
    {
        id: 'luzerne-botte',
        pet: 'livestock',
        brand: 'Fourrage',
        name: 'Luzerne – فصة',
        meta: 'Botte · Riche en protéines',
        price: null,
        image: 'images/luzerne-botte.jpg',
        cover: true,
        badge: null
    },
    {
        id: 'paille-botte',
        pet: 'livestock',
        brand: 'Fourrage',
        name: 'Paille – تبن',
        meta: 'Botte',
        price: null,
        image: 'images/paille-botte.jpg',
        cover: true,
        badge: null
    },
    {
        id: 'tourteau-soja',
        pet: 'livestock',
        brand: 'Tourteau',
        name: 'Tourteau de soja – كسبة',
        meta: 'Sac · Complément protéiné',
        price: null,
        image: 'images/tourteau-soja.jpg',
        cover: true,
        badge: null
    },
    {
        id: 'pierre-lecher-corde',
        pet: 'livestock',
        brand: 'Minéraux',
        name: 'Pierre à lécher – حجرة الملح',
        meta: 'Avec corde · Moutons, vaches, chevaux',
        price: null,
        image: 'images/pierre-lecher-corde.jpg',
        badge: 'New'
    },
    {
        id: 'bloc-sel',
        pet: 'livestock',
        brand: 'Minéraux',
        name: 'Bloc de sel',
        meta: 'Sels minéraux naturels',
        price: null,
        image: 'images/bloc-sel.jpg',
        badge: null
    },
    {
        id: 'gaun-abreuvoir-seau',
        pet: 'livestock',
        brand: 'Gaun',
        name: 'Abreuvoir seau galvanisé',
        meta: 'Volailles · Se suspend',
        price: null,
        image: 'images/gaun-abreuvoir-seau.jpg',
        badge: null
    },
    {
        id: 'bassine-souple',
        pet: 'livestock',
        brand: 'Accessoire',
        name: 'Bassine souple – قصرية',
        meta: 'Eau ou aliment · Incassable',
        price: null,
        image: 'images/bassine-souple.jpg',
        badge: null
    },
    {
        id: 'mangeoire-basse',
        pet: 'livestock',
        brand: 'Accessoire',
        name: 'Mangeoire basse',
        meta: 'Moutons & chèvres',
        price: null,
        image: 'images/mangeoire-basse.jpg',
        badge: null
    },
    {
        id: 'seau-plastique',
        pet: 'livestock',
        brand: 'Accessoire',
        name: 'Seau 15 L – سطل',
        meta: 'Avec anse en métal',
        price: null,
        image: 'images/seau-plastique.jpg',
        badge: null
    },
    {
        id: 'pelle-grain',
        pet: 'livestock',
        brand: 'Accessoire',
        name: 'Pelle à grain',
        meta: 'Pour servir l’aliment',
        price: null,
        image: 'images/pelle-grain.jpg',
        badge: null
    },

    // ---------------- POULTRY (الدجاج) ----------------
    {
        id: 'cb-gold4-pellet',
        pet: 'poultry',
        brand: 'Versele-Laga',
        name: 'Country\'s Best Gold 4 Pellet',
        meta: 'Poules pondeuses · Granulés',
        price: null,
        image: 'images/cb-gold4-pellet.jpg',
        badge: 'Best seller'
    },
    {
        id: 'cb-gold4-mix',
        pet: 'poultry',
        brand: 'Versele-Laga',
        name: 'Country\'s Best Gold 4 Mix',
        meta: 'Poules pondeuses · Mélange de graines',
        price: null,
        image: 'images/cb-gold4-mix.jpg',
        badge: null
    },
    {
        id: 'cb-gold4-mash',
        pet: 'poultry',
        brand: 'Versele-Laga',
        name: 'Country\'s Best Gold 4 Mash',
        meta: 'Poules pondeuses · Farine',
        price: null,
        image: 'images/cb-gold4-mash.jpg',
        badge: null
    },
    {
        id: 'cb-gold1-mash',
        pet: 'poultry',
        brand: 'Versele-Laga',
        name: 'Country\'s Best Gold 1 Mash',
        meta: 'Poussins 0–10 jours · Démarrage',
        price: null,
        image: 'images/cb-gold1-mash.jpg',
        badge: null
    },
    {
        id: 'cb-gold12-crumble',
        pet: 'poultry',
        brand: 'Versele-Laga',
        name: 'Country\'s Best Gold 1&2 Crumble',
        meta: 'Poussins jusqu’à 10 semaines',
        price: null,
        image: 'images/cb-gold12-crumble.jpg',
        badge: null
    },
    {
        id: 'cb-gold2-pellet',
        pet: 'poultry',
        brand: 'Versele-Laga',
        name: 'Country\'s Best Gold 2 Pellet',
        meta: 'Croissance · Dès 11 semaines',
        price: null,
        image: 'images/cb-gold2-pellet.jpg',
        badge: null
    },
    {
        id: 'kb-vers-farine',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Vers de farine séchés',
        meta: 'Friandise riche en protéines',
        price: null,
        image: 'images/kb-vers-farine.jpg',
        badge: null
    },
    {
        id: 'kb-boule-picorage',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Boule à picorer',
        meta: 'Minéraux + occupation',
        price: null,
        image: 'images/kb-boule-picorage.jpg',
        badge: null
    },
    {
        id: 'kb-abreuvoir-vert',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Abreuvoir poules',
        meta: 'Plastique · Plusieurs tailles',
        price: null,
        image: 'images/kb-abreuvoir-vert.jpg',
        badge: null
    },
    {
        id: 'kb-abreuvoir-rouge',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Abreuvoir poussins',
        meta: 'Petit modèle',
        price: null,
        image: 'images/kb-abreuvoir-rouge.jpg',
        badge: null
    },
    {
        id: 'kb-abreuvoir-bleu',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Abreuvoir à poignée',
        meta: 'Facile à remplir',
        price: null,
        image: 'images/kb-abreuvoir-bleu.jpg',
        badge: null
    },
    {
        id: 'kb-seau-abreuvoir',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Seau-abreuvoir à pipettes',
        meta: 'Eau toujours propre',
        price: null,
        image: 'images/kb-seau-abreuvoir.jpg',
        badge: null
    },
    {
        id: 'kb-abreuvoir-auto',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Abreuvoir automatique',
        meta: 'Se branche au tuyau',
        price: null,
        image: 'images/kb-abreuvoir-auto.jpg',
        badge: null
    },
    {
        id: 'kb-nourrisseur',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Mangeoire trémie sur pieds',
        meta: 'Grande réserve d’aliment',
        price: null,
        image: 'images/kb-nourrisseur.jpg',
        badge: 'New'
    },
    {
        id: 'kb-couveuse-16',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Couveuse Covatutto 16',
        meta: 'Jusqu’à 16 œufs',
        price: null,
        image: 'images/kb-couveuse-16.jpg',
        badge: 'New'
    },
    {
        id: 'kb-couveuse-54',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Couveuse Covatutto 54',
        meta: 'Jusqu’à 54 œufs · Automatique',
        price: null,
        image: 'images/kb-couveuse-54.jpg',
        badge: null
    },
    {
        id: 'kb-mire-oeufs',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Mire-œufs LED',
        meta: 'Contrôle de l’incubation',
        price: null,
        image: 'images/kb-mire-oeufs.jpg',
        badge: null
    },
    {
        id: 'kb-lampe-infrarouge',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Lampe infrarouge',
        meta: 'Chauffage des poussins',
        price: null,
        image: 'images/kb-lampe-infrarouge.jpg',
        badge: null
    },
    {
        id: 'kb-protecteur-lampe',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Protecteur de lampe',
        meta: 'Avec réflecteur',
        price: null,
        image: 'images/kb-protecteur-lampe.jpg',
        badge: null
    },
    {
        id: 'kb-plaque-chauffante',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Plaque chauffante CosyHeat',
        meta: 'Pour poussins · Économique',
        price: null,
        image: 'images/kb-plaque-chauffante.jpg',
        badge: null
    },
    {
        id: 'kb-perchoir-poules',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Perchoir pour poules',
        meta: 'Bois',
        price: null,
        image: 'images/kb-perchoir-poules.jpg',
        badge: null
    },
    {
        id: 'kb-cage-transport',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Cage de transport',
        meta: 'Pour poules',
        price: null,
        image: 'images/kb-cage-transport.jpg',
        badge: null
    },
    {
        id: 'kb-boite-oeufs',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Boîte à œufs',
        meta: 'Transport sans casse',
        price: null,
        image: 'images/kb-boite-oeufs.jpg',
        badge: null
    },
    {
        id: 'kb-alveoles-oeufs',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Plateau alvéoles',
        meta: 'Rangement des œufs',
        price: null,
        image: 'images/kb-alveoles-oeufs.jpg',
        badge: null
    },
    {
        id: 'kb-bagues',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Bagues d’identification',
        meta: 'Spirales colorées',
        price: null,
        image: 'images/kb-bagues.jpg',
        badge: null
    },
    {
        id: 'kb-diatomite',
        pet: 'poultry',
        brand: 'Kerbl',
        name: 'Diatomite',
        meta: 'Contre les poux rouges',
        price: null,
        image: 'images/kb-diatomite.jpg',
        badge: null
    },

    // ---------------- FISH (الحوت) ----------------
    {
        id: 'tt-tetramin-flakes',
        pet: 'fish',
        brand: 'Tetra',
        name: 'TetraMin Flakes',
        meta: 'Poissons tropicaux · Flocons',
        price: null,
        image: 'images/tt-tetramin-flakes.jpg',
        badge: 'Best seller'
    },
    {
        id: 'tt-tetramin-granules',
        pet: 'fish',
        brand: 'Tetra',
        name: 'TetraMin Granules',
        meta: 'Poissons tropicaux · Granulés',
        price: null,
        image: 'images/tt-tetramin-granules.jpg',
        badge: null
    },
    {
        id: 'tt-goldfish-flakes',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Tetra Goldfish Flakes',
        meta: 'Poissons rouges · Flocons',
        price: null,
        image: 'images/tt-goldfish-flakes.jpg',
        badge: 'Best seller'
    },
    {
        id: 'tt-goldfish-colour',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Tetra Goldfish Colour',
        meta: 'Poissons rouges · Couleurs vives',
        price: null,
        image: 'images/tt-goldfish-colour.jpg',
        badge: null
    },
    {
        id: 'tt-goldfish-sticks',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Tetra Goldfish WaveSticks',
        meta: 'Poissons rouges · Bâtonnets',
        price: null,
        image: 'images/tt-goldfish-sticks.jpg',
        badge: null
    },
    {
        id: 'tt-goldfish-holiday',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Tetra Goldfish Holiday',
        meta: 'Nourriture vacances · 14 jours',
        price: null,
        image: 'images/tt-goldfish-holiday.jpg',
        badge: null
    },
    {
        id: 'tt-cichlid-sticks',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Tetra Cichlid Sticks',
        meta: 'Cichlidés · Bâtonnets',
        price: null,
        image: 'images/tt-cichlid-sticks.jpg',
        badge: null
    },
    {
        id: 'tt-rubin-flakes',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Tetra Rubin Flakes',
        meta: 'Renforce les couleurs',
        price: null,
        image: 'images/tt-rubin-flakes.jpg',
        badge: null
    },
    {
        id: 'tt-reptomin-sticks',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Tetra ReptoMin Sticks',
        meta: 'Tortues d\'eau · Bâtonnets',
        price: null,
        image: 'images/tt-reptomin-sticks.jpg',
        badge: 'Best seller'
    },
    {
        id: 'tt-reptomin-junior',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Tetra ReptoMin Junior',
        meta: 'Jeunes tortues',
        price: null,
        image: 'images/tt-reptomin-junior.jpg',
        badge: null
    },
    {
        id: 'tt-gammarus',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Tetra Gammarus',
        meta: 'Crevettes séchées pour tortues',
        price: null,
        image: 'images/tt-gammarus.jpg',
        badge: null
    },
    {
        id: 'tt-tortoise',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Tetra Tortoise',
        meta: 'Tortues terrestres',
        price: null,
        image: 'images/tt-tortoise.jpg',
        badge: null
    },
    {
        id: 'tt-aquasafe',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Tetra AquaSafe',
        meta: 'Conditionneur d\'eau du robinet',
        price: null,
        image: 'images/tt-aquasafe.jpg',
        badge: null
    },
    {
        id: 'fp-elba-60',
        pet: 'fish',
        brand: 'Ferplast',
        name: 'Aquarium Elba 60',
        meta: 'Équipé · 60 L',
        price: null,
        image: 'images/fp-elba-60.jpg',
        badge: 'New'
    },
    {
        id: 'fp-geo-aquarium',
        pet: 'fish',
        brand: 'Ferplast',
        name: 'Bac Geo',
        meta: 'Petit aquarium · Transport',
        price: null,
        image: 'images/fp-geo-aquarium.jpg',
        badge: null
    },
    {
        id: 'fp-tortugas',
        pet: 'fish',
        brand: 'Ferplast',
        name: 'Tortugas',
        meta: 'Bac pour tortues avec île',
        price: null,
        image: 'images/fp-tortugas.jpg',
        badge: null
    },
    {
        id: 'fp-oasi',
        pet: 'fish',
        brand: 'Ferplast',
        name: 'Oasi',
        meta: 'Bassin rond pour tortues',
        price: null,
        image: 'images/fp-oasi.jpg',
        badge: null
    },
    {
        id: 'tt-filtre-in',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Filtre intérieur Tetra IN plus',
        meta: 'Eau claire et saine',
        price: null,
        image: 'images/tt-filtre-in.jpg',
        badge: null
    },
    {
        id: 'tt-pompe-air',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Pompe à air Tetra APS',
        meta: 'Silencieuse',
        price: null,
        image: 'images/tt-pompe-air.jpg',
        badge: null
    },
    {
        id: 'tt-diffuseur-air',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Diffuseur d\'air AS 25',
        meta: 'Pierre à air',
        price: null,
        image: 'images/tt-diffuseur-air.jpg',
        badge: null
    },
    {
        id: 'tt-tuyau-air',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Tuyau d\'air AH 50-400',
        meta: 'Pour pompe à air',
        price: null,
        image: 'images/tt-tuyau-air.jpg',
        badge: null
    },
    {
        id: 'tt-thermometre',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Thermomètre digital TH',
        meta: 'Précis et lisible',
        price: null,
        image: 'images/tt-thermometre.jpg',
        badge: null
    },
    {
        id: 'tt-magnet-cleaner',
        pet: 'fish',
        brand: 'Tetra',
        name: 'Nettoyeur magnétique',
        meta: 'Vitres de l\'aquarium',
        price: null,
        image: 'images/tt-magnet-cleaner.jpg',
        badge: null
    },
    {
        id: 'fp-epuisette',
        pet: 'fish',
        brand: 'Ferplast',
        name: 'Épuisette',
        meta: 'Filet pour poissons',
        price: null,
        image: 'images/fp-epuisette.jpg',
        badge: null
    },
    {
        id: 'fp-plante-acorus',
        pet: 'fish',
        brand: 'Ferplast',
        name: 'Plante artificielle Acorus',
        meta: 'Décoration',
        price: null,
        image: 'images/fp-plante-acorus.jpg',
        badge: null
    },
    {
        id: 'fp-deco-souche',
        pet: 'fish',
        brand: 'Ferplast',
        name: 'Décor souche',
        meta: 'Cachette pour poissons',
        price: null,
        image: 'images/fp-deco-souche.jpg',
        badge: null
    },
    {
        id: 'fp-deco-volcan',
        pet: 'fish',
        brand: 'Ferplast',
        name: 'Décor volcan à bulles',
        meta: 'Avec effet bulles',
        price: null,
        image: 'images/fp-deco-volcan.jpg',
        badge: 'New'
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
    { pet: 'poultry', title: 'Volailles', emoji: '🐔', bg: ['bg-cat-2', 'bg-dog-3'] },
    { pet: 'fish', title: 'Poissons & tortues', emoji: '🐠', bg: ['bg-bird-1', 'bg-rodent-1'] },
    { pet: 'plants', title: 'Plantes', emoji: '🪴', bg: ['bg-dog-3', 'bg-cat-2'] }
];
// Produits li kaybanou f l page lwla ("Les incontournables") – 7tt l id dyalhom hna
const FEATURED = [
    'rc-sterilised-37',
    'mera-pure-sensitive',
    'rc-mini-adult',
    'reflex-plus-sterilised',
    'fp-fontaine-vega',
    'plaisir-pack',
    'alf-sahel-orange',
    'vinci-agapornis'
];
