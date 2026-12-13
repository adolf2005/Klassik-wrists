/* =========================================
   Product Detail Page
   ========================================= */

(function () {
    'use strict';

    const container = document.getElementById('productDetail');

    // Get slug from query string
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const product = PRODUCTS.find(p => p.slug === slug);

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

    document.getElementById('addToCartBtn').addEventListener('click', () => {
        Cart.add(product.id, product.name, product.price);
        showToast(`✓ ${product.name} added`);
    });
})();
