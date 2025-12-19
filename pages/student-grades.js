// Student Grades Page Functionality

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initProfileButton();
    initNotificationButton();
    initBackButton();
    initTermFilter();
    initSearchBar();
    initTableInteractions();
    initExportFunctionality();
    calculateGPA();
});

// Initialize profile button dropdown
function initProfileButton() {
    const profileBtn = document.querySelector('.profile-button');
    if (!profileBtn) return;

    const newBtn = profileBtn.cloneNode(true);
    profileBtn.parentNode.replaceChild(newBtn, profileBtn);

    const studentData = JSON.parse(localStorage.getItem('schoolsys_user') || '{}');
    const studentName = studentData.name || 'Prince Mensah';
    const studentEmail = studentData.email || 'prince.mensah@school.com';

    let dropdown = document.getElementById('profile-dropdown');
    if (!dropdown) {
        dropdown = document.createElement('div');
        dropdown.id = 'profile-dropdown';
        dropdown.className = 'dropdown-menu';
        dropdown.innerHTML = `
            <div class="dropdown-header">
                <div class="profile-info">
                    <i class="fa fa-user-circle" style="font-size: 40px; color: #0f2a3b;"></i>
                    <div>
                        <strong>${studentName}</strong>
                        <p>${studentEmail}</p>
                    </div>
                </div>
            </div>
            <div class="dropdown-content">
                <a href="student-profile.html" class="dropdown-item">
                    <i class="fa fa-user"></i> My Profile
                </a>
                <a href="#" class="dropdown-item" onclick="showSettings()">
                    <i class="fa fa-cog"></i> Settings
                </a>
                <a href="#" class="dropdown-item" onclick="showHelp()">
                    <i class="fa fa-question-circle"></i> Help & Support
                </a>
                <hr style="margin: 10px 0; border: none; border-top: 1px solid #e0e0e0;">
                <a href="#" class="dropdown-item" onclick="logout()">
                    <i class="fa fa-sign-out-alt"></i> Logout
                </a>
            </div>
        `;
        document.body.appendChild(dropdown);
    }

    newBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isVisible = dropdown.style.display === 'block' || window.getComputedStyle(dropdown).display === 'block';
        dropdown.style.display = isVisible ? 'none' : 'block';
        dropdown.style.zIndex = '20000';
        
        const notificationDropdown = document.getElementById('notification-dropdown');
        if (notificationDropdown) {
            notificationDropdown.style.display = 'none';
        }
    });

    document.addEventListener('click', (e) => {
        if (!newBtn.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });
}

// Initialize notification button dropdown
function initNotificationButton() {
    const notificationBtn = document.querySelector('.notification-button');
    if (!notificationBtn) return;

    const newBtn = notificationBtn.cloneNode(true);
    notificationBtn.parentNode.replaceChild(newBtn, notificationBtn);

    let dropdown = document.getElementById('notification-dropdown');
    if (!dropdown) {
        dropdown = document.createElement('div');
        dropdown.id = 'notification-dropdown';
        dropdown.className = 'dropdown-menu';
        dropdown.innerHTML = `
            <div class="dropdown-header">
                <h3>Notifications</h3>
                <button class="mark-all-read" onclick="markAllNotificationsRead()">Mark all as read</button>
            </div>
            <div class="dropdown-content">
                <div class="notification-item unread">
                    <i class="fa fa-graduation-cap"></i>
                    <div class="notification-text">
                        <strong>New Grade Posted</strong>
                        <p>Your Mathematics grade has been updated</p>
                        <span class="notification-time">2 hours ago</span>
                    </div>
                </div>
                <div class="notification-item">
                    <i class="fa fa-trophy"></i>
                    <div class="notification-text">
                        <strong>Grade Improvement</strong>
                        <p>Your Science grade improved to A</p>
                        <span class="notification-time">1 day ago</span>
                    </div>
                </div>
            </div>
            <div class="dropdown-footer">
                <a href="student-announcements.html">View All Notifications</a>
            </div>
        `;
        document.body.appendChild(dropdown);
    }

    newBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isVisible = dropdown.style.display === 'block' || window.getComputedStyle(dropdown).display === 'block';
        dropdown.style.display = isVisible ? 'none' : 'block';
        dropdown.style.zIndex = '20000';
        
        const profileDropdown = document.getElementById('profile-dropdown');
        if (profileDropdown) {
            profileDropdown.style.display = 'none';
        }
    });

    document.addEventListener('click', (e) => {
        if (!newBtn.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });
}

// Initialize back button
function initBackButton() {
    const backBtn = document.querySelector('.back-button');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.href = 'student-dashboard.html';
        });
    }
}

// Initialize term filter
function initTermFilter() {
    const termFilter = document.querySelector('select');
    if (termFilter) {
        termFilter.addEventListener('change', () => {
            filterTableByTerm(termFilter.value);
        });
    }
}

// Filter table by term
function filterTableByTerm(term) {
    const table = document.querySelector('table tbody');
    if (!table) return;

    // For now, just show all rows if "All Terms" is selected
    // In a real implementation, you would filter based on term data
    const rows = table.querySelectorAll('tr');
    if (term === 'All Terms') {
        rows.forEach(row => {
            row.style.display = '';
        });
    } else {
        // Filter logic would go here based on term
        showNotification(`Filtered by: ${term}`, 'info');
    }
}

// Initialize search bar
function initSearchBar() {
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            searchTable(searchTerm);
        });
    }
}

