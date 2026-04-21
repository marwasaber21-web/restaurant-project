// ===== بيانات القائمة مع صور حقيقية =====
const menuData = [
    {
        id: 1,
        name: "Wagyu Classic Burger",
        price: 18.50,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
        desc: "Premium wagyu, aged cheddar, truffle aioli, brioche bun."
    },
    {
        id: 6,
        name: "Black Truffle Risotto",
        price: 22.00,
        category: "mains",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&h=400&fit=crop",
        desc: "Arborio rice, porcini mushrooms, parmesan, shaved black truffle."
    },
    {
        id: 1,
        name: "Truffle Burrata",
        price: 16.00, category: "starters",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=400&q=80",
        desc: "Creamy burrata, black truffle shavings, heirloom tomatoes, basil oil."
    },
    {
        id: 4,
        name: "Golden Crisp Calamari",
        price: 14.00,
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
        desc: "Lightly battered, saffron lemon aioli, micro herbs, chili dust."
    },
    {
        id: 5,
        name: "Velvet Berry Tart",
        price: 12.50,
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80",
        desc: "Shortcrust pastry, vanilla bean custard, seasonal berries, gold leaf."
    },
    {
        id: 6,
        name: "Espresso Affogato",
        price: 8.00,
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80",
        desc: "Double shot espresso, vanilla gelato, dark chocolate shavings."
    }
];

let cart = JSON.parse(localStorage.getItem('goldenCart')) || [];

// ===== عناصر الواجهة =====
const els = {
    navbar: document.getElementById('navbar'),
    navLinks: document.getElementById('navLinks'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    cartBtn: document.querySelector('.cart-toggle'),
    cartPanel: document.getElementById('cartPanel'),
    cartOverlay: document.getElementById('cartOverlay'),
    closeCart: document.querySelector('.close-cart'),
    cartItems: document.getElementById('cartItems'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    menuGrid: document.getElementById('menuGrid'),
    year: document.getElementById('year')
};

// ===== عرض القائمة =====
function renderMenu() {
    els.menuGrid.innerHTML = menuData.map((item, i) => `
    <div class="menu-card animate-on-scroll" style="transition-delay: ${i * 0.1}s">
      <div class="menu-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://placehold.co/600x400/111/D4AF37?text=Image+Not+Found'">
      </div>
      <h3>${item.name}</h3>
      <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:0.5rem">${item.desc}</p>
      <p class="price">$${item.price.toFixed(2)}</p>
      <button class="add-btn" onclick="addToCart(${item.id})"><span>Add to Selection</span></button>
    </div>
  `).join('');
    initScrollAnimations();
}

// ===== إدارة السلة =====
function addToCart(id) {
    const item = menuData.find(i => i.id === id);
    const existing = cart.find(i => i.id === id);
    existing ? existing.qty++ : cart.push({ ...item, qty: 1 });
    saveCart(); openCart();
}

function updateQty(id, delta) {
    const idx = cart.findIndex(i => i.id === id);
    if (idx > -1) {
        cart[idx].qty += delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        saveCart();
    }
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
}

function saveCart() {
    localStorage.setItem('goldenCart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    els.cartItems.innerHTML = cart.length === 0
        ? `<p style="text-align:center;color:var(--text-muted);padding:3rem 1rem">Your cart is empty.</p>`
        : cart.map(i => `
      <div class="cart-item">
        <div>
          <h4 style="color:var(--text);font-weight:600">${i.name}</h4>
          <small style="color:var(--text-muted)">$${i.price.toFixed(2)} × ${i.qty}</small>
        </div>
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

function openCart() { els.cartPanel.classList.add('open'); els.cartOverlay.classList.add('open'); }
function closeCart() { els.cartPanel.classList.remove('open'); els.cartOverlay.classList.remove('open'); }

function handleCheckout() {
    if (cart.length === 0) return alert('Please add items to your cart.');
    const items = cart.map(i => `• ${i.name} (x${i.qty})`).join('\n');
    const total = els.cartTotal.textContent;
    const msg = encodeURIComponent(`🍽️ New Order from Website:\n${items}\n💰 Total: ${total}\n📍 Delivery Address: (To be confirmed)`);
    window.open(`https://wa.me/1234567890?text=${msg}`, '_blank');
    cart = []; saveCart(); closeCart();
}

// ===== أنيميشن الظهور عند التمرير =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ===== الأحداث =====
els.cartBtn.addEventListener('click', openCart);
els.closeCart.addEventListener('click', closeCart);
els.cartOverlay.addEventListener('click', closeCart);
els.checkoutBtn.addEventListener('click', handleCheckout);
els.mobileMenuBtn.addEventListener('click', () => els.navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => els.navLinks.classList.remove('open')));

window.addEventListener('scroll', () => {
    els.navbar.classList.toggle('scrolled', window.scrollY > 30);
});

els.year.textContent = new Date().getFullYear();

// ===== التهيئة =====
(function init() {
    renderMenu();
    updateCartUI();
    initScrollAnimations();
})();