/* =========================================
   Cart Page — Full review + WhatsApp checkout
   ========================================= */

(function () {
    'use strict';

    const container = document.getElementById('cartPageContainer');

    window.renderCartPage = function () {
        const { cart, total, count } = Cart.totals();

 // Inside renderCartPage(), replace the item-img block:
const product = PRODUCTS.find(p => p.id === item.id);
const imgMarkup = product && product.image
    ? `<img src="${product.image}" alt="${item.name}"
            onerror="this.style.display='none'; this.parentNode.innerHTML='<i class=\\'fas ${product.icon}\\'></i>';" />`
    : `<i class="fas fa-clock"></i>`;

// Then use in the template:
`<a href="product.html?slug=${product ? product.slug : ''}" class="item-img">
    ${imgMarkup}
</a>`

        const itemsHTML = cart.map(item => {
            const product = PRODUCTS.find(p => p.id === item.id);
            const icon = product ? product.icon : 'fa-clock';
            return `
                <div class="cart-item" data-id="${item.id}">
                    <a href="product.html?slug=${product ? product.slug : ''}" class="item-img">
                        <i class="fas ${icon}"></i>
                    </a>
                    <div>
                        <a href="product.html?slug=${product ? product.slug : ''}"><div class="item-name">${item.name}</div></a>
                        <div class="item-price">${formatPrice(item.price)} each</div>
                        <div class="item-controls">
                            <button class="qty-btn" data-qty="-1"><i class="fas fa-minus"></i></button>
                            <span class="qty-value">${item.quantity}</span>
                            <button class="qty-btn" data-qty="1"><i class="fas fa-plus"></i></button>
                        </div>
                        <button class="remove-btn" data-remove><i class="fas fa-trash-alt"></i> Remove</button>
                    </div>
                    <div class="item-total">${formatPrice(item.price * item.quantity)}</div>
                </div>
            `;
        }).join('');

        container.innerHTML = `
            <div class="cart-page">
                <div class="cart-items">${itemsHTML}</div>
                <div class="cart-summary-panel">
                    <h2>Order Summary</h2>
                    <div class="line"><span>Items</span><span>${count}</span></div>
                    <div class="line"><span>Subtotal</span><span>${formatPrice(total)}</span></div>
                    <div class="line"><span>Pickup / Delivery</span><span>To be confirmed</span></div>
                    <div class="line total"><span>Total</span><span>${formatPrice(total)} <small>BWP</small></span></div>
                    <button class="btn btn-wa btn-block" data-whatsapp-order style="margin-top:20px;">
                        <i class="fab fa-whatsapp"></i> Order via WhatsApp
                    </button>
                    <a href="collection.html" class="btn btn-block" style="margin-top:10px;">Continue Shopping</a>
                </div>
            </div>
        `;

        // Re-bind WhatsApp button (since it's dynamic)
        container.querySelectorAll('[data-whatsapp-order]').forEach(btn => {
            btn.addEventListener('click', window.sendWhatsAppOrder);
        });

        // Quantity & remove handlers
        container.querySelectorAll('.cart-item').forEach(itemEl => {
            const id = parseInt(itemEl.dataset.id, 10);

            itemEl.querySelectorAll('.qty-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const delta = parseInt(btn.dataset.qty, 10);
                    const current = Cart.get().find(i => i.id === id);
                    if (!current) return;
                    Cart.updateQty(id, current.quantity + delta);
                    renderCartPage();
                });
            });

            const removeBtn = itemEl.querySelector('[data-remove]');
            if (removeBtn) {
                removeBtn.addEventListener('click', () => {
                    Cart.remove(id);
                    showToast('Item removed');
                    renderCartPage();
                });
            }
        });

        // Refresh header badges
        window.dispatchEvent(new Event('cart:updated'));
    };

    renderCartPage();

    // Re-render on cart clear from cart-bar
    window.addEventListener('cart:updated', () => {
        // Only re-render if we're not the ones who triggered it
        // (safe: just re-render, cheap)
        if (document.getElementById('cartPageContainer')) renderCartPage();
    });
})();
