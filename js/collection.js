/* =========================================
   Collection Page — Filter + Render
   ========================================= */

(function () {
    'use strict';

    const grid = document.getElementById('productGrid');
    const filterContainer = document.getElementById('filterContainer');
    const countEl = document.getElementById('productCount');
    let activeCategory = 'all';

    function render() {
        const filtered = activeCategory === 'all'
            ? PRODUCTS
            : PRODUCTS.filter(p => p.category === activeCategory);

        countEl.textContent = filtered.length + ' timepiece' + (filtered.length === 1 ? '' : 's');

        if (filtered.length === 0) {
            grid.innerHTML = `<div class="no-products"><i class="fas fa-search"></i>No timepieces in this category yet.</div>`;
            return;
        }

        grid.innerHTML = filtered.map(p => `
            <div class="product-card" data-id="${p.id}">
                <a href="product.html?slug=${p.slug}" class="product-img"><i class="fas ${p.icon}"></i></a>
                <div class="product-info">
                    <span class="product-tag">${p.category}</span>
                    <a href="product.html?slug=${p.slug}"><div class="product-name">${p.name}</div></a>
                    <div class="product-desc">${p.desc}</div>
                    <div class="product-price">${formatPrice(p.price)} <small>BWP</small></div>
                    <button class="btn btn-dark btn-block" data-add="${p.id}">
                        <i class="fas fa-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }

    grid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-add]');
        if (!btn) return;
        const id = parseInt(btn.dataset.add, 10);
        const product = PRODUCTS.find(p => p.id === id);
        if (!product) return;
        Cart.add(product.id, product.name, product.price);
        showToast(`✓ ${product.name} added`);
    });

    filterContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        activeCategory = btn.dataset.category;
        filterContainer.querySelectorAll('.filter-btn').forEach(b =>
            b.classList.toggle('active', b.dataset.category === activeCategory)
        );
        render();
    });

    render();
})();
grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-id="${p.id}">
        <a href="product.html?slug=${p.slug}" class="product-img">
            <img src="${p.image}" alt="${p.name}" loading="lazy"
                 onerror="this.style.display='none'; this.parentNode.innerHTML='<i class=\\'fas ${p.icon}\\'></i>';">
        </a>
        <div class="product-info">
            <span class="product-tag">${p.category}</span>
            <a href="product.html?slug=${p.slug}"><div class="product-name">${p.name}</div></a>
            <div class="product-desc">${p.desc}</div>
            <div class="product-price">${formatPrice(p.price)} <small>BWP</small></div>
            <button class="btn btn-dark btn-block" data-add="${p.id}">
                <i class="fas fa-plus"></i> Add to Cart
            </button>
        </div>
    </div>
`).join('');
