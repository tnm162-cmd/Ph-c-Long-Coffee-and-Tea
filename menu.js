import { addToCart } from './cart.js';

export function renderMenu(items) {
    const itemList = document.getElementById('itemList');
    if (!itemList) return;

    itemList.replaceChildren();

    if (!Array.isArray(items) || items.length === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.textContent = 'Không tìm thấy sản phẩm nào.';
        emptyMessage.style.gridColumn = '1 / -1';
        emptyMessage.style.textAlign = 'center';
        itemList.append(emptyMessage);
        return;
    }

    items.forEach(item => {
        const formattedPrice = Number(item.price ?? 0).toLocaleString('vi-VN') + ' đ';
        const card = document.createElement('article');
        card.className = 'item-cards';

        const image = document.createElement('img');
        image.src = item.image;
        image.alt = item.name;
        image.className = 'item-img';

        const info = document.createElement('div');
        info.className = 'item-info';

        const title = document.createElement('h3');
        title.className = 'item-title';
        title.textContent = item.name;

        const price = document.createElement('div');
        price.className = 'item-price';
        price.textContent = formattedPrice;

        const button = document.createElement('button');
        button.className = 'item-btn';
        button.type = 'button';
        button.textContent = 'Đặt mua';
        button.addEventListener('click', () => {
            addToCart(item);
            button.textContent = 'Đã thêm vào giỏ';
            window.setTimeout(() => {
                button.textContent = 'Đặt mua';
            }, 1200);
        });

        info.append(title, price, button);
        card.append(image, info);
        itemList.append(card);
    });
}
