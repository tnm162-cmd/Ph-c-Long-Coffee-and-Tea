const CART_KEY = 'phuclong_cart';

export function getCart() {
    const storedCart = localStorage.getItem(CART_KEY);
    if (!storedCart) return [];

    try {
        const cart = JSON.parse(storedCart);
        if (!Array.isArray(cart)) {
            console.error('Dữ liệu giỏ hàng không hợp lệ.');
            return [];
        }
        return cart.filter(item =>
            item &&
            Number.isFinite(Number(item.id)) &&
            typeof item.name === 'string' &&
            Number.isFinite(Number(item.price)) &&
            Number.isFinite(Number(item.quantity)) &&
            Number(item.quantity) > 0
        ).map(item => ({ ...item, id: Number(item.id), price: Number(item.price), quantity: Number(item.quantity) }));
    } catch (error) {
        console.error('Không thể đọc dữ liệu giỏ hàng:', error);
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge(cart);
    window.dispatchEvent(new CustomEvent('phuclong-cart-updated'));
}

export function addToCart(product) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === Number(product.id));

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: Number(product.id),
            name: product.name,
            price: Number(product.price),
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);
}

export function changeCartQuantity(productId, change) {
    const cart = getCart();
    const item = cart.find(cartItem => cartItem.id === Number(productId));
    if (!item) return;

    item.quantity += change;
    saveCart(cart.filter(cartItem => cartItem.quantity > 0));
}

export function removeFromCart(productId) {
    saveCart(getCart().filter(item => item.id !== Number(productId)));
}

export function clearCart() {
    saveCart([]);
}

export function updateCartBadge(cart = getCart()) {
    const badge = document.getElementById('cart-count');
    if (!badge) return;

    const count = cart.reduce((total, item) => total + item.quantity, 0);
    badge.textContent = String(count);
    badge.hidden = count === 0;
    badge.setAttribute('aria-label', `${count} món trong giỏ hàng`);
}
