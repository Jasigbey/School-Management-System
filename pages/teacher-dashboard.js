// Teacher Dashboard Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Clear any corrupted localStorage data first
    clearCorruptedData();
    updateTeacherInfo();
    initProfileButton();
    initNotificationButton();
    initBackButton();
    initSearchBar();
    updateDateTime();
    setInterval(updateDateTime, 60000); // Update every minute
});

// Clear corrupted localStorage data
function clearCorruptedData() {
    try {
        const userStr = localStorage.getItem('schoolsys_user');
        if (userStr) {
            const user = JSON.parse(userStr);
            // Check if the ID contains invalid characters or corrupted data
            if (user.id && typeof user.id === 'string') {
                const hasInvalidChars = /[\\\/\x00-\x1F\x7F]/.test(user.id);
                const isCorrupted = user.id.includes('cce\\c\\') || 
                                   user.id.includes('\\c\\') ||
                                   user.id.length < 3; // Too short to be valid
                
                if (hasInvalidChars || isCorrupted) {
                    console.warn('Corrupted teacher data detected, clearing...');
                    localStorage.removeItem('schoolsys_user');
                    // Let the auth check handle the redirect
                    return;
                }
            }
        }
    } catch (error) {
        console.error('Error checking for corrupted data:', error);
        // If we can't parse the data, it's corrupted - clear it
        localStorage.removeItem('schoolsys_user');
    }
}

// Update teacher name and ID from localStorage
function updateTeacherInfo() {
    try {
        const userStr = localStorage.getItem('schoolsys_user');
        if (!userStr) {
            console.warn('No user data found in localStorage');
            return;
        }
        
        const user = JSON.parse(userStr);
        
        const teacherNameEl = document.getElementById('teacherName');
        const teacherIdEl = document.getElementById('teacherId');
        
        // Update teacher name
        if (teacherNameEl) {
            if (user.name && typeof user.name === 'string' && user.name.trim()) {
                teacherNameEl.textContent = user.name.trim();
            } else if (user.id && typeof user.id === 'string' && user.id.trim()) {
                // If no name, use the ID as fallback
                teacherNameEl.textContent = user.id.trim();
            } else {
                teacherNameEl.textContent = 'Teacher';
            }
        }
        
        // Update teacher ID - sanitize and validate
        if (teacherIdEl) {
            if (user.id && typeof user.id === 'string') {
                // Clean the ID - remove any invalid characters
                const cleanId = user.id.trim().replace(/[\\\/\x00-\x1F\x7F]/g, '');
                if (cleanId && cleanId.length > 0) {
                    teacherIdEl.textContent = cleanId;
                } else {
                    teacherIdEl.textContent = 'TCH-2025-001'; // Default fallback
                }
            } else {
                teacherIdEl.textContent = 'TCH-2025-001'; // Default fallback
            }
        }
    } catch (error) {
        console.error('Error updating teacher info:', error);
        // Clear corrupted data and set defaults
        const teacherIdEl = document.getElementById('teacherId');
        const teacherNameEl = document.getElementById('teacherName');
        if (teacherIdEl) teacherIdEl.textContent = 'TCH-2025-001';
        if (teacherNameEl) teacherNameEl.textContent = 'Teacher';
    }
}

// Update date and time
function updateDateTime() {
    const dateTimeEl = document.getElementById('current-date-time');
    if (dateTimeEl) {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        dateTimeEl.textContent = now.toLocaleDateString('en-US', options);
    }
}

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
                    <i class="fa fa-bell"></i>
                    <div class="notification-text">
                        <strong>New Assignment Submitted</strong>
                        <p>5 students submitted their homework</p>
                        <span class="notification-time">30 minutes ago</span>
                    </div>
                </div>
                <div class="notification-item unread">
                    <i class="fa fa-calendar"></i>
                    <div class="notification-text">
                        <strong>Staff Meeting Reminder</strong>
                        <p>Meeting scheduled for tomorrow at 3:00 PM</p>
                        <span class="notification-time">2 hours ago</span>
                    </div>
                </div>
                <div class="notification-item">
                    <i class="fa fa-graduation-cap"></i>
                    <div class="notification-text">
                        <strong>Grade Submission Due</strong>
                        <p>Midterm grades due by Friday</p>
                        <span class="notification-time">1 day ago</span>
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
            // Toggle navigation collapse
            document.body.classList.toggle('nav-collapsed');
        });
    }
}

// Initialize search bar
function initSearchBar() {
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const searchTerm = e.target.value.trim();
                if (searchTerm) {
                    showNotification(`Searching for: ${searchTerm}`, 'info');
                }
            }
        });
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.teacher-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `teacher-notification notification-${type}`;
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

