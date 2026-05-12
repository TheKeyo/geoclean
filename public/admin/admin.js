// ── Config ────────────────────────────────────────────────────────────────────

const API_BASE_URL = '/api';

let authToken = localStorage.getItem('goe_admin_token');

// ── Auth ──────────────────────────────────────────────────────────────────────

async function login(email, password) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email, password })
    });

    if (!res.ok) throw new Error('Invalid credentials');

    const data = await res.json();
    authToken = data.token;
    localStorage.setItem('goe_admin_token', authToken);
    return data.user;
}

async function verifyToken() {
    if (!authToken) return false;
    try {
        const res = await fetch(`${API_BASE_URL}/auth/verify`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        return res.ok;
    } catch {
        return false;
    }
}

function logout() {
    authToken = null;
    localStorage.removeItem('goe_admin_token');
    location.reload();
}

// ── Admin Panel ───────────────────────────────────────────────────────────────

class AdminPanel {
    constructor() {
        this.orders   = [];
        this.filtered = [];
        this.init();
    }

    async init() {
        const ok = await verifyToken();
        if (!ok) {
            this.showLogin();
            return;
        }
        this.showPanel();
        this.bindEvents();
        await this.loadOrders();
    }

    // ── Login / Panel toggle ──────────────────────────────────────────────────

    showLogin() {
        document.getElementById('loginScreen').style.display = 'flex';
        document.getElementById('adminScreen').style.display = 'none';
    }

    showPanel() {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('adminScreen').style.display = 'block';
        this.startAutoRefresh();
    }

    startAutoRefresh() {
        if (this._refreshTimer) clearInterval(this._refreshTimer);
        this._refreshTimer = setInterval(() => this.loadOrders(), 30000); // every 30s
    }

    // ── Events ────────────────────────────────────────────────────────────────

    bindEvents() {
        document.getElementById('searchInput')
            ?.addEventListener('input', () => this.applyFilters());
        document.getElementById('statusFilter')
            ?.addEventListener('change', () => this.applyFilters());
    }

    // ── Load orders ───────────────────────────────────────────────────────────

    async loadOrders() {
        try {
            const res = await fetch(`${API_BASE_URL}/orders`, {
                headers: { 'Authorization': `Bearer ${authToken}` }
            });

            if (res.status === 401 || res.status === 403) {
                this.showLogin();
                return;
            }

            if (!res.ok) throw new Error('Failed to load');

            const data    = await res.json();
            this.orders   = data.orders;
            this.filtered = [...this.orders];
            this.renderOrders();
            this.renderStats();
            this.notify('Захиалгууд ачаалагдлаа', 'success');
        } catch (err) {
            console.error('Load orders error:', err);
            this.notify('Захиалгуудыг ачаалахад алдаа гарлаа', 'error');
        }
    }

    // ── Update status ─────────────────────────────────────────────────────────

    async updateStatus(orderId, status) {
        try {
            const res = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
                method:  'PUT',
                headers: {
                    'Content-Type':  'application/json',
                    'Authorization': `Bearer ${authToken}`
                },
                body: JSON.stringify({ status })
            });

            if (!res.ok) throw new Error('Update failed');

            const data = await res.json();
            const idx  = this.orders.findIndex(o => o.id === orderId);
            if (idx !== -1) this.orders[idx] = data.order;

            this.applyFilters();
            this.renderStats();
            this.notify('Төлөв шинэчлэгдлээ', 'success');
        } catch (err) {
            console.error('Update status error:', err);
            this.notify('Төлөв шинэчлэхэд алдаа гарлаа', 'error');
        }
    }

    // ── Delete order ──────────────────────────────────────────────────────────

    async deleteOrder(orderId) {
        if (!confirm('Та энэ захиалгыг устгахдаа итгэлтэй байна уу?')) return;

        try {
            const res = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
                method:  'DELETE',
                headers: { 'Authorization': `Bearer ${authToken}` }
            });

            if (!res.ok) throw new Error('Delete failed');

            this.orders   = this.orders.filter(o => o.id !== orderId);
            this.applyFilters();
            this.renderStats();
            closeModal();
            this.notify('Захиалга устгагдлаа', 'success');
        } catch (err) {
            console.error('Delete error:', err);
            this.notify('Устгахад алдаа гарлаа', 'error');
        }
    }

    // ── View order detail ─────────────────────────────────────────────────────

    viewOrder(orderId) {
        const order = this.orders.find(o => o.id === orderId);
        if (!order) return;

        const modal     = document.getElementById('orderModal');
        const modalBody = document.getElementById('modalBody');
        if (!modal || !modalBody) return;

        const fmt = v => v ? new Date(v).toLocaleString('mn-MN') : 'Байхгүй';
        const unit = (order.serviceType === 'carpet' || order.serviceType === 'sofa') ? 'ш' : 'м²';

        modalBody.innerHTML = `
            <div class="order-details">
                <p><strong>Захиалгын дугаар:</strong> ${order.orderNumber}</p>
                <p><strong>Харилцагч:</strong> ${order.customerName}</p>
                <p><strong>Утас:</strong> ${order.phone}</p>
                <p><strong>И-мэйл:</strong> ${order.email || 'Байхгүй'}</p>
                <p><strong>Хаяг:</strong> ${order.location}</p>
                <p><strong>Үйлчилгээ:</strong> ${order.serviceName || order.serviceType}</p>
                <p><strong>Хэмжээ:</strong> ${order.areaSize}${unit}</p>
                <p><strong>Нийт үнэ:</strong> ${order.totalPrice.toLocaleString()}₮</p>
                <p><strong>Төлөв:</strong> ${this.statusLabel(order.status)}</p>
                <p><strong>Захиалсан огноо:</strong> ${fmt(order.createdAt)}</p>
                <p><strong>Хүсэлт огноо:</strong> ${fmt(order.scheduledDate)}</p>
                <p><strong>Нэмэлт:</strong> ${order.notes || 'Байхгүй'}</p>
            </div>
        `;

        // Wire the delete button inside the modal
        const deleteBtn = document.getElementById('deleteOrderBtn');
        if (deleteBtn) {
            deleteBtn.onclick = () => this.deleteOrder(order.id);
        }

        modal.style.display = 'block';
    }

    // ── Filters ───────────────────────────────────────────────────────────────

    applyFilters() {
        const search = document.getElementById('searchInput')?.value.toLowerCase() || '';
        const status = document.getElementById('statusFilter')?.value || '';

        this.filtered = this.orders.filter(o => {
            const matchSearch = !search ||
                o.orderNumber.toLowerCase().includes(search) ||
                o.customerName.toLowerCase().includes(search) ||
                o.phone.includes(search);
            const matchStatus = !status || o.status === status;
            return matchSearch && matchStatus;
        });

        this.renderOrders();
    }

    // ── Render orders table ───────────────────────────────────────────────────

    renderOrders() {
        const tbody = document.getElementById('ordersTableBody');
        if (!tbody) return;

        if (this.filtered.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" style="text-align:center;padding:2rem;color:#6b7280;">
                        Захиалга олдсонгүй
                    </td>
                </tr>`;
            return;
        }

        tbody.innerHTML = this.filtered.map(order => `
            <tr>
                <td>${order.orderNumber}</td>
                <td>${new Date(order.createdAt).toLocaleDateString('mn-MN')}</td>
                <td>
                    <div>${order.customerName}</div>
                    <div style="font-size:12px;color:#6b7280;">${order.phone}</div>
                </td>
                <td>${order.serviceName || order.serviceType}</td>
                <td>${order.totalPrice.toLocaleString()}₮</td>
                <td>
                    <select class="status-select status-${order.status}"
                        onchange="adminPanel.updateStatus(${order.id}, this.value)">
                        <option value="pending"   ${order.status === 'pending'   ? 'selected' : ''}>Хүлээгдэж байна</option>
                        <option value="confirmed" ${order.status === 'confirmed' ? 'selected' : ''}>Баталгаажсан</option>
                        <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Дууссан</option>
                        <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Цуцлагдсан</option>
                    </select>
                </td>
                <td class="actions">
                    <button class="btn btn-sm btn-primary" onclick="adminPanel.viewOrder(${order.id})">Харах</button>
                    <button class="btn btn-sm btn-danger"  onclick="adminPanel.deleteOrder(${order.id})">Устгах</button>
                </td>
            </tr>
        `).join('');
    }

    // ── Render stats ──────────────────────────────────────────────────────────

    renderStats() {
        const total     = this.orders.length;
        const pending   = this.orders.filter(o => o.status === 'pending').length;
        const completed = this.orders.filter(o => o.status === 'completed').length;
        const revenue   = this.orders
            .filter(o => o.status === 'completed')
            .reduce((sum, o) => sum + (o.totalPrice || 0), 0);

        const set = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.textContent = val;
        };

        set('totalOrders',     total);
        set('pendingOrders',   pending);
        set('completedOrders', completed);
        set('totalRevenue',    revenue.toLocaleString() + '₮');
    }

    // ── Status label ──────────────────────────────────────────────────────────

    statusLabel(status) {
        return {
            pending:   'Хүлээгдэж байна',
            confirmed: 'Баталгаажсан',
            completed: 'Дууссан',
            cancelled: 'Цуцлагдсан'
        }[status] || status;
    }

    // ── Notification ──────────────────────────────────────────────────────────

    notify(message, type = 'info') {
        const colors = { success: '#10b981', error: '#ef4444', warning: '#f59e0b', info: '#6366f1' };

        const el = document.createElement('div');
        el.textContent = message;
        el.style.cssText = `
            position: fixed; top: 20px; right: 20px; z-index: 10000;
            padding: 14px 20px; border-radius: 8px; color: white; font-weight: 500;
            background: ${colors[type] || colors.info};
            transform: translateX(120%); transition: transform 0.3s ease;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;

        document.body.appendChild(el);
        requestAnimationFrame(() => { el.style.transform = 'translateX(0)'; });

        setTimeout(() => {
            el.style.transform = 'translateX(120%)';
            setTimeout(() => el.remove(), 300);
        }, 3000);
    }
}

