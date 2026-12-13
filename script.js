/* =========================================
   Classic Wrist Watches — Cart & WhatsApp
   ========================================= */

(function () {
    'use strict';

    // ========== CONFIG ==========
    // ⚠️ REPLACE with your real Botswana WhatsApp number (country code 267, no + or 0)
    const STORE_PHONE = '26771234567';
    const STORE_NAME = 'Classic Wrist Watches · Selebi Phikwe Phase 1';

    // ========== PRODUCT CATALOG ==========
    // Prices in Botswana Pula (BWP)
    const products = [
        { id: 1, name: 'Classic Silver Kids',   category: 'kids',  price: 249.00, icon: 'fa-clock',             desc: 'Durable, water-resistant, easy-read dial' },
        { id: 2, name: 'Sporty Blue Boys',      category: 'boys',  price: 329.00, icon: 'fa-stopwatch',         desc: 'Rugged chronograph, silicone strap' },
        { id: 3, name: 'Rose Gold Girls',       category: 'girls', price: 299.00, icon: 'fa-clock',             desc: 'Elegant rose gold tone, floral dial' },
        { id: 4, name: 'Digital Camo Kids',     category: 'kids',  price: 199.00, icon: 'fa-digital-tachograph',desc: 'Shockproof, LED backlight, camo print' },
        { id: 5, name: 'Leather Classic Boys',  category: 'boys',  price: 419.00, icon: 'fa-clock',             desc: 'Genuine leather, minimalist design' },
        { id: 6, name: 'Butterfly Girls Watch', category: 'girls', price: 379.00, icon: 'fa-clock',             desc: 'Butterfly charm, pastel leather strap' },
        { id: 7, name: 'Racing Kids Watch',     category: 'kids',  price: 219.00, icon: 'fa-stopwatch',         desc: 'Fun racing design, easy buckle' },
        { id: 8, name: 'Diver Boys Pro',        category: 'boys',  price: 489.00, icon: 'fa-water',             desc: '200m water resistant, luminous hands' },
        { id: 9, name: 'Pearl Girls Classic',   category: 'girls', price: 349.00, icon: 'fa-clock',             desc: 'Pearl dial, stainless steel mesh' }
    ];

    // ========== STATE ==========
    let cart = [];
    let activeCategory = 'all';

    // ========== DOM ==========
    const productGrid     = document.getElementById('productGrid');
    const filterContainer = document.getElementById('filterContainer');
    const cartCountEl     = document.getElementById('cartCount');
    const cartTotalEl     = document.getElementById('cartTotal');
    const clearCartBtn    = document.getElementById('clearCartBtn');
    const whatsappBtn     = document.getElementById('whatsappOrderBtn');
    const toastEl         = document.getElementById('toast');

    // ========== HELPERS ==========
    function formatPrice(amount) {
        return 'P ' + amount.toFixed(2);
    }

    let toastTimeout;
    function showToast(message) {
        toastEl.textContent = message;
        toastEl.classList.add('show');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => toastEl.classList.remove('show'), 2200);
    }

    // ========== RENDER ==========
    function renderProducts() {
        const filtered = activeCategory === 'all'
            ? products
            : products.filter(p => p.category === activeCategory);

        if (filtered.length === 0) {
            productGrid.innerHTML =
                '<div class="no-products">' +
                '<i class="fas fa-search" style="font-size: 2rem; margin-bottom: 10px; display: block;"></i>' +
                'No watches in this category yet.' +
                '</div>';
            return;
        }

        productGrid.innerHTML = filtered.map(product => `
            <div class="product-card" data-id="${product.id}">
                <div class="product-img">
                    <i class="fas ${product.icon}"></i>
                </div>
                <div class="product-info">
                    <span class="product-tag">${product.category}</span>
                    <div class="product-name">${product.name}</div>
                    <div class="product-desc">${product.desc}</div>
                    <div class="product-price">${formatPrice(product.price)} <small>BWP</small></div>
                    <button class="btn-add"
                            data-id="${product.id}"
                            data-name="${product.name}"
                            data-price="${product.price}">
                        <i class="fas fa-cart-plus"></i> Add to cart
                    </button>
                </div>
            </div>
        `).join('');
    }

    // ========== CART ==========
    function updateCartUI() {
        const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
        const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0);
        cartCountEl.textContent = totalItems;
        cartTotalEl.innerHTML = `${formatPrice(totalPrice)} <small>BWP</small>`;
    }

    function addToCart(id, name, price) {
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ id, name, price: parseFloat(price), quantity: 1 });
        }
        updateCartUI();
        showToast(`✓ ${name} added to cart`);
    }

    function clearCart() {
        if (cart.length === 0) {
            showToast('Cart is already empty');
            return;
        }
        cart = [];
        updateCartUI();
        showToast('Cart cleared');
    }

    // ========== WHATSAPP CHECKOUT ==========
    function sendWhatsAppOrder() {
        if (cart.length === 0) {
            showToast('Your cart is empty. Add watches first.');
            return;
        }

        let message = '*New Order — Classic Wrist Watches*%0A%0A';
        message += `*Store:* ${STORE_NAME}%0A`;
        message += '*Location:* Selebi Phikwe Phase 1, Botswana%0A%0A';
        message += '*Order Details:*%0A';

        let total = 0;
        cart.forEach((item, i) => {
            const lineTotal = item.price * item.quantity;
            total += lineTotal;
            message += `${i + 1}. ${item.name} (x${item.quantity}) = ${formatPrice(lineTotal)}%0A`;
        });

        message += `%0A*Total: ${formatPrice(total)} BWP*%0A%0A`;
        message += 'Please confirm availability and pickup/delivery options. Thank you!';

        window.open(`https://wa.me/${STORE_PHONE}?text=${message}`, '_blank');
        showToast('Opening WhatsApp...');
    }

    // ========== FILTER ==========
    function setActiveCategory(category) {
        activeCategory = category;
        filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === category);
        });
        renderProducts();
    }

    // ========== EVENT LISTENERS ==========
    productGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-add');
        if (!btn) return;
        addToCart(
            parseInt(btn.dataset.id, 10),
            btn.dataset.name,
            btn.dataset.price
        );
    });

    filterContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (btn) setActiveCategory(btn.dataset.category);
    });

    clearCartBtn.addEventListener('click', clearCart);
    whatsappBtn.addEventListener('click', sendWhatsAppOrder);

    // ========== INIT ==========
    renderProducts();
    updateCartUI();
})();
