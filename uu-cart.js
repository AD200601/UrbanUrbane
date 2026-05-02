const currentPage = window.location.pathname;
if (currentPage.includes('uu-sale')) {
    localStorage.setItem('uu-last-shop-page', 'uu-sale.html');
} else if (currentPage.includes('uu-newcollec')) {
    localStorage.setItem('uu-last-shop-page', 'uu-newcollec.html');
}

function getCart() {
    return JSON.parse(localStorage.getItem('uu-cart')) || [];
}
 
function saveCart(cart) {
    localStorage.setItem('uu-cart', JSON.stringify(cart));
    updateCartBadge();
}

function addToCart(name, price, image) {
    const cart = getCart();
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name, price, image, qty: 1 });
    }
    saveCart(cart);
}
 
function removeFromCart(name) {
    let cart = getCart().filter(item => item.name !== name);
    saveCart(cart);
    renderCart();
}

function changeQty(name, delta) {
    let cart = getCart();
    const item = cart.find(i => i.name === name);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.name !== name);
    }
    saveCart(cart);
    renderCart();
}
 
function clearCart() {
    localStorage.removeItem('uu-cart');
    updateCartBadge();
    renderCart();
}
 
function updateCartBadge() {
    const cart = getCart();
    const total = cart.reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll('.cart-count-badge').forEach(el => {
        el.textContent = total;
        el.style.display = total > 0 ? 'flex' : 'none';
    });
}
 
function renderCart() {
    const container = document.getElementById('cart-items-container');
    const summaryEl = document.getElementById('cart-summary');
    const continueBtn = document.getElementById('continue-shopping-btn');

    if (continueBtn) {
        const lastPage = localStorage.getItem('uu-last-shop-page') || 'uu-newcollec.html';
        continueBtn.href = lastPage;
    }

    if (!container) return; 
 
    const cart = getCart();
 
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <svg xmlns="http://www.w3.org/2000/svg" height="64px" viewBox="0 -960 960 960" width="64px" fill="#555">
                    <path d="M223.5-103.5Q200-127 200-160t23.5-56.5Q247-240 280-240t56.5 23.5Q360-193 360-160t-23.5 56.5Q313-80 280-80t-56.5-23.5Zm400 0Q600-127 600-160t23.5-56.5Q647-240 680-240t56.5 23.5Q760-193 760-160t-23.5 56.5Q713-80 680-80t-56.5-23.5ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z"/>
                </svg>
                <h2>Your cart is empty</h2>
                <p>Add some items and come back!</p>
                <a href="uu-newcollec.html" class="cart-btn-primary">Shop New Collection</a>
                <a href="uu-sale.html" class="cart-btn-secondary">Browse Sale</a>
            </div>`;
        if (summaryEl) summaryEl.style.display = 'none';
        return;
    }

    if (summaryEl) summaryEl.style.display = 'block';
 
    let html = '';
    let subtotal = 0;
 
    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        html += `
        <div class="cart-item" id="item-${CSS.escape(item.name)}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='images/logo.png'">
            <div class="cart-item-info">
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-price">₹${item.price} per piece</p>
                <div class="cart-qty-controls">
                    <button class="qty-btn" onclick="changeQty('${item.name.replace(/'/g, "\\'")}', -1)">−</button>
                    <span class="qty-display">${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty('${item.name.replace(/'/g, "\\'")}', 1)">+</button>
                </div>
            </div>
            <div class="cart-item-right">
                <p class="cart-item-total">₹${itemTotal}</p>
                <button class="cart-remove-btn" onclick="removeFromCart('${item.name.replace(/'/g, "\\'")}')">
                    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor">
                        <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-272h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
                    </svg>
                    Remove
                </button>
            </div>
        </div>`;
    });
 
    container.innerHTML = html;
 
    const shipping = subtotal > 0 ? (subtotal >= 500 ? 0 : 49) : 0;
    const total = subtotal + shipping;
 
    document.getElementById('cart-subtotal').textContent = '₹' + subtotal;
    document.getElementById('cart-shipping').textContent = shipping === 0 ? 'FREE' : '₹' + shipping;
    document.getElementById('cart-total').textContent = '₹' + total;
 
    const freeShipNote = document.getElementById('free-ship-note');
    if (freeShipNote) {
        if (shipping > 0) {
            const needed = 500 - subtotal;
            freeShipNote.textContent = `Add ₹${needed} more for FREE shipping!`;
            freeShipNote.style.display = 'block';
        } else {
            freeShipNote.textContent = 'You have FREE shipping!';
            freeShipNote.style.display = 'block';
        }
    }
}
 
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    renderCart(); 
});

const burger = document.getElementById('burger');
        const navCenter = document.querySelector('.nav-center');
        const navRight = document.querySelector('.nav-right');
        
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            navCenter.classList.toggle('open');
            navRight.classList.toggle('open');
        });