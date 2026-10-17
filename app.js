import { loadItem } from "./api.js";
import { initAuth } from "./auth.js";
import { initComments } from "./comments.js";
import { updateCartBadge } from "./cart.js";

document.addEventListener('DOMContentLoaded', async () => {
    initAuth();
    updateCartBadge();
    window.addEventListener('storage', event => {
        if (event.key === 'phuclong_cart') updateCartBadge();
    });
    await loadItem();
    initComments();
});