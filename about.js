const menuData = [
    { id: 1, name: "Truffle Burrata", price: 16.00, category: "starters", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=400&q=80", desc: "Creamy burrata, black truffle shavings, heirloom tomatoes, basil oil." },
    { id: 2, name: "Golden Calamari", price: 14.50, category: "starters", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80", desc: "Lightly dusted, saffron aioli, micro herbs, chili flakes." },
    { id: 3, name: "Wagyu Carpaccio", price: 19.00, category: "starters", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80", desc: "Thinly sliced wagyu, arugula, capers, truffle vinaigrette." },
    { id: 4, name: "Pan-Seared Scallops", price: 17.50, category: "starters", image: "https://images.unsplash.com/photo-1565680018450-e3b092343732?auto=format&fit=crop&w=400&q=80", desc: "Caramelized crust, cauliflower purée, brown butter, lemon zest." },
    { id: 5, name: "Wagyu Classic Burger", price: 18.50, category: "mains", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80", desc: "Premium wagyu, aged cheddar, truffle aioli, brioche bun." },
    { id: 6, name: "Black Truffle Risotto", price: 22.00, category: "mains", image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c1?auto=format&fit=crop&w=400&q=80", desc: "Arborio rice, porcini mushrooms, parmesan, shaved black truffle." },
    { id: 7, name: "Miso Glazed Salmon", price: 24.50, category: "mains", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a3a2749?auto=format&fit=crop&w=400&q=80", desc: "Wild-caught salmon, sweet miso glaze, bok choy, sesame crisp." },
    { id: 8, name: "Herb-Crusted Lamb", price: 28.00, category: "mains", image: "https://images.unsplash.com/photo-1558030006-4506719b7453?auto=format&fit=crop&w=400&q=80", desc: "New Zealand lamb, rosemary crust, mint pea purée." },
    { id: 9, name: "Lobster Thermidor", price: 34.00, category: "mains", image: "https://images.unsplash.com/photo-1565680018450-e3b092343732?auto=format&fit=crop&w=400&q=80", desc: "Whole lobster, brandy cream, gruyère gratin, seasonal greens." },
    { id: 10, name: "Velvet Berry Tart", price: 12.50, category: "desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=400&q=80", desc: "Shortcrust pastry, vanilla custard, seasonal berries, gold leaf." },
    { id: 11, name: "Dark Chocolate Fondant", price: 13.00, category: "desserts", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=400&q=80", desc: "Molten center, sea salt ice cream, raspberry coulis." },
    { id: 12, name: "Tiramisu Classico", price: 11.50, category: "desserts", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=400&q=80", desc: "Espresso ladyfingers, mascarpone cream, cocoa dust." },
    { id: 13, name: "Crème Brûlée", price: 10.00, category: "desserts", image: "https://images.unsplash.com/photo-1588647001133-29884489e44c?auto=format&fit=crop&w=400&q=80", desc: "Madagascar vanilla, caramelized sugar crust, fresh berries." },
    { id: 14, name: "Espresso Affogato", price: 8.00, category: "drinks", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=400&q=80", desc: "Double shot espresso, vanilla gelato, dark chocolate shavings." },
    { id: 15, name: "Signature Old Fashioned", price: 15.00, category: "drinks", image: "https://images.unsplash.com/photo-1551024709-8f2704684235?auto=format&fit=crop&w=400&q=80", desc: "Bourbon, angostura bitters, orange zest, luxardo cherry." },
    { id: 16, name: "Rose Lychee Spritz", price: 12.00, category: "drinks", image: "https://images.unsplash.com/photo-1544145947-160989e08326?auto=format&fit=crop&w=400&q=80", desc: "Sparkling rosé, lychee purée, fresh mint, citrus twist." },
    { id: 17, name: "Matcha Zen Tonic", price: 10.50, category: "drinks", image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=400&q=80", desc: "Ceremonial matcha, yuzu, sparkling water, agave syrup." }
];

let cart = JSON.parse(localStorage.getItem('goldenCart')) || [];
let currentCategory = 'all';

const els = {
    navbar: document.getElementById('navbar'), navLinks: document.getElementById('navLinks'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'), cartBtn: document.querySelector('.cart-toggle'),
    cartPanel: document.getElementById('cartPanel'), cartOverlay: document.getElementById('cartOverlay'),
    closeCart: document.querySelector('.close-cart'), cartItems: document.getElementById('cartItems'),
    cartTotal: document.getElementById('cartTotal'), checkoutBtn: document.getElementById('checkoutBtn'),
    menuList: document.getElementById('menuList'), previewGrid: document.getElementById('previewGrid'),
    year: document.getElementById('year')
};

function renderMenu(target = 'menuList') {
    const container = target === 'previewGrid' ? els.previewGrid : els.menuList;
    if (!container) return;

    const data = currentCategory === 'all' ? menuData : menuData.filter(i => i.category === currentCategory);
    const display = target === 'menuList' ? data : data.slice(0, 3); // Show only 3 on home

    if (target === 'menuList') container.classList.add('fading');

    setTimeout(() => {
        container.innerHTML = display.map((item, i) => `
      <div class="menu-item-row" style="transition-delay: ${target === 'previewGrid' ? i * 0.1 : 0}s">
        <div class="item-img"><img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://placehold.co/400x400/111/D4AF37?text=Image'"></div>
        <div class="item-details"><h3>${item.name}</h3><p>${item.desc}</p></div>
        <div class="item-action"><span class="item-price">$${item.price.toFixed(2)}</span><button class="add-mini-btn" onclick="addToCart(${item.id})">Add</button></div>
      </div>
    `).join('');
        if (target === 'menuList') container.classList.remove('fading');
        initScrollAnimations();
    }, 200);
}

function addToCart(id) {
    const item = menuData.find(i => i.id === id);
    const existing = cart.find(i => i.id === id);
    existing ? existing.qty++ : cart.push({ ...item, qty: 1 });
    saveCart(); openCart();
}
function updateQty(id, delta) {
    const idx = cart.findIndex(i => i.id === id);
    if (idx > -1) { cart[idx].qty += delta; if (cart[idx].qty <= 0) cart.splice(idx, 1); saveCart(); }
}
function removeItem(id) { cart = cart.filter(i => i.id !== id); saveCart(); }
function saveCart() { localStorage.setItem('goldenCart', JSON.stringify(cart)); updateCartUI(); }
function updateCartUI() {
    if (!els.cartItems) return;
    els.cartItems.innerHTML = cart.length === 0
        ? `<p style="text-align:center;color:var(--text-muted);padding:3rem 1rem">Your cart is empty.</p>`
        : cart.map(i => `
      <div class="cart-item">
        <div><h4 style="color:var(--text);font-weight:600">${i.name}</h4><small style="color:var(--text-muted)">$${i.price.toFixed(2)} × ${i.qty}</small></div>
        <div style="display:flex;gap:0.6rem;align-items:center">
          <button class="icon-btn" style="width:26px;height:26px;font-size:0.7rem" onclick="updateQty(${i.id}, -1)">−</button>
          <span style="min-width:24px;text-align:center;color:var(--gold)">${i.qty}</span>
          <button class="icon-btn" style="width:26px;height:26px;font-size:0.7rem" onclick="updateQty(${i.id}, 1)">+</button>
          <button class="icon-btn" style="width:26px;height:26px;color:#ef4444;font-size:0.7rem" onclick="removeItem(${i.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    `).join('');
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    els.cartTotal.textContent = `$${total.toFixed(2)}`;
}
function openCart() { els.cartPanel?.classList.add('open'); els.cartOverlay?.classList.add('open'); }
function closeCart() { els.cartPanel?.classList.remove('open'); els.cartOverlay?.classList.remove('open'); }
function handleCheckout() {
    if (cart.length === 0) return alert('Please add items to your cart.');
    const items = cart.map(i => `• ${i.name} (x${i.qty})`).join('\n');
    const msg = encodeURIComponent(`🍽️ New Order:\n${items}\n💰 Total: ${els.cartTotal.textContent}\n📍 Address: (To be confirmed)`);
    window.open(`https://wa.me/1234567890?text=${msg}`, '_blank');
    cart = []; saveCart(); closeCart();
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// Stats Counter
const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                document.querySelectorAll('.stat-number').forEach(el => {
                    const target = +el.getAttribute('data-target');
                    let current = 0;
                    const step = target / (1500 / 16);
                    const timer = setInterval(() => { current += step; if (current >= target) { el.textContent = target; clearInterval(timer); } else { el.textContent = Math.floor(current); } }, 16);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    observer.observe(statsSection);
}

// Events
if (els.cartBtn) els.cartBtn.addEventListener('click', openCart);
if (els.closeCart) els.closeCart.addEventListener('click', closeCart);
if (els.cartOverlay) els.cartOverlay.addEventListener('click', closeCart);
if (els.checkoutBtn) els.checkoutBtn.addEventListener('click', handleCheckout);
if (els.mobileMenuBtn) els.mobileMenuBtn.addEventListener('click', () => els.navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => els.navLinks.classList.remove('open')));
if (document.querySelector('.cat-btn')) {
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderMenu('menuList');
        });
    });
}
if (els.navbar) window.addEventListener('scroll', () => els.navbar.classList.toggle('scrolled', window.scrollY > 30));
if (els.year) els.year.textContent = new Date().getFullYear();

(function init() {
    renderMenu('menuList');
    renderMenu('previewGrid');
    updateCartUI();
    initScrollAnimations();
})();