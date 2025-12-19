// Teacher Authentication Check
document.addEventListener('DOMContentLoaded', function() {
    const user = JSON.parse(localStorage.getItem('schoolsys_user') || '{}');
    
    // Check if user is logged in and is a teacher
    if (!user.id || user.role !== 'teacher') {
        window.location.href = 'teacher-login.html';
        return;
    }
    
    // Teacher info will be updated by the page-specific JS files (e.g., teacher-dashboard.js)
});

