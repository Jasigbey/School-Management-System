// Teacher Profile Page Functionality

document.addEventListener('DOMContentLoaded', function() {
    initProfileButton();
    initNotificationButton();
    initBackButton();
    initProfileForm();
    initChangePhotoButton();
    initSearchBar();
});

// Initialize profile button dropdown
function initProfileButton() {
    const profileBtn = document.querySelector('.profile-button');
    if (!profileBtn) return;

    const newBtn = profileBtn.cloneNode(true);
    profileBtn.parentNode.replaceChild(newBtn, profileBtn);

    const teacherData = JSON.parse(localStorage.getItem('schoolsys_user') || '{}');
    const teacherName = teacherData.name || 'Mr. Samuel Sarpong';
    const teacherEmail = teacherData.email || 'samuel.sarpong@school.com';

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
                        <strong>Profile Update</strong>
                        <p>Your profile information has been updated</p>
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

// Initialize profile form functionality
function initProfileForm() {
    const saveBtn = document.querySelector('.btn-primary');
    const cancelBtn = document.querySelector('.btn-secondary');
    
    const originalValues = {
        email: document.querySelector('input[type="email"]').value,
        phone: document.querySelector('input[type="tel"]').value,
        address: document.querySelector('textarea').value
    };

    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            if (validateForm()) {
                saveProfileChanges();
            }
        });
    }

    if (cancelBtn && cancelBtn.textContent.trim() === 'Cancel') {
        cancelBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
                resetForm(originalValues);
            }
        });
    }
}

// Validate form
function validateForm() {
    const email = document.querySelector('input[type="email"]').value;
    const phone = document.querySelector('input[type="tel"]').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;

    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }

    if (phone && !phoneRegex.test(phone)) {
        showNotification('Please enter a valid phone number', 'error');
        return false;
    }

    return true;
}

// Save profile changes
function saveProfileChanges() {
    const email = document.querySelector('input[type="email"]').value;
    const phone = document.querySelector('input[type="tel"]').value;
    const address = document.querySelector('textarea').value;

    const teacherData = JSON.parse(localStorage.getItem('schoolsys_user') || '{}');
    teacherData.email = email;
    teacherData.phone = phone;
    teacherData.address = address;
    localStorage.setItem('schoolsys_user', JSON.stringify(teacherData));

    showNotification('Profile updated successfully!', 'success');
}

// Reset form to original values
function resetForm(originalValues) {
    document.querySelector('input[type="email"]').value = originalValues.email;
    document.querySelector('input[type="tel"]').value = originalValues.phone;
    document.querySelector('textarea').value = originalValues.address;
    showNotification('Changes cancelled', 'info');
}

// Initialize change photo button
function initChangePhotoButton() {
    const changePhotoBtn = document.querySelector('.btn-secondary');
    if (changePhotoBtn && changePhotoBtn.textContent.trim() === 'Change Photo') {
        changePhotoBtn.addEventListener('click', () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    if (file.size > 5 * 1024 * 1024) {
                        showNotification('Image size should be less than 5MB', 'error');
                        return;
                    }
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const profileIcon = document.querySelector('.fa-user');
                        if (profileIcon) {
                            const profileContainer = profileIcon.closest('div[style*="border-radius: 50%"]');
                            if (profileContainer) {
                                profileContainer.style.backgroundImage = `url(${event.target.result})`;
                                profileContainer.style.backgroundSize = 'cover';
                                profileContainer.style.backgroundPosition = 'center';
                                profileIcon.style.display = 'none';
                                showNotification('Profile photo updated successfully!', 'success');
                            }
                        }
                    };
                    reader.readAsDataURL(file);
                }
            };
            input.click();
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
    const existing = document.querySelector('.teacher-profile-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `teacher-profile-notification notification-${type}`;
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

