// Teacher Students Page Functionality

document.addEventListener('DOMContentLoaded', function() {
    initProfileButton();
    initNotificationButton();
    initBackButton();
    initFilters();
    initSearchBar();
    initTableInteractions();
    initExportFunctionality();
});

// Initialize profile button dropdown
function initProfileButton() {
    const profileBtn = document.querySelector('.profile-button');
    if (!profileBtn) return;

    const newBtn = profileBtn.cloneNode(true);
    profileBtn.parentNode.replaceChild(newBtn, profileBtn);

    const teacherData = JSON.parse(localStorage.getItem('schoolsys_user') || '{}');
    const teacherName = teacherData.name || 'Teacher User';
    const teacherEmail = teacherData.email || 'teacher@school.com';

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
                        <strong>${teacherName}</strong>
                        <p>${teacherEmail}</p>
                    </div>
                </div>
            </div>
            <div class="dropdown-content">
                <a href="teacher-profile.html" class="dropdown-item">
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
                    <i class="fa fa-users"></i>
                    <div class="notification-text">
                        <strong>New Student Enrolled</strong>
                        <p>A new student has been added to your class</p>
                        <span class="notification-time">1 hour ago</span>
                    </div>
                </div>
            </div>
            <div class="dropdown-footer">
                <a href="teacher-announcements.html">View All Notifications</a>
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
            window.location.href = 'teacher-dashboard.html';
        });
    }
}

// Initialize filters
function initFilters() {
    const classFilter = document.getElementById('classFilter');
    if (classFilter) {
        classFilter.addEventListener('change', () => {
            filterTableByClass(classFilter.value);
        });
    }
}

// Filter table by class
function filterTableByClass(className) {
    const table = document.querySelector('table tbody');
    if (!table) return;

    const rows = table.querySelectorAll('tr');
    rows.forEach(row => {
        const classCell = row.querySelector('td:nth-child(3)');
        if (classCell) {
            const rowClass = classCell.textContent.trim();
            if (className === 'All Classes' || rowClass === className) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    });
    showNotification(`Filtered by: ${className}`, 'info');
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

    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        row.addEventListener('mouseenter', () => {
            row.style.backgroundColor = '#f8f9fa';
        });
        row.addEventListener('mouseleave', () => {
            row.style.backgroundColor = '';
        });
    });
}

// View student details
function viewStudent(studentId) {
    const row = Array.from(document.querySelectorAll('tbody tr')).find(r => 
        r.querySelector('td:first-child').textContent.trim() === studentId
    );
    
    if (!row) return;

    const cells = row.querySelectorAll('td');
    const name = cells[1].textContent.trim();
    const studentClass = cells[2].textContent.trim();
    const email = cells[3].textContent.trim();
    const phone = cells[4].textContent.trim();

    const modal = document.createElement('div');
    modal.className = 'teacher-modal';
    modal.innerHTML = `
        <div class="teacher-modal-content">
            <div class="teacher-modal-header">
                <h3>Student Details</h3>
                <button class="teacher-modal-close">&times;</button>
            </div>
            <div class="teacher-modal-body">
                <div style="display: grid; gap: 15px;">
                    <div>
                        <strong>Student ID:</strong> ${studentId}
                    </div>
                    <div>
                        <strong>Name:</strong> ${name}
                    </div>
                    <div>
                        <strong>Class:</strong> ${studentClass}
                    </div>
                    <div>
                        <strong>Email:</strong> ${email}
                    </div>
                    <div>
                        <strong>Phone:</strong> ${phone}
                    </div>
                </div>
            </div>
            <div class="teacher-modal-footer">
                <button class="btn btn-primary" onclick="window.location.href='teacher-attendance.html'">View Attendance</button>
                <button class="btn btn-success" onclick="window.location.href='teacher-grading.html'">View Grades</button>
                <button class="btn btn-secondary" onclick="this.closest('.teacher-modal').remove()">Close</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('.teacher-modal-close').addEventListener('click', () => {
        modal.remove();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Initialize export functionality
function initExportFunctionality() {
    const header = document.querySelector('.content-section h2');
    if (header && !document.querySelector('.export-students-btn')) {
        header.style.display = 'flex';
        header.style.justifyContent = 'space-between';
        header.style.alignItems = 'center';
        
        const exportBtn = document.createElement('button');
        exportBtn.className = 'btn btn-secondary export-students-btn';
        exportBtn.style.cssText = 'margin-left: auto;';
        exportBtn.innerHTML = '<i class="fa fa-download" style="margin-right: 8px"></i>Export';
        exportBtn.addEventListener('click', exportStudents);
        header.appendChild(exportBtn);
    }
}

// Export students data
function exportStudents() {
    const table = document.querySelector('table');
    if (!table) return;

    let csv = 'Student ID,Name,Class,Email,Phone\n';
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 5) {
            const studentId = cells[0].textContent.trim();
            const name = cells[1].textContent.trim();
            const studentClass = cells[2].textContent.trim();
            const email = cells[3].textContent.trim();
            const phone = cells[4].textContent.trim();
            csv += `"${studentId}","${name}","${studentClass}","${email}","${phone}"\n`;
        }
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `students_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    showNotification('Students data exported successfully!', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.teacher-students-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `teacher-students-notification notification-${type}`;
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
        window.location.href = 'teacher-login.html';
    }
}

