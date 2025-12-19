// Teacher Announcements Functionality

document.addEventListener('DOMContentLoaded', function() {
    initProfileButton();
    initNotificationButton();
    initBackButton();
    initSearchBar();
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
                    <i class="fa fa-bullhorn"></i>
                    <div class="notification-text">
                        <strong>New Announcement</strong>
                        <p>Staff meeting scheduled for tomorrow</p>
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

// Initialize search bar
function initSearchBar() {
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            searchAnnouncements(searchTerm);
        });
    }
}

// Search announcements
function searchAnnouncements(searchTerm) {
    const announcements = document.querySelectorAll('.content-section > div > div[style*="border-left"]');
    announcements.forEach(announcement => {
        const text = announcement.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            announcement.style.display = '';
        } else {
            announcement.style.display = 'none';
        }
    });
}

// View announcement details
function viewAnnouncement(title) {
    const modal = document.createElement('div');
    modal.className = 'teacher-modal';
    
    let content = '';
    if (title === 'Staff Meeting') {
        content = `
            <div style="display: grid; gap: 15px;">
                <div>
                    <strong>Date:</strong> November 27, 2025
                </div>
                <div>
                    <strong>Time:</strong> 3:00 PM
                </div>
                <div>
                    <strong>Location:</strong> Conference Room
                </div>
                <div>
                    <strong>Description:</strong>
                    <p style="margin-top: 10px;">All staff members are required to attend the monthly staff meeting. Agenda items include:</p>
                    <ul style="margin-top: 10px; padding-left: 20px;">
                        <li>Curriculum updates and changes</li>
                        <li>Upcoming school events</li>
                        <li>Student performance review</li>
                        <li>Budget and resource allocation</li>
                    </ul>
                </div>
            </div>
        `;
    } else if (title === 'Grade Submission Deadline') {
        content = `
            <div style="display: grid; gap: 15px;">
                <div>
                    <strong>Deadline:</strong> Friday, November 29, 2025
                </div>
                <div>
                    <strong>Description:</strong>
                    <p style="margin-top: 10px;">Midterm grades for all classes must be submitted by the deadline. Please ensure:</p>
                    <ul style="margin-top: 10px; padding-left: 20px;">
                        <li>All assessments are graded</li>
                        <li>Grades are entered into the system</li>
                        <li>Student reports are reviewed</li>
                        <li>Any discrepancies are reported</li>
                    </ul>
                </div>
            </div>
        `;
    } else {
        content = `
            <div style="display: grid; gap: 15px;">
                <div>
                    <strong>Title:</strong> ${title}
                </div>
                <div>
                    <strong>Description:</strong>
                    <p style="margin-top: 10px;">Please refer to the announcement details for more information.</p>
                </div>
            </div>
        `;
    }
    
    modal.innerHTML = `
        <div class="teacher-modal-content">
            <div class="teacher-modal-header">
                <h3>${title}</h3>
                <button class="teacher-modal-close">&times;</button>
            </div>
            <div class="teacher-modal-body">
                ${content}
            </div>
            <div class="teacher-modal-footer">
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

// Show notification
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.teacher-announcements-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `teacher-announcements-notification notification-${type}`;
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

