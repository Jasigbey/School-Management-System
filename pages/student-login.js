document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('studentLoginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const studentIdEl = document.getElementById('studentId');
            const passwordEl = document.getElementById('password');
            const errorEl = document.getElementById('loginError');
            const studentId = studentIdEl ? studentIdEl.value.trim() : '';
            const password = passwordEl ? passwordEl.value : '';

            // Basic validation
            if (!studentId || !password) {
                if (errorEl) errorEl.textContent = 'Please enter Student ID and password.';
                return;
            }

            // Demo authentication: save to localStorage and redirect to student dashboard
            try {
                localStorage.setItem('schoolsys_user', JSON.stringify({ 
                    id: studentId, 
                    role: 'student',
                    name: 'Student User' // In real app, this would come from the server
                }));
                
                // Redirect to student dashboard
                window.location.href = 'student-dashboard.html';
            } catch (err) {
                if (errorEl) errorEl.textContent = 'Login failed. Please try again.';
            }
        });
    }
});

