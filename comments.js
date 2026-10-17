import { getCurrentUser } from './auth.js';

const COMMENTS_KEY = 'phuclong_comments';

export function initComments() {
    renderComments();
    
    const commentForm = document.getElementById('commentForm');
    if (commentForm) {
        commentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleAddComment();
        });
    }
}

function handleAddComment() {
    const currentUser = getCurrentUser();
    
    if (!currentUser) {
        alert("Bạn cần đăng nhập để đánh giá!");
        const loginModal = document.getElementById('loginModal');
        if (loginModal) {
            loginModal.classList.add('active');
        } else {
            window.location.href = 'login.html';
        }
        return;
    }

    const rating = document.getElementById('ratingInput').value;
    const content = document.getElementById('commentInput').value;

    const newComment = {
        author: currentUser.username,
        rating: Number(rating),
        content: content,
        date: new Date().toLocaleDateString('vi-VN')
    };

    const comments = getComments();
    comments.push(newComment);
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));

    document.getElementById('commentInput').value = '';
    renderComments();
}

function getComments() {
    const comments = localStorage.getItem(COMMENTS_KEY);
    return comments ? JSON.parse(comments) : [];
}

function renderComments() {
    const commentsListEl = document.getElementById('commentsList');
    if (!commentsListEl) return;
    const comments = getComments();

    if (comments.length === 0) {
        commentsListEl.innerHTML = '<p>Chưa có đánh giá nào. Hãy là người đầu tiên!</p>';
        return;
    }

    commentsListEl.innerHTML = '';
    
    comments.reverse().forEach(c => {
        const stars = '⭐'.repeat(c.rating);

        const commentHTML = `
            <div class="comment-item">
                <div class="comment-header">
                    <span class="comment-author">${c.author}</span>
                    <span class="comment-date">${c.date}</span>
                </div>
                <div class="comment-rating">${stars}</div>
                <div class="comment-content">${c.content}</div>
            </div>
        `;
        commentsListEl.insertAdjacentHTML('beforeend', commentHTML);
    });
}