// Search table
function searchTable(searchTerm) {
    const table = document.querySelector('table tbody');
    if (!table) return;

    const rows = table.querySelectorAll('tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Initialize table interactions
function initTableInteractions() {
    const table = document.querySelector('table');
    if (!table) return;

    // Make rows clickable to show details
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        row.style.cursor = 'pointer';
        row.addEventListener('click', () => {
            showGradeDetails(row);
        });
    });

    // Add hover effect
    rows.forEach(row => {
        row.addEventListener('mouseenter', () => {
            row.style.backgroundColor = '#f8f9fa';
        });
        row.addEventListener('mouseleave', () => {
            row.style.backgroundColor = '';
        });
    });
}

// Show grade details
function showGradeDetails(row) {
    const cells = row.querySelectorAll('td');
    const subject = cells[0].textContent.trim();
    const teacher = cells[1].textContent.trim();
    const assignment = cells[2].textContent.trim();
    const score = cells[3].textContent.trim();
    const grade = cells[4].textContent.trim();
    const date = cells[5].textContent.trim();

    const modal = document.createElement('div');
    modal.className = 'grades-modal';
    modal.innerHTML = `
        <div class="grades-modal-content">
            <div class="grades-modal-header">
                <h3>Grade Details</h3>
                <button class="grades-modal-close">&times;</button>
            </div>
            <div class="grades-modal-body">
                <div style="display: grid; gap: 15px;">
                    <div>
                        <strong>Subject:</strong> ${subject}
                    </div>
                    <div>
                        <strong>Teacher:</strong> ${teacher}
                    </div>
                    <div>
                        <strong>Assignment:</strong> ${assignment}
                    </div>
                    <div>
                        <strong>Score:</strong> ${score}
                    </div>
                    <div>
                        <strong>Grade:</strong> ${grade}
                    </div>
                    <div>
                        <strong>Date:</strong> ${date}
                    </div>
                </div>
            </div>
            <div class="grades-modal-footer">
                <button class="btn btn-primary" onclick="this.closest('.grades-modal').remove()">Close</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('.grades-modal-close').addEventListener('click', () => {
        modal.remove();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Calculate GPA from grades
function calculateGPA() {
    const table = document.querySelector('table tbody');
    if (!table) return;

    const rows = table.querySelectorAll('tr');
    let totalPoints = 0;
    let count = 0;

    rows.forEach(row => {
        const gradeCell = row.querySelector('td:nth-child(5)');
        if (gradeCell) {
            const gradeText = gradeCell.textContent.trim();
            const grade = gradeText.replace(/[^A-F+-]/g, ''); // Extract just the grade letter
            const points = gradeToPoints(grade);
            if (points !== null) {
                totalPoints += points;
                count++;
            }
        }
    });

    if (count > 0) {
        const gpa = (totalPoints / count).toFixed(2);
        // Update GPA display if needed
        const gpaDisplay = document.querySelector('div[style*="Current GPA"]');
        if (gpaDisplay) {
            const gpaValue = gpaDisplay.previousElementSibling;
            if (gpaValue) {
                gpaValue.textContent = gpa;
            }
        }
    }
}

// Convert grade to points
function gradeToPoints(grade) {
    const gradeMap = {
        'A+': 4.0, 'A': 4.0, 'A-': 3.7,
        'B+': 3.3, 'B': 3.0, 'B-': 2.7,
        'C+': 2.3, 'C': 2.0, 'C-': 1.7,
        'D+': 1.3, 'D': 1.0, 'D-': 0.7,
        'F': 0.0
    };
    return gradeMap[grade] !== undefined ? gradeMap[grade] : null;
}

// Initialize export functionality
function initExportFunctionality() {
    const header = document.querySelector('.content-section h2');
    if (header && !document.querySelector('.export-grades-btn')) {
        // Make header a flex container
        header.style.display = 'flex';
        header.style.justifyContent = 'space-between';
        header.style.alignItems = 'center';
        
        const exportBtn = document.createElement('button');
        exportBtn.className = 'btn btn-secondary export-grades-btn';
        exportBtn.style.cssText = 'margin-left: auto;';
        exportBtn.innerHTML = '<i class="fa fa-download" style="margin-right: 8px"></i>Export';
        exportBtn.addEventListener('click', exportGrades);
        header.appendChild(exportBtn);
    }
}

// Export grades data
function exportGrades() {
    const table = document.querySelector('table');
    if (!table) return;

    let csv = 'Subject,Teacher,Assignment,Score,Grade,Date\n';
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 6) {
            const subject = cells[0].textContent.trim();
            const teacher = cells[1].textContent.trim();
            const assignment = cells[2].textContent.trim();
            const score = cells[3].textContent.trim();
            const grade = cells[4].textContent.trim();
            const date = cells[5].textContent.trim();
            csv += `"${subject}","${teacher}","${assignment}","${score}","${grade}","${date}"\n`;
        }
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grades_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    showNotification('Grades data exported successfully!', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.student-grades-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `student-grades-notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        color: white;
        font-size: 14px;
        z-index: 30000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        font-family: "Poppins", sans-serif;
    `;

    if (type === 'success') {
        notification.style.background = '#10b981';
    } else if (type === 'error') {
        notification.style.background = '#ef4444';
    } else {
        notification.style.background = '#3b82f6';
    }

    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Mark all notifications as read
function markAllNotificationsRead() {
    const unreadItems = document.querySelectorAll('.notification-item.unread');
    unreadItems.forEach(item => item.classList.remove('unread'));
    showNotification('All notifications marked as read', 'success');
}

// Helper functions
function showSettings() {
    showNotification('Settings page coming soon', 'info');
}

function showHelp() {
    showNotification('Help & Support page coming soon', 'info');
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('schoolsys_user');
        window.location.href = 'student-login.html';
    }
}

