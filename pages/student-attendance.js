// Student Attendance Page Functionality

// Initialize all functionality when DOM is loaded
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
                    <i class="fa fa-check-circle"></i>
                    <div class="notification-text">
                        <strong>Attendance Updated</strong>
                        <p>Your attendance for Mathematics has been updated</p>
                        <span class="notification-time">1 hour ago</span>
                    </div>
                </div>
                <div class="notification-item">
                    <i class="fa fa-exclamation-triangle"></i>
                    <div class="notification-text">
                        <strong>Low Attendance Warning</strong>
                        <p>Your attendance rate is below 80%</p>
                        <span class="notification-time">2 days ago</span>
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

// Initialize filters
function initFilters() {
    const subjectFilter = document.querySelector('select');
    const monthFilter = document.querySelector('input[type="month"]');

    if (subjectFilter) {
        subjectFilter.addEventListener('change', () => {
            filterTableBySubject(subjectFilter.value);
        });
    }

    if (monthFilter) {
        monthFilter.addEventListener('change', () => {
            filterTableByMonth(monthFilter.value);
        });
    }
}

// Filter table by subject
function filterTableBySubject(subject) {
    const table = document.querySelector('table tbody');
    if (!table) return;

    const rows = table.querySelectorAll('tr');
    rows.forEach(row => {
        const subjectCell = row.querySelector('td:nth-child(2)');
        if (subjectCell) {
            const rowSubject = subjectCell.textContent.trim();
            if (subject === 'All Subjects' || rowSubject === subject) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    });
    showNotification(`Filtered by: ${subject}`, 'info');
}

// Filter table by month
function filterTableByMonth(month) {
    const table = document.querySelector('table tbody');
    if (!table) return;

    const rows = table.querySelectorAll('tr');
    const [year, monthNum] = month.split('-');
    
    rows.forEach(row => {
        const dateCell = row.querySelector('td:first-child');
        if (dateCell) {
            const dateText = dateCell.textContent.trim();
            const dateMatch = dateText.match(/(\w+)\s+(\d+),\s+(\d+)/);
            if (dateMatch) {
                const rowYear = dateMatch[3];
                const rowMonth = getMonthNumber(dateMatch[1]);
                if (rowYear === year && rowMonth === monthNum) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            }
        }
    });
    showNotification(`Filtered by: ${month}`, 'info');
}

// Get month number from month name
function getMonthNumber(monthName) {
    const months = {
        'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04',
        'May': '05', 'Jun': '06', 'Jul': '07', 'Aug': '08',
        'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
    };
    return months[monthName] || '01';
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
            showAttendanceDetails(row);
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

// Show attendance details
function showAttendanceDetails(row) {
    const cells = row.querySelectorAll('td');
    const date = cells[0].textContent.trim();
    const subject = cells[1].textContent.trim();
    const teacher = cells[2].textContent.trim();
    const status = cells[3].textContent.trim();
    const remarks = cells[4].textContent.trim();

    const modal = document.createElement('div');
    modal.className = 'attendance-modal';
    modal.innerHTML = `
        <div class="attendance-modal-content">
            <div class="attendance-modal-header">
                <h3>Attendance Details</h3>
                <button class="attendance-modal-close">&times;</button>
            </div>
            <div class="attendance-modal-body">
                <div style="display: grid; gap: 15px;">
                    <div>
                        <strong>Date:</strong> ${date}
                    </div>
                    <div>
                        <strong>Subject:</strong> ${subject}
                    </div>
                    <div>
                        <strong>Teacher:</strong> ${teacher}
                    </div>
                    <div>
                        <strong>Status:</strong> ${status}
                    </div>
                    <div>
                        <strong>Remarks:</strong> ${remarks || 'No remarks'}
                    </div>
                </div>
            </div>
            <div class="attendance-modal-footer">
                <button class="btn btn-primary" onclick="this.closest('.attendance-modal').remove()">Close</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('.attendance-modal-close').addEventListener('click', () => {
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
    // Add export button if not exists
    const header = document.querySelector('.content-section h2');
    if (header && !document.querySelector('.export-attendance-btn')) {
        // Make header a flex container
        header.style.display = 'flex';
        header.style.justifyContent = 'space-between';
        header.style.alignItems = 'center';
        
        const exportBtn = document.createElement('button');
        exportBtn.className = 'btn btn-secondary export-attendance-btn';
        exportBtn.style.cssText = 'margin-left: auto;';
        exportBtn.innerHTML = '<i class="fa fa-download" style="margin-right: 8px"></i>Export';
        exportBtn.addEventListener('click', exportAttendance);
        header.appendChild(exportBtn);
    }
}

// Export attendance data
function exportAttendance() {
    const table = document.querySelector('table');
    if (!table) return;

    let csv = 'Date,Subject,Teacher,Status,Remarks\n';
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 5) {
            const date = cells[0].textContent.trim();
            const subject = cells[1].textContent.trim();
            const teacher = cells[2].textContent.trim();
            const status = cells[3].textContent.trim();
            const remarks = cells[4].textContent.trim();
            csv += `"${date}","${subject}","${teacher}","${status}","${remarks}"\n`;
        }
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    showNotification('Attendance data exported successfully!', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.student-attendance-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `student-attendance-notification notification-${type}`;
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

