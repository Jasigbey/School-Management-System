// Announcements page functionality
document.addEventListener('DOMContentLoaded', () => {
    // Initialize buttons immediately
    initNotificationButton();
    initProfileButton();
    
    // Wait a bit for common.js to initialize
    setTimeout(() => {
        // Try common.js initialization
        if (typeof initNotificationDropdown === 'function') {
            initNotificationDropdown();
        }
        if (typeof initProfileDropdown === 'function') {
            initProfileDropdown();
        }
        
        initAnnouncementsButtons();
        initEventActions();
    }, 100);
});

// Initialize notification button directly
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
                <button class="mark-all-read">Mark all as read</button>
            </div>
            <div class="dropdown-content">
                <div class="notification-item unread">
                    <i class="fa fa-bell"></i>
                    <div class="notification-text">
                        <strong>New enrollment</strong>
                        <p>3 new students enrolled today</p>
                        <span class="notification-time">2 hours ago</span>
                    </div>
                </div>
                <div class="notification-item unread">
                    <i class="fa fa-tasks"></i>
                    <div class="notification-text">
                        <strong>Attendance reminder</strong>
                        <p>7 classes missing attendance today</p>
                        <span class="notification-time">5 hours ago</span>
                    </div>
                </div>
                <div class="notification-item">
                    <i class="fa fa-calendar"></i>
                    <div class="notification-text">
                        <strong>Term ending soon</strong>
                        <p>18 days remaining in current term</p>
                        <span class="notification-time">1 day ago</span>
                    </div>
                </div>
            </div>
            <div class="dropdown-footer">
                <a href="#">View all notifications</a>
            </div>
        `;
        document.body.appendChild(dropdown);
    }

    let badge = newBtn.querySelector('.notification-badge');
    if (!badge) {
        badge = document.createElement('span');
        badge.className = 'notification-badge';
        badge.textContent = '2';
        newBtn.appendChild(badge);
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
        
        // Update badge count
        const unreadCount = dropdown.querySelectorAll('.notification-item.unread').length;
        badge.textContent = unreadCount > 0 ? unreadCount : '';
        badge.style.display = unreadCount > 0 ? 'block' : 'none';
    });

    // Mark as read functionality
    dropdown.querySelectorAll('.notification-item').forEach(item => {
        item.addEventListener('click', () => {
            item.classList.remove('unread');
            const unreadCount = dropdown.querySelectorAll('.notification-item.unread').length;
            badge.textContent = unreadCount > 0 ? unreadCount : '';
            badge.style.display = unreadCount > 0 ? 'block' : 'none';
        });
    });

    dropdown.querySelector('.mark-all-read')?.addEventListener('click', () => {
        dropdown.querySelectorAll('.notification-item').forEach(item => {
            item.classList.remove('unread');
        });
        badge.textContent = '';
        badge.style.display = 'none';
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!newBtn.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });
}

// Initialize profile button directly
function initProfileButton() {
    const profileBtn = document.querySelector('.profile-button');
    if (!profileBtn) {
        console.error('Profile button not found');
        return;
    }

    // Remove any existing listeners by cloning
    const newBtn = profileBtn.cloneNode(true);
    profileBtn.parentNode.replaceChild(newBtn, profileBtn);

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
                        <strong>Head Master</strong>
                        <p>admin@school.com</p>
                    </div>
                </div>
            </div>
            <div class="dropdown-content">
                <a href="#" class="dropdown-item">
                    <i class="fa fa-user"></i> My Profile
                </a>
                <a href="#" class="dropdown-item">
                    <i class="fa fa-cog"></i> Settings
                </a>
                <a href="#" class="dropdown-item">
                    <i class="fa fa-question-circle"></i> Help & Support
                </a>
                <hr style="margin: 10px 0; border: none; border-top: 1px solid #e0e0e0;">
                <a href="index.html" class="dropdown-item">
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

// Initialize announcements page buttons
function initAnnouncementsButtons() {
    // Make announcement cards clickable
    const announcementCards = document.querySelectorAll('#announcementsContainer > div');
    announcementCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            // Don't trigger if clicking the button
            if (e.target.tagName === 'BUTTON') return;
            const announcementTitle = card.querySelector('h3')?.textContent || 'Announcement';
            viewAnnouncement(announcementTitle);
        });
    });
}

// Initialize event actions (kept for compatibility)
function initEventActions() {
    // No events in new design
}

// View event details
function viewEventDetails(card) {
    const eventTitle = card.querySelector('h3')?.textContent || 'Event';
    const eventDescription = card.querySelector('p')?.textContent || 'No description available';
    const eventTime = card.querySelector('.time')?.textContent || 'N/A';

    const modal = createModal('Event Details', `
        <div class="event-details-view">
            <div class="event-header">
                <h3>${eventTitle}</h3>
                <p class="event-time"><i class="fa fa-clock"></i> ${eventTime}</p>
            </div>
            <div class="event-description">
                <p>${eventDescription}</p>
            </div>
            <div class="event-actions">
                <button class="btn btn-blue" onclick="this.closest('.announcements-modal').querySelector('.announcements-modal-close').click();">
                    <i class="fa fa-edit"></i> Edit Event
                </button>
                <button class="btn btn-outline" onclick="deleteEvent('${eventTitle}')">
                    <i class="fa fa-trash"></i> Delete Event
                </button>
            </div>
        </div>
    `);
    document.body.appendChild(modal);
}

// View announcement details (new function for teacher portal style)
function viewAnnouncement(announcementTitle) {
    // Find the announcement card
    const cards = document.querySelectorAll('#announcementsContainer > div');
    let announcementCard = null;
    let announcementDate = 'N/A';
    let announcementContent = 'No content available';
    let announcementBadge = 'General';

    cards.forEach(card => {
        const title = card.querySelector('h3')?.textContent;
        if (title === announcementTitle) {
            announcementCard = card;
            const dateSpan = card.querySelector('span[style*="color: #999"]');
            if (dateSpan) {
                announcementDate = dateSpan.textContent.trim();
            }
            const contentP = card.querySelector('p[style*="color: #666"]');
            if (contentP) {
                announcementContent = contentP.textContent.trim();
            }
            const badgeSpan = card.querySelector('span[style*="background"]');
            if (badgeSpan) {
                announcementBadge = badgeSpan.textContent.trim();
            }
        }
    });

    const modal = createModal('Announcement Details', `
        <div class="announcement-details-view">
            <div class="announcement-header">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                    <h3 style="margin: 0;">${announcementTitle}</h3>
                    <span style="background: ${getBadgeColor(announcementBadge)}; color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600;">${announcementBadge}</span>
                </div>
                <p class="announcement-date" style="color: #666; font-size: 14px; margin: 10px 0;"><i class="fa fa-calendar" style="margin-right: 5px;"></i> ${announcementDate}</p>
            </div>
            <div class="announcement-content">
                <p style="color: #555; line-height: 1.6; font-size: 15px;">${announcementContent || 'No detailed content available for this announcement.'}</p>
            </div>
        </div>
    `, announcementTitle);
    document.body.appendChild(modal);
}

// Helper function to get badge color
function getBadgeColor(badgeText) {
    const badgeColors = {
        'Important': '#0f2a3b',
        'Urgent': '#f57c00',
        'Info': '#1976d2',
        'General': '#388e3c'
    };
    return badgeColors[badgeText] || '#0f2a3b';
}

// Create new announcement
function createNewAnnouncement() {
    showNotification('New announcement feature coming soon!', 'info');
    // In production, this would open a modal or navigate to a form page
}

// Edit announcement
function editAnnouncement(announcementTitle) {
    showNotification(`Edit functionality for "${announcementTitle}" coming soon!`, 'info');
    // In production, this would open an edit form
    const modal = document.querySelector('.announcements-modal');
    if (modal) {
        modal.remove();
    }
}

// View announcement details (old function for compatibility)
function viewAnnouncementDetails(card) {
    const announcementTitle = card.querySelector('h3')?.textContent || 'Announcement';
    viewAnnouncement(announcementTitle);
}

// Delete event
function deleteEvent(eventTitle) {
    if (confirm(`Are you sure you want to delete the event "${eventTitle}"? This action cannot be undone.`)) {
        const eventCards = document.querySelectorAll('.event-card');
        eventCards.forEach(card => {
            if (card.querySelector('h3')?.textContent === eventTitle) {
                card.style.opacity = '0';
                card.style.transform = 'translateX(-20px)';
                card.style.transition = 'all 0.3s ease';
                setTimeout(() => {
                    card.remove();
                    showNotification('Event deleted successfully', 'success');
                }, 300);
            }
        });
    }
}

// Delete announcement
function deleteAnnouncement(announcementTitle) {
    if (confirm(`Are you sure you want to delete the announcement "${announcementTitle}"? This action cannot be undone.`)) {
        const announcementCards = document.querySelectorAll('#announcementsContainer > div');
        announcementCards.forEach(card => {
            const title = card.querySelector('h3')?.textContent;
            if (title === announcementTitle) {
                card.style.opacity = '0';
                card.style.transform = 'translateX(-20px)';
                card.style.transition = 'all 0.3s ease';
                setTimeout(() => {
                    card.remove();
                    showNotification('Announcement deleted successfully', 'success');
                    // Close modal if open
                    const modal = document.querySelector('.announcements-modal');
                    if (modal) {
                        modal.remove();
                    }
                }, 300);
            }
        });
    }
}

// Create modal helper
function createModal(title, content, announcementTitle = null) {
    const modal = document.createElement('div');
    modal.className = 'announcements-modal';
    
    // Build footer buttons
    let footerButtons = '';
    if (announcementTitle) {
        // For announcement modals, show Edit and Delete buttons
        footerButtons = `
            <button class="btn btn-blue" onclick="editAnnouncement('${announcementTitle}')">
                <i class="fa fa-edit"></i> Edit Announcement
            </button>
            <button class="btn btn-red" onclick="deleteAnnouncement('${announcementTitle}')">
                <i class="fa fa-trash"></i> Delete Announcement
            </button>
            <button class="btn btn-outline announcements-modal-close-btn">Close</button>
        `;
    } else {
        // For other modals, just show Close
        footerButtons = `<button class="btn btn-blue announcements-modal-close-btn">Close</button>`;
    }
    
    modal.innerHTML = `
        <div class="announcements-modal-content">
            <div class="announcements-modal-header">
                <h3>${title}</h3>
                <button class="announcements-modal-close">&times;</button>
            </div>
            <div class="announcements-modal-body">
                ${content}
            </div>
            <div class="modal-footer">
                ${footerButtons}
            </div>
        </div>
    `;

    modal.querySelector('.announcements-modal-close').addEventListener('click', () => {
        modal.remove();
    });

    const closeBtn = modal.querySelector('.announcements-modal-close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.remove();
        });
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });

    return modal;
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `announcements-notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