// ── Export to Excel ───────────────────────────────────────────────────────────

function exportOrders() {
    if (!adminPanel || adminPanel.orders.length === 0) {
        adminPanel?.notify('Экспортлох захиалга байхгүй', 'warning');
        return;
    }

    const rows = adminPanel.orders.map(o => ({
        'Захиалгын дугаар': o.orderNumber,
        'Харилцагч':        o.customerName,
        'Утас':             o.phone,
        'И-мэйл':          o.email || '',
        'Хаяг':            o.location,
        'Үйлчилгээ':       o.serviceName || o.serviceType,
        'Хэмжээ':          o.areaSize,
        'Үнэ':             o.totalPrice,
        'Төлөв':           o.status,
        'Огноо':           new Date(o.createdAt).toLocaleDateString('mn-MN'),
        'Нэмэлт':          o.notes || ''
    }));

    const ws  = XLSX.utils.json_to_sheet(rows);
    const wb  = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Захиалгууд');
    XLSX.writeFile(wb, `goe-orders-${new Date().toISOString().slice(0,10)}.xlsx`);
}

// ── Global helpers ────────────────────────────────────────────────────────────

function closeModal() {
    const modal = document.getElementById('orderModal');
    if (modal) modal.style.display = 'none';
}

function toggleLangDropdown() {
    document.getElementById('langMenu')?.classList.toggle('show');
}

