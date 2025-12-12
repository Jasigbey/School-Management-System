// Authentication check for student pages
(function() {
    const userData = JSON.parse(localStorage.getItem('schoolsys_user') || '{}');
    if (!userData.role || userData.role !== 'student') {
        window.location.href = 'student-login.html';
    }
})();

