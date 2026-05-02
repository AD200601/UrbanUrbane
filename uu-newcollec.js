function addToCart(name, price, img) {
    let cart = JSON.parse(localStorage.getItem('uu-cart')) || [];
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name, price, img, qty: 1 });
    }
    localStorage.setItem('uu-cart', JSON.stringify(cart));
}