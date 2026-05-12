// ── API ───────────────────────────────────────────────────────────────────────

const API_BASE_URL = '/api';

// ── Pricing ───────────────────────────────────────────────────────────────────

const prices = {
    apartment:    { small: 300000, medium: 350000, largeRate: 5150 },
    construction: { small: 350000, medium: 600000, largeRate: 5150 },
    office:       { small: 180000, medium: 350000, largeRate: 3350 },
    carpet:       80000,
    sofa:         80000
};

let calculatedTotal = 0;
let selectedServiceText = 'Айл гэр';

// ── Service selector ──────────────────────────────────────────────────────────

function selectService(type) {
    document.getElementById('serviceType').value = type;

    document.querySelectorAll('.service-option').forEach(opt => opt.classList.remove('active'));

    const iconMap = { apartment: 0, construction: 1, office: 2, carpet: 3, sofa: 4, planned: 5 };
    const options = document.querySelectorAll('.service-option');
    if (options[iconMap[type]]) {
        options[iconMap[type]].classList.add('active');
        selectedServiceText = options[iconMap[type]].querySelector('span')?.innerText || type;
    }

    const sizeInput = document.getElementById('areaSize');
    const label    = document.getElementById('areaLabel');
    if (type === 'carpet' || type === 'sofa') {
        if (label)    label.innerText      = 'Тоо ширхэг';
        if (sizeInput) sizeInput.placeholder = 'Ширхэг';
    } else {
        if (label)    label.innerText      = 'Талбайн хэмжээ (м²)';
        if (sizeInput) sizeInput.placeholder = 'м²';
    }

    calculatePrice();
}

// ── Price calculator ──────────────────────────────────────────────────────────

function calculatePrice() {
    const type = document.getElementById('serviceType')?.value || 'apartment';
    const size = parseFloat(document.getElementById('areaSize')?.value) || 0;
    const display = document.getElementById('totalPrice');

    if (type === 'planned') {
        calculatedTotal = 0;
        if (display) display.innerText = 'Үнийн санал';
        return;
    }

    let price = 0;

    if (type === 'apartment') {
        if      (size > 0  && size < 50)  price = prices.apartment.small;
        else if (size >= 50 && size <= 70) price = prices.apartment.medium;
        else if (size > 70)               price = size * prices.apartment.largeRate;
    } else if (type === 'construction') {
        if      (size > 0   && size < 50)  price = prices.construction.small;
        else if (size >= 50 && size <= 100) price = prices.construction.medium;
        else if (size > 100)               price = size * prices.construction.largeRate;
    } else if (type === 'office') {
        if      (size > 0   && size < 50)  price = prices.office.small;
        else if (size >= 50 && size <= 100) price = prices.office.medium;
        else if (size > 100)               price = size * prices.office.largeRate;
    } else if (type === 'carpet') {
        price = size * prices.carpet;
    } else if (type === 'sofa') {
        price = size * prices.sofa;
    }

    calculatedTotal = Math.ceil(price);
    if (display) display.innerText = calculatedTotal > 0 ? calculatedTotal.toLocaleString() + '₮' : '0₮';
}

// ── Order modal ───────────────────────────────────────────────────────────────

function openOrderModal() {
    const type  = document.getElementById('serviceType')?.value;
    const size  = parseFloat(document.getElementById('areaSize')?.value) || 0;
    const modal = document.getElementById('orderModal');

    if (!modal) return;

    if (type !== 'planned' && size <= 0) {
        showStatusMessage('Талбайн хэмжээ эсвэл тоо ширхэгээ оруулна уу.', 'error');
        return;
    }

    // Populate summary
    const modalService = document.getElementById('modalService');
    const modalSize    = document.getElementById('modalSize');
    const modalPrice   = document.getElementById('modalPrice');

    if (modalService) modalService.innerText = selectedServiceText;
    if (modalSize)    modalSize.innerText    = size > 0 ? size : '-';
    if (modalPrice)   modalPrice.innerText   = calculatedTotal > 0
        ? calculatedTotal.toLocaleString() + '₮'
        : 'Үнийн санал';

    // Set min date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const scheduledInput = document.querySelector('input[name="scheduledDate"]');
    if (scheduledInput) scheduledInput.min = tomorrow.toISOString().slice(0, 16);

    modal.classList.add('active');
}

