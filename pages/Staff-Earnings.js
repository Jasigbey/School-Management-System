// Staff Earnings page functionality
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
        
        initStaffEarningsButtons();
        initTableActions();
        initFilterFunctionality();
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
        console.log('Notification button clicked');
        const isVisible = dropdown.style.display === 'block' || window.getComputedStyle(dropdown).display === 'block';
        if (isVisible) {
            dropdown.style.display = 'none';
        } else {
            dropdown.style.display = 'block';
            dropdown.style.zIndex = '20000';
        }
        console.log('Dropdown display:', dropdown.style.display);
        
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
        console.log('Profile button clicked');
        const isVisible = dropdown.style.display === 'block' || window.getComputedStyle(dropdown).display === 'block';
        if (isVisible) {
            dropdown.style.display = 'none';
        } else {
            dropdown.style.display = 'block';
            dropdown.style.zIndex = '20000';
        }
        console.log('Profile dropdown display:', dropdown.style.display);
        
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

// Initialize staff earnings page buttons
function initStaffEarningsButtons() {
    // New Staff Earning button
    const newEarningBtn = document.querySelector('.btn.btn-blue');
    if (newEarningBtn) {
        newEarningBtn.addEventListener('click', () => {
            showNotification('Creating new staff earning...', 'info');
            // In production, this would navigate to a new staff earning page
            // window.location.href = 'New-Staff-Earning.html';
        });
    }
}

// Initialize table actions (Edit, Menu)
function initTableActions() {
    console.log('Initializing table actions...');
    
    // Edit buttons
    const editButtons = document.querySelectorAll('.actions .link.green');
    console.log('Edit buttons found:', editButtons.length);
    editButtons.forEach(btn => {
        if (btn.textContent.includes('Edit')) {
            // Remove any existing listeners by cloning
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            
            newBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Edit button clicked');
                const row = newBtn.closest('tr');
                if (row) {
                    editStaffEarning(row);
                }
            });
        }
    });
}

// Edit staff earning
function editStaffEarning(row) {
    const cells = row.querySelectorAll('td');
    const staffMember = cells[0].textContent.trim();
    const earningType = cells[1].textContent.trim();
    const amount = cells[2].textContent.trim();
    const status = cells[3].textContent.trim();

    const modal = createModal('Edit Staff Earning', `
        <div class="edit-earning-form">
            <p>Edit earning for <strong>${staffMember}</strong></p>
            <div class="form-group">
                <label>Staff Member:</label>
                <input type="text" id="edit-staff" value="${staffMember}" class="form-input" readonly>
            </div>
            <div class="form-group">
                <label>Earning Type:</label>
                <select id="edit-type" class="form-select">
                    <option value="Basic Salary" ${earningType === 'Basic Salary' ? 'selected' : ''}>Basic Salary</option>
                    <option value="Transportation" ${earningType === 'Transportation' ? 'selected' : ''}>Transportation</option>
                    <option value="Allowance" ${earningType === 'Allowance' ? 'selected' : ''}>Allowance</option>
                    <option value="Bonus" ${earningType === 'Bonus' ? 'selected' : ''}>Bonus</option>
                </select>
            </div>
            <div class="form-group">
                <label>Amount:</label>
                <input type="text" id="edit-amount" value="${amount.replace('Ghc ', '')}" class="form-input" placeholder="2000.00">
            </div>
            <div class="form-group">
                <label>Status:</label>
                <select id="edit-status" class="form-select">
                    <option value="pending" ${status.includes('pending') ? 'selected' : ''}>Pending</option>
                    <option value="approved" ${status.includes('approved') ? 'selected' : ''}>Approved</option>
                    <option value="paid" ${status.includes('paid') ? 'selected' : ''}>Paid</option>
                </select>
            </div>
        </div>
    `);

    // Add custom buttons
    const modalFooter = modal.querySelector('.modal-footer');
    if (modalFooter) {
        modalFooter.innerHTML = `
            <button class="btn btn-outline" id="edit-cancel">Cancel</button>
            <button class="btn btn-blue" id="edit-save">Save Changes</button>
        `;

        modal.querySelector('#edit-cancel').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#edit-save').addEventListener('click', () => {
            const newType = document.getElementById('edit-type').value;
            const newAmount = document.getElementById('edit-amount').value;
            const newStatus = document.getElementById('edit-status').value;

            // Update the row
            cells[1].textContent = newType;
            cells[2].innerHTML = `<span class="badge regular">Ghc ${parseFloat(newAmount).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>`;
            cells[3].innerHTML = `<span class="count present">${newStatus}...</span>`;

            showNotification('Staff earning updated successfully!', 'success');
            modal.remove();
        });
    }

    document.body.appendChild(modal);
}

