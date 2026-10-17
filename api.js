import { renderMenu } from './menu.js';

export async function loadItem() {
    try {
        const response = await fetch('./data/menu.json');
        const items = await response.json();

        const loading = document.getElementById('loading');
        if (loading) loading.style.display = 'none';

        renderMenu(items);
    } catch (error) {
        console.error('Lỗi tải sản phẩm:', error);
        const loading = document.getElementById('loading');
        if (loading) loading.textContent = 'Không thể tải dữ liệu!';
    }
}