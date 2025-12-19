// Common functionality for all pages
function initAll() {
    // Initialize real-time date/time
    updateDateTime();
    setInterval(updateDateTime, 1000);

    // Initialize header search functionality
    initHeaderSearch();

    // Initialize notification dropdown
    initNotificationDropdown();

    // Initialize profile dropdown
    initProfileDropdown();

    // Initialize table interactions
    initTableInteractions();

    // Initialize logo click to go to dashboard
    initLogoClick();

    // Initialize interactive stats cards
    initStatsCards();

    // Initialize back button (if not already handled by SSMP.js)
    initBackButton();
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
} else {
    // DOM is already ready
    initAll();
}

// Also try again after a short delay to catch any dynamic loading
setTimeout(initBackButton, 500);

// Update date and time display
function updateDateTime() {
    const dateTimeElement = document.getElementById('current-date-time');
    if (dateTimeElement) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateTimeElement.textContent = now.toLocaleDateString('en-US', options);
    }
    
    // Also update any elements with data-date-time attribute
    const dateElements = document.querySelectorAll('[data-date-time]');
    if (dateElements.length > 0) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElements.forEach(el => {
            el.textContent = now.toLocaleDateString('en-US', options);
        });
    }
}

// Initialize header search bar
function initHeaderSearch() {
    const searchInput = document.querySelector('.search-bar input');
    if (!searchInput) return;

    // Set helpful placeholder
    if (!searchInput.placeholder || searchInput.placeholder === 'Search') {
        searchInput.placeholder = 'Search students, classes, attendance...';
    }

    let searchTimeout;
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        clearTimeout(searchTimeout);
        
        if (query.length === 0) {
            clearSearchResults();
            return;
        }

        searchTimeout = setTimeout(() => {
            performGlobalSearch(query);
        }, 300);
    });

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = e.target.value.trim();
            if (query) {
                performGlobalSearch(query);
            }
        }
        if (e.key === 'Escape') {
            clearSearchResults();
            searchInput.value = '';
            searchInput.blur();
        }
    });

    // Add focus effect (only if parent doesn't have inline styles that override)
    const searchBar = searchInput.parentElement;
    const originalBg = searchBar.style.background || window.getComputedStyle(searchBar).backgroundColor;
    
    searchInput.addEventListener('focus', () => {
        if (!searchBar.style.background || searchBar.style.background === 'transparent' || searchBar.style.background.includes('rgb(15, 42, 59)')) {
            searchBar.style.background = 'rgba(255, 255, 255, 0.1)';
        }
    });

    searchInput.addEventListener('blur', () => {
        if (searchBar.style.background === 'rgba(255, 255, 255, 0.1)') {
            searchBar.style.background = originalBg || '#0f2a3b';
        }
    });
}

// Perform global search across the page
function performGlobalSearch(query) {
    const searchTerm = query.toLowerCase();
    const searchableElements = document.querySelectorAll('table tbody tr, .box-styling, .Navigation-section button');
    
    let foundCount = 0;
    
    searchableElements.forEach(element => {
        const text = element.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            element.style.display = '';
            element.classList.add('search-highlight');
            foundCount++;
        } else {
            // Hide table rows but keep headers
            if (element.tagName === 'TR' && element.parentElement.tagName === 'TBODY') {
                element.style.display = 'none';
            }
            element.classList.remove('search-highlight');
        }
    });

    // Show search results notification
    showSearchNotification(foundCount, query);
}

function clearSearchResults() {
    document.querySelectorAll('.search-highlight').forEach(el => {
        el.classList.remove('search-highlight');
    });
    document.querySelectorAll('table tbody tr').forEach(row => {
        row.style.display = '';
    });
    hideSearchNotification();
}

function showSearchNotification(count, query) {
    let notification = document.getElementById('search-notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'search-notification';
        notification.style.cssText = `
            position: fixed;
            top: 70px;
            right: 20px;
            background: #0f2a3b;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1001;
            font-size: 14px;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideDown 0.2s ease;
        `;
        document.body.appendChild(notification);
    }
    notification.innerHTML = `
        <i class="fa fa-search"></i>
        <span>Found ${count} result${count !== 1 ? 's' : ''} for "${query}"</span>
        <button onclick="this.parentElement.remove()" style="background: none; border: none; color: white; cursor: pointer; margin-left: 10px; font-size: 18px; line-height: 1;">×</button>
    `;
    notification.style.display = 'flex';
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        if (notification && notification.parentElement) {
            notification.style.opacity = '0';
            notification.style.transition = 'opacity 0.3s';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function hideSearchNotification() {
    const notification = document.getElementById('search-notification');
    if (notification) {
        notification.remove();
    }
}

// Initialize notification dropdown
function initNotificationDropdown() {
    const notificationBtn = document.querySelector('.notification-button');
    if (!notificationBtn) return;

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

    let badge = notificationBtn.querySelector('.notification-badge');
    if (!badge) {
        badge = document.createElement('span');
        badge.className = 'notification-badge';
        badge.textContent = '2';
        notificationBtn.appendChild(badge);
    }

    notificationBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isVisible = dropdown.style.display === 'block';
        dropdown.style.display = isVisible ? 'none' : 'block';
        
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
        if (!notificationBtn.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });
}

// Initialize profile dropdown
function initProfileDropdown() {
    const profileBtn = document.querySelector('.profile-button');
    if (!profileBtn) return;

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

    profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isVisible = dropdown.style.display === 'block';
        dropdown.style.display = isVisible ? 'none' : 'block';
        
        // Close notification dropdown if open
        const notificationDropdown = document.getElementById('notification-dropdown');
        if (notificationDropdown) {
            notificationDropdown.style.display = 'none';
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!profileBtn.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });
}

