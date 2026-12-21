// =====================================================================
//  AGRI PET – site script
//  products, filters + search, cart, WhatsApp order, menu, animations
//  Needs products.js loaded before this file.
// =====================================================================

const CART_KEY = 'agripet-cart';
const WA_SVG = '<svg class="wa-icon"><use href="#i-wa"/></svg>';

function formatPrice(p) {
    return p == null ? 'Prix en magasin' : p + ' ' + STORE.currency;
}

function waLink(text) {
    return 'https://wa.me/' + STORE.whatsapp + '?text=' + encodeURIComponent(text);
}

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---------------------------------------------------------------------
//  Store links: data-store="whatsapp|maps|instagram|phone"
// ---------------------------------------------------------------------
function wireStoreLinks(root) {
    root.querySelectorAll('[data-store]').forEach(el => {
        const kind = el.dataset.store;
        let href = null;
        if (kind === 'whatsapp') href = waLink(el.dataset.message || 'Salam AGRI PET 👋');
        if (kind === 'maps') href = STORE.maps;
        if (kind === 'instagram') href = STORE.instagram;
        if (kind === 'phone') href = 'tel:+' + STORE.whatsapp;
        if (!href || el.tagName !== 'A') return;
        el.href = href;
        if (kind !== 'phone') { el.target = '_blank'; el.rel = 'noopener'; }
    });
    root.querySelectorAll('[data-store-text]').forEach(el => {
        const key = el.dataset.storeText;
        if (STORE[key]) el.textContent = STORE[key];
    });
}
wireStoreLinks(document);

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---------------------------------------------------------------------
//  Header: shadow on scroll + mobile menu
// ---------------------------------------------------------------------
const header = document.querySelector('.site-header');
const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
if (menuToggle && navLinks) {
    const setMenu = open => {
        navLinks.classList.toggle('open', open);
        menuToggle.setAttribute('aria-expanded', open);
        menuToggle.querySelector('.material-symbols-outlined').textContent = open ? 'close' : 'menu';
    };
    menuToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
    navLinks.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
}

// ---------------------------------------------------------------------
//  Reveal on scroll
// ---------------------------------------------------------------------
const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    : null;

function observeReveals(root) {
    root.querySelectorAll('.reveal:not(.in)').forEach(el => {
        if (revealObserver) revealObserver.observe(el);
        else el.classList.add('in');
    });
}

// ---------------------------------------------------------------------
//  Product cards
// ---------------------------------------------------------------------
function productCard(p, bgClass, delay) {
    const badgeClass = !p.badge ? '' :
        p.badge === 'New' ? 'badge badge-new' :
        p.badge.startsWith('-') ? 'badge badge-promo' : 'badge';

    const imageHtml = p.image
        ? `<img ${p.cover ? 'class="cover"' : ''} src="${escapeHtml(p.image)}" alt="${escapeHtml(p.brand + ' ' + p.name)}" loading="lazy">`
        : `<span class="material-symbols-outlined">${escapeHtml(p.icon || 'pets')}</span>`;

    const priceHtml = p.price == null
        ? '<span class="price-ask">Prix en<br>magasin</span>'
        : `<span class="price">${p.price} <small>${STORE.currency}</small>${p.oldPrice ? ` <s>${p.oldPrice}</s>` : ''}</span>`;

    const search = [p.brand, p.name, p.meta, p.pet].join(' ').toLowerCase();

    return `
        <li class="product-card reveal ${delay ? 'reveal-delay-' + delay : ''}" data-search="${escapeHtml(search)}">
            <div class="product-image ${p.image ? '' : 'placeholder ' + bgClass}">
                ${p.badge ? `<span class="${badgeClass}">${escapeHtml(p.badge)}</span>` : ''}
                ${imageHtml}
            </div>
            <div class="product-info">
                <span class="product-brand">${escapeHtml(p.brand)}</span>
                <h3>${escapeHtml(p.name)}</h3>
                <span class="product-meta">${escapeHtml(p.meta || '')}</span>
                <div class="product-bottom">
                    ${priceHtml}
                    <button class="btn-add" data-id="${escapeHtml(p.id)}" aria-label="Ajouter ${escapeHtml(p.name)} au panier">
                        <span class="material-symbols-outlined">add_shopping_cart</span><span class="lbl">Ajouter</span>
                    </button>
                </div>
            </div>
        </li>`;
}

function bgFor(p, i) {
    const sec = PET_SECTIONS.find(s => s.pet === p.pet);
    return sec ? sec.bg[i % sec.bg.length] : 'bg-cat-3';
}