document.addEventListener('click', function(e) {
    const dropdown = document.querySelector('.lang-dropdown');
    if (dropdown && !dropdown.contains(e.target)) {
        document.getElementById('langMenu')?.classList.remove('show');
    }
});

window.onclick = function(e) {
    const modal = document.getElementById('orderModal');
    if (e.target === modal) closeModal();
};

// ── Login form handler ────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function() {
    // Initialize admin panel
    window.adminPanel = new AdminPanel();

    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') lucide.createIcons();

    // Login form
    document.getElementById('loginForm')?.addEventListener('submit', async function(e) {
        e.preventDefault();

        const email    = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const errorDiv = document.getElementById('loginError');
        const btn      = this.querySelector('button[type="submit"]');

        btn.disabled    = true;
        btn.textContent = 'Нэвтэрч байна...';
        if (errorDiv) errorDiv.style.display = 'none';

        try {
            await login(email, password);
            window.adminPanel.showPanel();
            window.adminPanel.bindEvents();
            await window.adminPanel.loadOrders();
            if (typeof lucide !== 'undefined') lucide.createIcons();
        } catch {
            if (errorDiv) {
                errorDiv.textContent    = 'Имэйл эсвэл нууц үг буруу байна.';
                errorDiv.style.display  = 'block';
            }
            btn.disabled    = false;
            btn.textContent = 'Нэвтрэх';
        }
    });
});