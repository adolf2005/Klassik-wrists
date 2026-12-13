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

    if (!product) {
        container.innerHTML = `
            <div style="padding: 6rem 0; text-align:center;">
                <i class="fas fa-clock" style="font-size:3rem; color:var(--gold-light); display:block; margin-bottom:20px;"></i>
                <h1 style="font-size:1.6rem; font-weight:300; letter-spacing:2px; margin-bottom:16px;">Timepiece not found</h1>
                <a href="collection.html" class="btn btn-dark">Back to Collection</a>
            </div>`;
        return;
    }

    document.title = product.name + ' · Classic Wrist Watches';

    const specsHTML = Object.entries(product.specs).map(([k, v]) =>
        `<li><strong>${k.charAt(0).toUpperCase() + k.slice(1)}:</strong> ${v}</li>`
    ).join('');

    container.innerHTML = `
        <div class="product-detail">
            <div class="gallery">
                <i class="fas ${product.icon}"></i>
            </div>
            <div class="info">
                <div class="breadcrumb">
                    <a href="collection.html">Collection</a>
                    <span>/</span>
                    <a href="collection.html">${product.category}</a>
                    <span>/</span>
                    ${product.name}
                </div>
                <span class="detail-tag">${product.category}</span>
                <h1>${product.name}</h1>
                <div class="detail-price">${formatPrice(product.price)} <small>BWP</small></div>
                <p class="detail-desc">${product.longDesc}</p>
                <div class="specs">
                    <h3>Specifications</h3>
                    <ul>${specsHTML}</ul>
                </div>
                <div class="actions">
                    <button class="btn btn-dark" id="addToCartBtn">
                        <i class="fas fa-shopping-bag"></i> Add to Cart
                    </button>
                    <a href="cart.html" class="btn btn-gold">View Cart <i class="fas fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
    `;

    document.getElementById('addToCartBtn').addEventListener('click', () => {
        Cart.add(product.id, product.name, product.price);
        showToast(`✓ ${product.name} added`);
    });
})();
