const USERS_KEY = 'phuclong_users';
const CURRENT_USER_KEY = 'phuclong_current_user';

export function initAuth() {
    updateAuthUI();
}

function getUsers() {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
}

export function getCurrentUser() {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
}

export function register(username, password) {
    const users = getUsers();
    
    const isExist = users.some(u => u.username === username);
    if (isExist) {
        alert("Tên đăng nhập đã tồn tại!");
        return false;
    }

    users.push({ username, password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    alert("Đăng ký thành công! Bạn có thể đăng nhập ngay.");
    return true;
}

export function login(username, password) {
    const users = getUsers();
    
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
        updateAuthUI();
        alert("Đăng nhập thành công!");
        return true;
    } else {
        alert("Sai tên đăng nhập hoặc mật khẩu!");
        return false;
    }
}

export function logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
    updateAuthUI();
}

export function updateAuthUI() {
    const authSection = document.getElementById('authSection');
    if (!authSection) return;
    const currentUser = getCurrentUser();

    if (currentUser) {
        authSection.innerHTML = `
            <div class="user-info">
                <span>Xin chào, ${currentUser.username}!</span>
                <button id="logoutBtn" class="btn btn-outline">Đăng xuất</button>
            </div>
        `;
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) logoutBtn.addEventListener('click', logout);
    } else {
        authSection.innerHTML = `
            <button id="loginBtn" class="btn btn-outline">Đăng nhập</button>
            <button id="registerBtn" class="btn btn-primary">Đăng ký</button>
        `;
        
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => {
                const loginModal = document.getElementById('loginModal');
                if (loginModal) {
                    loginModal.classList.add('active');
                } else {
                    window.location.href = 'login.html';
                }
            });
        }
        const registerBtn = document.getElementById('registerBtn');
        if (registerBtn) {
            registerBtn.addEventListener('click', () => {
                const registerModal = document.getElementById('registerModal');
                if (registerModal) {
                    registerModal.classList.add('active');
                } else {
                    window.location.href = 'login.html';
                }
            });
        }
    }
}
