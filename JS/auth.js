// Auth state management
function updateNavigation() {
    const userEmail = localStorage.getItem('userEmail');
    const navLinks = document.querySelectorAll('nav ul li:last-child a');
    
    navLinks.forEach(link => {
        if (userEmail) {
            link.textContent = 'Logout';
            link.href = '#';
            link.onclick = function(e) {
                e.preventDefault();
                logout();
            };
        } else {
            link.textContent = 'LogIn';
            link.href = '../HTML/signup-login.html';
            link.onclick = null;
        }
    });
}

function logout() {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    alert('Successfully logged out!');
    updateNavigation();
    window.location.href = '../index.html';
}

// Run on page load
document.addEventListener('DOMContentLoaded', updateNavigation);