// Featured (home page)
const featuredRoot = document.getElementById('featured');
if (featuredRoot && typeof PRODUCTS !== 'undefined') {
    const ids = (typeof FEATURED !== 'undefined' && FEATURED.length) ? FEATURED : PRODUCTS.slice(0, 7).map(p => p.id);
    const items = ids.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
    featuredRoot.innerHTML = items.map((p, i) => productCard(p, bgFor(p, i), i % 4)).join('') + `
        <li class="product-card ask-card reveal">
            <h3>Et bien plus en magasin…</h3>
            <p>Voir tout le catalogue ou demandez-nous directement.</p>
            <a class="btn-whatsapp" href="PETFOOD.HTML">Tout voir</a>
        </li>`;
}

// Full catalogue (products page)
const productsRoot = document.getElementById('products');
if (productsRoot && typeof PRODUCTS !== 'undefined') {
    productsRoot.innerHTML = PET_SECTIONS.map(sec => {
        const items = PRODUCTS.filter(p => p.pet === sec.pet);
        if (!items.length) return '';
        return `
            <section class="product-section" data-pet="${sec.pet}" id="cat-${sec.pet}">
                <div class="section-head">
                    <h2><span class="section-emoji">${sec.emoji}</span>${sec.title}</h2>
                    <span class="count">${items.length} produit${items.length > 1 ? 's' : ''}</span>
                </div>
                <ul class="product-grid">
                    ${items.map((p, i) => productCard(p, sec.bg[i % sec.bg.length], i % 4)).join('')}
                    <li class="product-card ask-card reveal">
                        <h3>Vous cherchez autre chose ?</h3>
                        <p>On a beaucoup d'autres produits en magasin.</p>
                        <a class="btn-whatsapp" target="_blank" rel="noopener"
                           href="${waLink('Salam AGRI PET, wach 3ndkom produits dyal ' + sec.title + ' ?')}">
                            ${WA_SVG}Demander
                        </a>
                    </li>
                </ul>
            </section>`;
    }).join('');

    const chips = document.querySelectorAll('.filter-chips .chip');
    const searchInput = document.getElementById('product-search');
    const noResults = document.getElementById('no-results');
    let currentFilter = 'all';

    function applyFilters() {
        const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
        let visibleTotal = 0;

        document.querySelectorAll('.product-section').forEach(section => {
            const petOk = currentFilter === 'all' || section.dataset.pet === currentFilter;
            let visibleInSection = 0;

            section.querySelectorAll('.product-card:not(.ask-card)').forEach(card => {
                const show = petOk && (!q || card.dataset.search.includes(q));
                card.style.display = show ? '' : 'none';
                if (show) {
                    visibleInSection++;
                    card.classList.add('in');
                }
            });

            const askCard = section.querySelector('.ask-card');
            if (askCard) askCard.style.display = q ? 'none' : '';

            section.classList.toggle('hidden', !petOk || visibleInSection === 0);
            visibleTotal += petOk ? visibleInSection : 0;
        });

        if (noResults) noResults.classList.toggle('show', visibleTotal === 0);
    }

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.dataset.filter;
            applyFilters();
        });
    });

    if (searchInput) searchInput.addEventListener('input', applyFilters);

    // PETFOOD.HTML#cat opens the "Chats" filter
    const hashFilter = location.hash.replace('#', '');
    const hashChip = document.querySelector(`.filter-chips .chip[data-filter="${hashFilter}"]`);
    if (hashChip) hashChip.click();
}

observeReveals(document);

// ---------------------------------------------------------------------
//  Cart (saved in localStorage, shared by all pages)
// ---------------------------------------------------------------------
function loadCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
    catch (e) { return {}; }
}

let cart = loadCart();   // { productId: quantity }

function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* private mode */ }
}

function findProduct(id) {
    return (typeof PRODUCTS !== 'undefined') ? PRODUCTS.find(p => p.id === id) : null;
}

document.body.insertAdjacentHTML('beforeend', `
    <div class="cart-overlay" id="cart-overlay"></div>
    <aside class="cart-drawer" id="cart-drawer" aria-label="Panier">
        <div class="cart-head">
            <h2>Mon panier 🛍️</h2>
            <button class="cart-close" id="cart-close" aria-label="Fermer">
                <span class="material-symbols-outlined">close</span>
            </button>
        </div>
        <ul class="cart-items" id="cart-items"></ul>
        <div class="cart-foot">
            <p class="cart-total" id="cart-total"></p>
            <a class="btn-whatsapp btn-block" id="cart-order" target="_blank" rel="noopener">
                ${WA_SVG}Commander sur WhatsApp
            </a>
            <button class="cart-clear" id="cart-clear">Vider le panier</button>
        </div>
    </aside>
`);