// Initialize filter functionality
function initFilterFunctionality() {
    // Filter icon - open filter modal
    const filterIcon = document.querySelector('.filter-icons .fa-filter');
    if (filterIcon) {
        filterIcon.addEventListener('click', () => {
            showFilterModal();
        });
    }

    // Bars icon - toggle view mode
    const barsIcon = document.querySelector('.filter-icons .fa-bars');
    if (barsIcon) {
        barsIcon.addEventListener('click', () => {
            toggleTableView();
        });
    }

    // Close filter chip
    const closeFilter = document.querySelector('.filter-chip .close');
    if (closeFilter) {
        closeFilter.addEventListener('click', () => {
            document.querySelector('.filter-chip').style.display = 'none';
            resetFilters();
        });
    }
}

// Show filter modal
function showFilterModal() {
    let modal = document.getElementById('filter-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'filter-modal';
        modal.className = 'filter-modal';
        modal.innerHTML = `
            <div class="filter-modal-content">
                <div class="filter-modal-header">
                    <h3>Filter Staff Earnings</h3>
                    <button class="filter-modal-close">&times;</button>
                </div>
                <div class="filter-modal-body">
                    <div class="filter-group">
                        <label>Staff Member</label>
                        <select id="filter-staff" class="filter-select">
                            <option value="">All Staff</option>
                            <option value="Head Master">Head Master</option>
                            <option value="Mr. Agyekum Mensah">Mr. Agyekum Mensah</option>
                            <option value="Mr. Kwabena Asare">Mr. Kwabena Asare</option>
                            <option value="Mr. Collins Nelson">Mr. Collins Nelson</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Earning Type</label>
                        <select id="filter-type" class="filter-select">
                            <option value="">All Types</option>
                            <option value="Basic Salary">Basic Salary</option>
                            <option value="Transportation">Transportation</option>
                            <option value="Allowance">Allowance</option>
                            <option value="Bonus">Bonus</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Status</label>
                        <select id="filter-status" class="filter-select">
                            <option value="">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="paid">Paid</option>
                        </select>
                    </div>
                </div>
                <div class="filter-modal-footer">
                    <button class="btn btn-outline" id="filter-reset">Reset</button>
                    <button class="btn btn-blue" id="filter-apply">Apply Filters</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        // Close modal handlers
        modal.querySelector('.filter-modal-close').addEventListener('click', () => {
            modal.style.display = 'none';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        // Apply filter
        document.getElementById('filter-apply').addEventListener('click', () => {
            applyFilters();
            modal.style.display = 'none';
        });

        // Reset filter
        document.getElementById('filter-reset').addEventListener('click', () => {
            resetFilters();
            modal.style.display = 'none';
        });
    }

    modal.style.display = 'flex';
}

// Apply filters
function applyFilters() {
    const staff = document.getElementById('filter-staff').value;
    const type = document.getElementById('filter-type').value;
    const status = document.getElementById('filter-status').value;

    const rows = document.querySelectorAll('tbody tr');
    let visibleCount = 0;

    rows.forEach(row => {
        let showRow = true;
        const cells = row.querySelectorAll('td');

        // Filter by staff
        if (staff && cells[0]) {
            if (!cells[0].textContent.includes(staff)) {
                showRow = false;
            }
        }

        // Filter by type
        if (type && cells[1]) {
            if (!cells[1].textContent.includes(type)) {
                showRow = false;
            }
        }

        // Filter by status
        if (status && cells[3]) {
            if (!cells[3].textContent.toLowerCase().includes(status)) {
                showRow = false;
            }
        }

        row.style.display = showRow ? '' : 'none';
        if (showRow) visibleCount++;
    });

    showNotification(`Showing ${visibleCount} of ${rows.length} earnings`, 'info');
}

// Reset filters
function resetFilters() {
    const filterModal = document.getElementById('filter-modal');
    if (filterModal) {
        document.getElementById('filter-staff').value = '';
        document.getElementById('filter-type').value = '';
        document.getElementById('filter-status').value = '';
    }

    document.querySelectorAll('tbody tr').forEach(row => {
        row.style.display = '';
    });

    showNotification('Filters reset', 'info');
}

// Toggle table view
function toggleTableView() {
    const tableWrapper = document.querySelector('.table-wrapper');
    const isCardView = tableWrapper.classList.contains('card-view');

    if (isCardView) {
        tableWrapper.classList.remove('card-view');
        showNotification('Switched to list view', 'info');
    } else {
        tableWrapper.classList.add('card-view');
        showNotification('Switched to card view', 'info');
    }
}

// Create modal helper
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'staff-earnings-modal';
    modal.innerHTML = `
        <div class="staff-earnings-modal-content">
            <div class="staff-earnings-modal-header">
                <h3>${title}</h3>
                <button class="staff-earnings-modal-close">&times;</button>
            </div>
            <div class="staff-earnings-modal-body">
                ${content}
            </div>
            <div class="modal-footer">
                <button class="btn btn-blue staff-earnings-modal-close-btn">Close</button>
            </div>
        </div>
    `;

    modal.querySelector('.staff-earnings-modal-close').addEventListener('click', () => {
        modal.remove();
    });

    modal.querySelector('.staff-earnings-modal-close-btn').addEventListener('click', () => {
        modal.remove();
    });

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
    notification.className = `staff-earnings-notification notification-${type}`;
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