function closeOrderModal() {
    document.getElementById('orderModal')?.classList.remove('active');
}

window.onclick = function(event) {
    const modal = document.getElementById('orderModal');
    if (event.target === modal) closeOrderModal();
};

// ── Order submit ──────────────────────────────────────────────────────────────

async function submitOrder(e) {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.target).entries());

    showLoadingState(true);

    const orderData = {
        customerName: data.customerName,
        phone:        data.phone,
        email:        data.email || '',
        location:     data.location,
        serviceType:  document.getElementById('serviceType').value,
        serviceName:  selectedServiceText,
        areaSize:     parseFloat(document.getElementById('areaSize').value) || 0,
        totalPrice:   calculatedTotal,
        scheduledDate: data.scheduledDate || null,
        notes:        data.message || ''
    };

    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(orderData)
        });

        const result = await response.json();
        console.log(result);

        if (response.ok && result.success) {
            closeOrderModal();
            e.target.reset();
            calculatePrice();

            // Only show AFTER modal closes, and only once
            setTimeout(() => {
                showStatusMessage(
                    `Захиалга амжилттай хүлээн авлаа! Дугаар: ${result.order.orderNumber}`,
                    'success'
                );
            }, 300);
        }
        else {
            const msg = result.details
                ? result.details.map(d => d.msg).join(', ')
                : result.error || 'Алдаа гарлаа';
            showStatusMessage(msg, 'error');
        }
    } catch (err) {
        console.error('Submit order error:', err);
        showStatusMessage('Захиалгад алдаа гарлаа. Дахин оролдож үзнэ үү.', 'error');
    } finally {
        showLoadingState(false);
    }
}

// ── UI helpers ────────────────────────────────────────────────────────────────

function showLoadingState(isLoading) {
    const btn = document.getElementById('submitOrder');
    if (btn) {
        btn.disabled    = isLoading;
        btn.textContent = isLoading ? 'Түр хүлээнүү...' : 'Захиалга илгээх';
    }
}

function showStatusMessage(message, type = 'info') {
    document.getElementById('_toast')?.remove();

    const toast = document.createElement('div');
    toast.id = '_toast';
    toast.textContent = message;

    document.body.appendChild(toast);

    toast.style.cssText = `
        position: fixed !important;
        bottom: 2rem !important;
        left: 50% !important;
        transform: translateX(-50%) !important;
        background: ${type === 'success' ? '#16a34a' : type === 'error' ? '#dc2626' : '#2563eb'} !important;
        color: #ffffff !important;
        padding: 1rem 2.5rem !important;
        border-radius: 12px !important;
        font-size: 1.1rem !important;
        font-weight: 700 !important;
        z-index: 99999 !important;
        box-shadow: 0 8px 32px rgba(0,0,0,0.4) !important;
        white-space: nowrap !important;
        pointer-events: none !important;
    `;

    setTimeout(() => toast.remove(), type === 'success' ? 5000 : 4000);
}

// ── Scroll reveal ─────────────────────────────────────────────────────────────

function reveal() {
    document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 150) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', reveal);
window.addEventListener('load', () => {
    reveal();
    calculatePrice();
});

// ── Nav helpers ───────────────────────────────────────────────────────────────

function toggleMenu() {
    const links = document.querySelector('.nav-links');
    if (!links) return;
    links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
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

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('popupForm');
    if (form) {
        form.addEventListener('submit', submitOrder);
    }
});

window.submitOrder = submitOrder;