// Initialize table interactions (sorting, filtering)
function initTableInteractions() {
    const tables = document.querySelectorAll('.Class-Update-Table');
    
    tables.forEach(table => {
        const headers = table.querySelectorAll('th');
        headers.forEach((header, index) => {
            header.style.cursor = 'pointer';
            header.style.userSelect = 'none';
            header.innerHTML += ' <i class="fa fa-sort" style="opacity: 0.5; margin-left: 5px;"></i>';
            
            header.addEventListener('click', () => {
                sortTable(table, index);
            });
        });
    });
}

function sortTable(table, columnIndex) {
    const tbody = table.querySelector('tbody');
    if (!tbody) return;
    
    const rows = Array.from(tbody.querySelectorAll('tr'));
    const isAscending = table.dataset.sortDirection !== 'asc';
    
    rows.sort((a, b) => {
        const aText = a.cells[columnIndex]?.textContent.trim() || '';
        const bText = b.cells[columnIndex]?.textContent.trim() || '';
        
        // Try to parse as numbers
        const aNum = parseFloat(aText);
        const bNum = parseFloat(bText);
        
        if (!isNaN(aNum) && !isNaN(bNum)) {
            return isAscending ? aNum - bNum : bNum - aNum;
        }
        
        // String comparison
        return isAscending 
            ? aText.localeCompare(bText)
            : bText.localeCompare(aText);
    });
    
    // Clear tbody and append sorted rows
    tbody.innerHTML = '';
    rows.forEach(row => tbody.appendChild(row));
    
    // Update sort direction
    table.dataset.sortDirection = isAscending ? 'asc' : 'desc';
    
    // Update sort icons
    const headers = table.querySelectorAll('th');
    headers.forEach((header, index) => {
        const icon = header.querySelector('i');
        if (index === columnIndex) {
            icon.className = isAscending ? 'fa fa-sort-up' : 'fa fa-sort-down';
            icon.style.opacity = '1';
        } else {
            icon.className = 'fa fa-sort';
            icon.style.opacity = '0.5';
        }
    });
}

// Initialize logo click to go to dashboard
function initLogoClick() {
    // Try different logo selectors for different page structures
    const logoImg = document.querySelector('.logo-2 img');
    const logoText = document.querySelector('.logo');
    
    if (logoImg) {
        logoImg.addEventListener('click', () => {
            // Check if user is student or admin
            const userData = JSON.parse(localStorage.getItem('schoolsys_user') || '{}');
            if (userData.role === 'student') {
                window.location.href = 'student-dashboard.html';
            } else {
                window.location.href = 'Dashboard.html';
            }
        });
    }
    
    if (logoText && !logoImg) {
        logoText.addEventListener('click', () => {
            const userData = JSON.parse(localStorage.getItem('schoolsys_user') || '{}');
            if (userData.role === 'student') {
                window.location.href = 'student-dashboard.html';
            } else {
                window.location.href = 'Dashboard.html';
            }
        });
    }
}

// Initialize interactive stats cards
function initStatsCards() {
    const statsCards = document.querySelectorAll('.Stats-section .box-styling');
    
    statsCards.forEach(card => {
        card.addEventListener('click', () => {
            const cardText = card.textContent.toLowerCase();
            
            // Navigate based on card content
            if (cardText.includes('student')) {
                window.location.href = 'Students.html';
            } else if (cardText.includes('classroom')) {
                window.location.href = 'classroom.html';
            } else if (cardText.includes('enrollment')) {
                window.location.href = 'Enrollment.html';
            } else if (cardText.includes('attendance')) {
                window.location.href = 'attendance.html';
            }
        });
        
        // Add visual feedback
        card.style.transition = 'all 0.3s ease';
    });
}

// Initialize back button functionality
function initBackButton() {
    const backBtn = document.querySelector('.back-button');
    if (backBtn) {
        // Only initialize if not already initialized
        if (!backBtn.hasAttribute('data-initialized')) {
            backBtn.setAttribute('data-initialized', 'true');
            backBtn.style.cursor = 'pointer';
            
            // Handle click on the button or its icon
            const handleBackClick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                // Toggle navigation collapse if on dashboard pages
                if (document.querySelector('.Navigation-section')) {
                    document.body.classList.toggle('nav-collapsed');
                } else {
                    // Otherwise go back in history
                    window.history.back();
                }
            };
            
            // Add listener to the button itself (use capture phase to ensure it fires first)
            backBtn.addEventListener('click', handleBackClick, true);
            
            // Also handle clicks on the icon inside directly
            const icon = backBtn.querySelector('i');
            if (icon) {
                icon.style.pointerEvents = 'auto';
                icon.style.cursor = 'pointer';
                icon.addEventListener('click', handleBackClick, true);
            }
        }
    }
}

// Logout function for admin portal
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('schoolsys_user');
        window.location.href = 'login.html';
    }
}

