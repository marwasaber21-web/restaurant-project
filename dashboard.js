// ===== بيانات تجريبية للجدول =====
const ordersData = [
    { id: "#ORD-4921", customer: "Alice Smith", items: "Wagyu Burger, Fries", total: "$42.00", status: "completed" },
    { id: "#ORD-4922", customer: "Robert Fox", items: "Truffle Risotto", total: "$28.00", status: "pending" },
    { id: "#ORD-4923", customer: "Sarah Lee", items: "Salmon, Red Wine", total: "$65.50", status: "completed" },
    { id: "#ORD-4924", customer: "John Doe", items: "Velvet Tart", total: "$14.00", status: "cancelled" },
    { id: "#ORD-4925", customer: "Emily White", items: "Lobster Thermidor", total: "$112.00", status: "pending" }
];

// ===== بيانات الرسم البياني =====
const salesData = [
    { day: "Mon", value: 45 },
    { day: "Tue", value: 70 },
    { day: "Wed", value: 55 },
    { day: "Thu", value: 90 },
    { day: "Fri", value: 85 },
    { day: "Sat", value: 100 },
    { day: "Sun", value: 60 }
];

// ===== تهيئة الصفحة =====
function initDashboard() {
    // التاريخ
    const dateEl = document.getElementById('currentDate');
    const now = new Date();
    dateEl.textContent = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // بناء الجدول
    const tableBody = document.getElementById('ordersTableBody');
    ordersData.forEach(order => {
        const row = `
      <tr>
        <td style="color:var(--gold); font-weight:600;">${order.id}</td>
        <td>${order.customer}</td>
        <td style="color:var(--text-muted);">${order.items}</td>
        <td style="font-weight:600;">${order.total}</td>
        <td><span class="status ${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></td>
      </tr>
    `;
        tableBody.innerHTML += row;
    });

    // بناء الرسم البياني
    const chartContainer = document.getElementById('salesChart');
    const maxVal = Math.max(...salesData.map(d => d.value));
    salesData.forEach(data => {
        const heightPercent = (data.value / maxVal) * 100;
        const bar = `
      <div class="chart-bar" style="height: ${heightPercent}%;" title="${data.day}: $${data.value * 100}">
        <div class="chart-value">$${data.value * 100}</div>
        <div class="chart-label">${data.day}</div>
      </div>
    `;
        chartContainer.innerHTML += bar;
    });
}

// ===== التفاعل =====
const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleSidebar');

// فتح/غلق القائمة في الموبايل
if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });
}

// إغلاق القائمة عند النقر خارجها
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && !sidebar.contains(e.target) && e.target !== toggleBtn) {
        sidebar.classList.remove('open');
    }
});

// التشغيل
initDashboard();