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
    year: document.getElementById('year')
};
let cart = JSON.parse(localStorage.getItem('goldenCart')) || [];

// ===== إدارة السلة =====
function updateCartUI() {
    if (!els.cartItems) return;
    els.cartItems.innerHTML = cart.length === 0
        ? `<p style="text-align:center;color:var(--text-muted);padding:2.5rem 1rem">Your cart is empty.</p>`
        : cart.map(i => `
      <div class="cart-item">
        <div><h4 style="color:var(--text);font-weight:600">${i.name}</h4><small style="color:var(--text-muted)">$${i.price.toFixed(2)} × ${i.qty}</small></div>
        <div style="display:flex;gap:0.5rem;align-items:center">
          <button class="icon-btn" style="width:24px;height:24px;font-size:0.65rem" onclick="updateQty(${i.id}, -1)">−</button>
          <span style="min-width:22px;text-align:center;color:var(--gold)">${i.qty}</span>
          <button class="icon-btn" style="width:24px;height:24px;font-size:0.65rem" onclick="updateQty(${i.id}, 1)">+</button>
          <button class="icon-btn" style="width:24px;height:24px;color:#ef4444;font-size:0.65rem" onclick="removeItem(${i.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    `).join('');
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    els.cartTotal.textContent = `$${total.toFixed(2)}`;
}

function addToCart(item) { const existing = cart.find(i => i.id === item.id); existing ? existing.qty++ : cart.push({ ...item, qty: 1 }); saveCart(); openCart(); }
function updateQty(id, delta) { const idx = cart.findIndex(i => i.id === id); if (idx > -1) { cart[idx].qty += delta; if (cart[idx].qty <= 0) cart.splice(idx, 1); saveCart(); } }
function removeItem(id) { cart = cart.filter(i => i.id !== id); saveCart(); }
function saveCart() { localStorage.setItem('goldenCart', JSON.stringify(cart)); updateCartUI(); }
function openCart() { els.cartPanel?.classList.add('open'); els.cartOverlay?.classList.add('open'); }
function closeCart() { els.cartPanel?.classList.remove('open'); els.cartOverlay?.classList.remove('open'); }
function handleCheckout() {
    if (cart.length === 0) return alert('Please add items to your cart.');
    const items = cart.map(i => `• ${i.name} (x${i.qty})`).join('\n');
    const msg = encodeURIComponent(`🍽️ New Order:\n${items}\n💰 Total: ${els.cartTotal.textContent}\n📍 Address: (To be confirmed)`);
    window.open(`https://wa.me/1234567890?text=${msg}`, '_blank');
    cart = []; saveCart(); closeCart();
}

// ===== أنيميشن الظهور عند التمرير =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ===== معالجة نموذج الحجز =====
const reservationForm = document.getElementById('reservationForm');
if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = reservationForm.querySelector('.btn-primary');
        const successMsg = document.getElementById('formSuccess');
        btn.textContent = 'Processing...'; btn.disabled = true; btn.style.opacity = '0.7';
        setTimeout(() => {
            btn.textContent = 'Confirm Reservation'; btn.disabled = false; btn.style.opacity = '1';
            reservationForm.reset(); successMsg.classList.add('show');
            setTimeout(() => successMsg.classList.remove('show'), 3500);
        }, 1200);
    });
}

// ===== الأحداث =====
els.cartBtn?.addEventListener('click', openCart);
els.closeCart?.addEventListener('click', closeCart);
els.cartOverlay?.addEventListener('click', closeCart);
els.checkoutBtn?.addEventListener('click', handleCheckout);
els.mobileMenuBtn?.addEventListener('click', () => els.navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => els.navLinks.classList.remove('open')));
els.navbar && window.addEventListener('scroll', () => els.navbar.classList.toggle('scrolled', window.scrollY > 20));
els.year && (els.year.textContent = new Date().getFullYear());

// ===== التهيئة =====
(function init() { updateCartUI(); initScrollAnimations(); })();