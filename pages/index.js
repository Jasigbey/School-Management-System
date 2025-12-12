document.addEventListener('DOMContentLoaded', () => {
    // Login form handling (client-side demo)
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailEl = document.getElementById('email');
            const passwordEl = document.getElementById('password');
            const errorEl = document.getElementById('loginError');
            const email = emailEl ? emailEl.value.trim() : '';
            const password = passwordEl ? passwordEl.value : '';

            // Basic validation
            if (!email || !password) {
                if (errorEl) errorEl.textContent = 'Please enter email and password.';
                return;
            }
            if (!email.includes('@')) {
                if (errorEl) errorEl.textContent = 'Please enter a valid email.';
                return;
            }

            // Demo authentication: save to localStorage and redirect to dashboard (placeholder)
            try {
                localStorage.setItem('schoolsys_user', JSON.stringify({ email }));
            } catch (err) {
                // ignore storage errors
            }

            // For now redirect to a simple page (SSMP.html) or reload
            const redirectTo = 'SSMP.html';
            window.location.href = redirectTo;
        });
    }
    
});
