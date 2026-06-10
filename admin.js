// ===== بيانات المنيو (نفس البيانات الموجودة في main.js) =====
let menuData = [
    { id: 1, name: "Wagyu Classic Burger", price: 18.50, category: "mains", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600", desc: "Premium wagyu, aged cheddar." },
    { id: 2, name: "Black Truffle Risotto", price: 22.00, category: "mains", image: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?w=600", desc: "Arborio rice, porcini mushrooms." },
    { id: 3, name: "Miso Glazed Salmon", price: 24.50, category: "mains", image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?w=600", desc: "Wild-caught salmon, sweet miso." }
];

// ===== تسجيل الدخول =====
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const pass = document.getElementById('password').value;
        const btn = loginForm.querySelector('.btn-login');

        // محاكاة التحميل
        btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Verifying...';

        setTimeout(() => {
            // بيانات دخول تجريبية
            if (email === 'admin@goldenplate.com' && pass === '123456') {
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid Credentials! Try: admin@goldenplate.com / 123456');
                btn.innerHTML = '<span class="btn-text">Sign In</span><i class="fa-solid fa-arrow-right"></i>';
            }
        }, 1500);
    });

    // إظهار/إخفاء كلمة السر
    const togglePass = document.querySelector('.toggle-password');
    if (togglePass) {
        togglePass.addEventListener('click', () => {
            const input = document.getElementById('password');
            input.type = input.type === 'password' ? 'text' : 'password';
            togglePass.classList.toggle('fa-eye-slash');
        });
    }
}

// ===== إدارة المنيو (جدول ومودال) =====
function renderMenuTable() {
    const tbody = document.getElementById('menuTableBody');
    if (!tbody) return;

    tbody.innerHTML = menuData.map(item => `
    <tr>
      <td><img src="${item.image}" alt="${item.name}"></td>
      <td style="font-weight:600; color:var(--text)">${item.name}</td>
      <td><span style="color:var(--gold); text-transform:capitalize;">${item.category}</span></td>
      <td style="font-weight:600">$${item.price.toFixed(2)}</td>
      <td>
        <button class="action-btn" title="Edit"><i class="fa-solid fa-pen"></i></button>
        <button class="action-btn delete" onclick="deleteItem(${item.id})" title="Delete"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

// حذف عنصر
function deleteItem(id) {
    if (confirm('Are you sure you want to delete this dish?')) {
        menuData = menuData.filter(i => i.id !== id);
        renderMenuTable();
        // تحديث البيانات في localStorage لربطها مع الموقع الرئيسي
        localStorage.setItem('menuData', JSON.stringify(menuData));
    }
}

// فتح/غلق المودال
function openModal() { document.getElementById('addDishModal').classList.add('active'); }
function closeModal() { document.getElementById('addDishModal').classList.remove('active'); }

// إضافة طبق جديد
const addForm = document.getElementById('addDishForm');
if (addForm) {
    addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newItem = {
            id: Date.now(),
            name: document.getElementById('dishName').value,
            category: document.getElementById('dishCategory').value,
            price: parseFloat(document.getElementById('dishPrice').value),
            image: document.getElementById('dishImage').value,
            desc: document.getElementById('dishDesc').value
        };
        menuData.push(newItem);
        renderMenuTable();
        closeModal();
        addForm.reset();
    });
}

// التهيئة
document.addEventListener('DOMContentLoaded', () => {
    renderMenuTable();
});