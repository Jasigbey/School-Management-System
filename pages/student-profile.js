// Student Profile Page Functionality

// Initialize all functionality when DOM is loaded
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
    if (!profileBtn) {
        console.error('Profile button not found');
        return;
    }

    // Remove any existing listeners by cloning
    const newBtn = profileBtn.cloneNode(true);
    profileBtn.parentNode.replaceChild(newBtn, profileBtn);

    // Get student info from localStorage or use defaults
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
        if (isVisible) {
            dropdown.style.display = 'none';
        } else {
            dropdown.style.display = 'block';
            dropdown.style.zIndex = '20000';
        }
        
        // Close notification dropdown if open
        const notificationDropdown = document.getElementById('notification-dropdown');
        if (notificationDropdown) {
            notificationDropdown.style.display = 'none';
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!newBtn.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });
}

// Initialize notification button dropdown
function initNotificationButton() {
    const notificationBtn = document.querySelector('.notification-button');
    if (!notificationBtn) {
        console.error('Notification button not found');
        return;
    }

    // Remove any existing listeners by cloning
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
                        <strong>New Grade Posted</strong>
                        <p>Your Mathematics grade has been updated</p>
                        <span class="notification-time">2 hours ago</span>
                    </div>
                </div>
                <div class="notification-item">
                    <i class="fa fa-calendar"></i>
                    <div class="notification-text">
                        <strong>Upcoming Exam</strong>
                        <p>Science exam scheduled for next week</p>
                        <span class="notification-time">1 day ago</span>
                    </div>
                </div>
                <div class="notification-item">
                    <i class="fa fa-bullhorn"></i>
                    <div class="notification-text">
                        <strong>New Announcement</strong>
                        <p>School holiday notice</p>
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
        if (isVisible) {
            dropdown.style.display = 'none';
        } else {
            dropdown.style.display = 'block';
            dropdown.style.zIndex = '20000';
        }
        
        // Close profile dropdown if open
        const profileDropdown = document.getElementById('profile-dropdown');
        if (profileDropdown) {
            profileDropdown.style.display = 'none';
        }
    });

    // Close dropdown when clicking outside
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

// Initialize profile form functionality
function initProfileForm() {
    const saveBtn = document.querySelector('.btn-primary');
    const cancelBtn = document.querySelector('.btn-secondary');
    
    // Store original values
    const originalValues = {
        email: document.querySelector('input[type="email"]').value,
        phone: document.querySelector('input[type="tel"]').value,
        dob: document.querySelector('input[type="date"]').value,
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
    const dob = document.querySelector('input[type="date"]').value;
    const address = document.querySelector('textarea').value;

    // Update localStorage
    const studentData = JSON.parse(localStorage.getItem('schoolsys_user') || '{}');
    studentData.email = email;
    studentData.phone = phone;
    studentData.dob = dob;
    studentData.address = address;
    localStorage.setItem('schoolsys_user', JSON.stringify(studentData));

    // Show success message
    showNotification('Profile updated successfully!', 'success');
    
    // Make readonly fields readonly again (if needed)
    setTimeout(() => {
        // You can add logic here to make certain fields readonly if needed
    }, 1000);
}

// Reset form to original values
function resetForm(originalValues) {
    document.querySelector('input[type="email"]').value = originalValues.email;
    document.querySelector('input[type="tel"]').value = originalValues.phone;
    document.querySelector('input[type="date"]').value = originalValues.dob;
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
                    if (file.size > 5 * 1024 * 1024) { // 5MB limit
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
                    // Implement search functionality
                    showNotification(`Searching for: ${searchTerm}`, 'info');
                    // You can add actual search logic here
                }
            }
        });
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existing = document.querySelector('.student-profile-notification');
    if (existing) {
        existing.remove();
    }

    const notification = document.createElement('div');
    notification.className = `student-profile-notification notification-${type}`;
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

    // Set background color based on type
    if (type === 'success') {
        notification.style.background = '#10b981';
    } else if (type === 'error') {
        notification.style.background = '#ef4444';
    } else {
        notification.style.background = '#3b82f6';
    }

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Mark all notifications as read
function markAllNotificationsRead() {
    const unreadItems = document.querySelectorAll('.notification-item.unread');
    unreadItems.forEach(item => {
        item.classList.remove('unread');
    });
    showNotification('All notifications marked as read', 'success');
}

// Show settings (placeholder)
function showSettings() {
    showNotification('Settings page coming soon', 'info');
}

// Show help (placeholder)
function showHelp() {
    showNotification('Help & Support page coming soon', 'info');
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('schoolsys_user');
        window.location.href = 'student-login.html';
    }
}

