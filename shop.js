import {
    changeCartQuantity,
    clearCart,
    getCart,
    removeFromCart
} from './cart.js';

const formatPrice = amount => `${Number(amount).toLocaleString('vi-VN')} ₫`;

function createQuantityControl(item) {
    const control = document.createElement('div');
    control.className = 'quantity-control';
    control.setAttribute('aria-label', `Số lượng ${item.name}`);

    const decrease = document.createElement('button');
    decrease.type = 'button';
    decrease.textContent = '−';
    decrease.setAttribute('aria-label', `Giảm số lượng ${item.name}`);
    decrease.addEventListener('click', () => changeCartQuantity(item.id, -1));

    const quantity = document.createElement('span');
    quantity.className = 'quantity-value';
    quantity.textContent = String(item.quantity);
    quantity.setAttribute('aria-live', 'polite');

    const increase = document.createElement('button');
    increase.type = 'button';
    increase.textContent = '+';
    increase.setAttribute('aria-label', `Tăng số lượng ${item.name}`);
    increase.addEventListener('click', () => changeCartQuantity(item.id, 1));

    control.append(decrease, quantity, increase);
    return control;
}

function renderShop() {
    const cart = getCart();
    const menu = document.getElementById('shop-menu');
    const cartLines = document.getElementById('cart-lines');
    const emptyMessage = document.getElementById('shop-empty');
    const checkoutButton = document.getElementById('btn-open-checkout');
    const cartSum = document.getElementById('cart-sum');

    menu.replaceChildren();
    cartLines.replaceChildren();
    emptyMessage.hidden = cart.length > 0;

    cart.forEach(item => {
        const card = document.createElement('article');
        card.className = 'menu-card';

        const image = document.createElement('img');
        image.src = item.image || '';
        image.alt = item.name;

        const info = document.createElement('div');
        info.className = 'menu-card-info';

        const name = document.createElement('h3');
        name.textContent = item.name;

        const price = document.createElement('p');
        price.className = 'menu-card-price';
        price.textContent = formatPrice(item.price);

        info.append(name, price, createQuantityControl(item));
        card.append(image, info);
        menu.append(card);

        const line = document.createElement('li');
        line.className = 'cart-line';

        const details = document.createElement('div');
        const lineName = document.createElement('div');
        lineName.className = 'cart-line-name';
        lineName.textContent = item.name;
        const linePrice = document.createElement('div');
        linePrice.className = 'cart-line-price';
        linePrice.textContent = `${item.quantity} × ${formatPrice(item.price)}`;
        details.append(lineName, linePrice);

        const actions = document.createElement('div');
        actions.className = 'cart-actions';
        actions.append(createQuantityControl(item));

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'remove-item';
        remove.innerHTML = '<i class="fa-solid fa-trash" aria-hidden="true"></i>';
        remove.setAttribute('aria-label', `Xóa ${item.name} khỏi giỏ hàng`);
        remove.addEventListener('click', () => removeFromCart(item.id));
        actions.append(remove);

        line.append(details, actions);
        cartLines.append(line);
    });

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartSum.textContent = formatPrice(total);
    checkoutButton.disabled = cart.length === 0;
}

function closeModal(modal) {
    modal.hidden = true;
}

document.addEventListener('DOMContentLoaded', () => {
    const checkoutModal = document.getElementById('modal-checkout');
    const completeModal = document.getElementById('complete-modal');
    const checkoutForm = document.getElementById('form-checkout');

    renderShop();
    window.addEventListener('phuclong-cart-updated', renderShop);
    window.addEventListener('storage', event => {
        if (event.key === 'phuclong_cart') renderShop();
    });

    document.getElementById('btn-open-checkout').addEventListener('click', () => {
        checkoutModal.hidden = false;
        checkoutForm.elements.name.focus();
    });

    document.getElementById('checkout-cancel').addEventListener('click', () => closeModal(checkoutModal));
    document.querySelector('[data-close-checkout]').addEventListener('click', () => closeModal(checkoutModal));
    document.querySelector('[data-close-complete]').addEventListener('click', () => closeModal(completeModal));
    document.getElementById('complete-close').addEventListener('click', () => closeModal(completeModal));

    checkoutForm.addEventListener('submit', event => {
        event.preventDefault();
        const cart = getCart();
        if (cart.length === 0) {
            closeModal(checkoutModal);
            renderShop();
            return;
        }

        const formData = new FormData(checkoutForm);
        const ordersKey = 'phuclong_orders';
        let orders = [];
        const storedOrders = localStorage.getItem(ordersKey);
        if (storedOrders) {
            try {
                const parsedOrders = JSON.parse(storedOrders);
                if (Array.isArray(parsedOrders)) orders = parsedOrders;
                else console.error('Dữ liệu lịch sử đơn hàng không hợp lệ.');
            } catch (error) {
                console.error('Không thể đọc lịch sử đơn hàng:', error);
            }
        }

        orders.push({
            id: Date.now(),
            name: String(formData.get('name')).trim(),
            phone: String(formData.get('phone')).trim(),
            notes: String(formData.get('notes')).trim(),
            items: cart,
            total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
            createdAt: new Date().toISOString()
        });

        try {
            localStorage.setItem(ordersKey, JSON.stringify(orders));
        } catch (error) {
            console.error('Không thể lưu đơn hàng:', error);
            window.alert('Không thể lưu đơn hàng. Vui lòng thử lại!');
            return;
        }

        checkoutForm.reset();
        closeModal(checkoutModal);
        clearCart();
        completeModal.hidden = false;
    });
});