const drawer = document.getElementById('cart-drawer');
const overlay = document.getElementById('cart-overlay');

function openCart() { renderCart(); drawer.classList.add('open'); overlay.classList.add('open'); }
function closeCart() { drawer.classList.remove('open'); overlay.classList.remove('open'); }

document.querySelectorAll('.cart-icon').forEach(el => el.addEventListener('click', openCart));
document.getElementById('cart-close').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

function cartEntries() {
    return Object.entries(cart)
        .map(([id, qty]) => ({ product: findProduct(id), qty }))
        .filter(e => e.product && e.qty > 0);
}

function updateCount(bump) {
    const total = cartEntries().reduce((n, e) => n + e.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = total;
        if (bump) {
            el.classList.add('bump');
            setTimeout(() => el.classList.remove('bump'), 200);
        }
    });
}

function renderCart() {
    const list = document.getElementById('cart-items');
    const entries = cartEntries();
    const orderBtn = document.getElementById('cart-order');

    if (!entries.length) {
        list.innerHTML = '<li class="cart-empty"><span class="material-symbols-outlined">shopping_bag</span>Votre panier est vide.<br><a href="PETFOOD.HTML">Voir les produits →</a></li>';
        document.getElementById('cart-total').textContent = '';
        orderBtn.classList.add('disabled');
        orderBtn.removeAttribute('href');
        return;
    }

    list.innerHTML = entries.map(({ product: p, qty }) => `
        <li class="cart-item">
            <div class="cart-thumb">${p.image
                ? `<img src="${escapeHtml(p.image)}" alt="">`
                : `<span class="material-symbols-outlined">${escapeHtml(p.icon || 'pets')}</span>`}</div>
            <div class="cart-item-info">
                <strong>${escapeHtml(p.brand)}</strong>
                <span>${escapeHtml(p.name)}</span>
                <small>${formatPrice(p.price)}</small>
            </div>
            <div class="qty">
                <button data-qty="-1" data-id="${escapeHtml(p.id)}" aria-label="Moins">−</button>
                <span>${qty}</span>
                <button data-qty="1" data-id="${escapeHtml(p.id)}" aria-label="Plus">+</button>
            </div>
        </li>`).join('');

    const known = entries.filter(e => e.product.price != null);
    const sum = known.reduce((s, e) => s + e.product.price * e.qty, 0);
    const unknown = entries.length - known.length;
    document.getElementById('cart-total').textContent =
        known.length
            ? `Total: ${sum} ${STORE.currency}` + (unknown ? ` + ${unknown} produit(s) prix en magasin` : '')
            : 'Les prix vous seront confirmés sur WhatsApp.';

    const lines = entries.map(({ product: p, qty }) =>
        `• ${qty} × ${p.brand} – ${p.name}` + (p.price != null ? ` (${p.price} ${STORE.currency})` : ''));
    const message = `Salam AGRI PET 👋\nBghit ncommander:\n${lines.join('\n')}` +
        (known.length ? `\n\nTotal: ${sum} ${STORE.currency}` : '') +
        `\n\nSmiti: \nL3onwan: `;
    orderBtn.classList.remove('disabled');
    orderBtn.href = waLink(message);
}

document.getElementById('cart-items').addEventListener('click', e => {
    const btn = e.target.closest('button[data-qty]');
    if (!btn) return;
    const id = btn.dataset.id;
    cart[id] = (cart[id] || 0) + Number(btn.dataset.qty);
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    renderCart();
    updateCount(false);
});

document.getElementById('cart-clear').addEventListener('click', () => {
    cart = {};
    saveCart();
    renderCart();
    updateCount(false);
});

// "Ajouter" buttons (event delegation, works for generated cards)
document.addEventListener('click', e => {
    const btn = e.target.closest('.btn-add');
    if (!btn || !btn.dataset.id) return;
    const id = btn.dataset.id;
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    updateCount(true);

    const icon = btn.querySelector('.material-symbols-outlined');
    const lbl = btn.querySelector('.lbl');
    btn.classList.add('added');
    if (icon) icon.textContent = 'check';
    if (lbl) lbl.textContent = 'Ajouté';
    setTimeout(() => {
        btn.classList.remove('added');
        if (icon) icon.textContent = 'add_shopping_cart';
        if (lbl) lbl.textContent = 'Ajouter';
    }, 1200);
});

updateCount(false);
