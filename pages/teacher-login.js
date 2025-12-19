document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('teacherLoginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const teacherIdEl = document.getElementById('teacherId');
            const passwordEl = document.getElementById('password');
            const errorEl = document.getElementById('loginError');
            const teacherId = teacherIdEl ? teacherIdEl.value.trim() : '';
            const password = passwordEl ? passwordEl.value : '';

            // Basic validation
            if (!teacherId || !password) {
                if (errorEl) errorEl.textContent = 'Please enter Teacher ID/Email and password.';
                return;
            }

            // Demo authentication: save to localStorage and redirect to teacher dashboard
            try {
                // Sanitize teacher ID - remove any invalid characters
                const cleanTeacherId = teacherId.replace(/[\\\/\x00-\x1F\x7F]/g, '').trim();
                
                if (!cleanTeacherId || cleanTeacherId.length === 0) {
                    if (errorEl) errorEl.textContent = 'Please enter a valid Teacher ID/Email.';
                    return;
                }
                
                // Generate a proper teacher name from ID if it's an email
                let teacherName = 'Teacher User';
                if (cleanTeacherId.includes('@')) {
                    // Extract name from email (part before @)
                    const emailParts = cleanTeacherId.split('@');
                    if (emailParts[0]) {
                        teacherName = emailParts[0].split('.').map(part => 
                            part.charAt(0).toUpperCase() + part.slice(1)
                        ).join(' ');
                    }
                } else if (cleanTeacherId.startsWith('TCH-')) {
                    teacherName = 'Teacher ' + cleanTeacherId;
                }
                
                localStorage.setItem('schoolsys_user', JSON.stringify({ 
                    id: cleanTeacherId, 
                    role: 'teacher',
                    name: teacherName,
                    email: cleanTeacherId.includes('@') ? cleanTeacherId : cleanTeacherId + '@school.com'
                }));
                
                // Redirect to teacher dashboard
                window.location.href = 'teacher-dashboard.html';
            } catch (err) {
                console.error('Login error:', err);
                if (errorEl) errorEl.textContent = 'Login failed. Please try again.';
            }
        });
    }
});

