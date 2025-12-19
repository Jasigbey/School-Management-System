// Exam Timetable page functionality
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
        
        initExamTimetableButtons();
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

// Initialize exam timetable page buttons
function initExamTimetableButtons() {
    // New Timetable button
    const newTimetableBtn = document.querySelector('.btn.btn-blue');
    if (newTimetableBtn) {
        newTimetableBtn.addEventListener('click', () => {
            showNotification('Creating new exam timetable...', 'info');
            // In production, this would navigate to a new timetable page
            // window.location.href = 'New-Exam-Timetable.html';
        });
    }
}

// Initialize table actions (Submit, Edit, Menu)
function initTableActions() {
    console.log('Initializing table actions...');
    
    // Submit buttons
    const submitButtons = document.querySelectorAll('.actions .link:not(.green)');
    console.log('Submit buttons found:', submitButtons.length);
    submitButtons.forEach(btn => {
        if (btn.textContent.includes('Submit')) {
            // Remove any existing listeners by cloning
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            
            newBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Submit button clicked');
                const row = newBtn.closest('tr');
                if (row) {
                    submitTimetable(row);
                }
            });
        }
    });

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
                    editTimetable(row);
                }
            });
        }
    });

    // Menu buttons (⋯)
    const menuButtons = document.querySelectorAll('.menu-btn');
    console.log('Menu buttons found:', menuButtons.length);
    menuButtons.forEach(btn => {
        // Remove any existing listeners by cloning
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        
        newBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            console.log('Menu button clicked');
            toggleActionMenu(newBtn);
        });
    });

    // Close menus when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.menu-btn') && !e.target.closest('.action-menu')) {
            document.querySelectorAll('.action-menu').forEach(menu => {
                menu.remove();
            });
        }
    });
}

// Submit timetable
function submitTimetable(row) {
    const cells = row.querySelectorAll('td');
    const timetableName = cells[0].textContent.split('\n')[0].trim();
    const department = cells[1].textContent.trim();

    if (confirm(`Are you sure you want to submit the exam timetable "${timetableName}" for ${department}?`)) {
        // Update status
        const statusCell = cells[6];
        statusCell.innerHTML = '<span class="badge regular">Submitted</span>';
        
        showNotification(`Exam timetable "${timetableName}" submitted successfully!`, 'success');
    }
}

// Edit timetable
function editTimetable(row) {
    const cells = row.querySelectorAll('td');
    const timetableName = cells[0].textContent.split('\n')[0].trim();
    const department = cells[1].textContent.trim();
    const type = cells[2].textContent.trim();
    const startDate = cells[4].textContent.trim();
    const endDate = cells[5].textContent.trim();

    const modal = createModal('Edit Exam Timetable', `
        <div class="edit-timetable-form">
            <p>Edit timetable for <strong>${timetableName}</strong></p>
            <div class="form-group">
                <label>Timetable Name:</label>
                <input type="text" id="edit-name" value="${timetableName}" class="form-input">
            </div>
            <div class="form-group">
                <label>Department:</label>
                <select id="edit-department" class="form-select">
                    <option value="Kindergarten" ${department === 'Kindergarten' ? 'selected' : ''}>Kindergarten</option>
                    <option value="Junior High School 1" ${department === 'Junior High School 1' ? 'selected' : ''}>Junior High School 1</option>
                    <option value="Junior High School 2" ${department === 'Junior High School 2' ? 'selected' : ''}>Junior High School 2</option>
                    <option value="Junior High School 3" ${department === 'Junior High School 3' ? 'selected' : ''}>Junior High School 3</option>
                </select>
            </div>
            <div class="form-group">
                <label>Type:</label>
                <select id="edit-type" class="form-select">
                    <option value="Mid-Term" ${type.includes('Mid-Term') ? 'selected' : ''}>Mid-Term</option>
                    <option value="Final" ${type.includes('Final') ? 'selected' : ''}>Final</option>
                    <option value="Quiz" ${type.includes('Quiz') ? 'selected' : ''}>Quiz</option>
                </select>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date:</label>
                    <input type="date" id="edit-start-date" value="${parseDate(startDate)}" class="form-input">
                </div>
                <div class="form-group">
                    <label>End Date:</label>
                    <input type="date" id="edit-end-date" value="${parseDate(endDate)}" class="form-input">
                </div>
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
            const newName = document.getElementById('edit-name').value;
            const newDepartment = document.getElementById('edit-department').value;
            const newType = document.getElementById('edit-type').value;
            const newStartDate = document.getElementById('edit-start-date').value;
            const newEndDate = document.getElementById('edit-end-date').value;

            // Update the row
            cells[0].innerHTML = `${newName}<div class="sub">${newName} 2025/2026. 1st Term</div>`;
            cells[1].textContent = newDepartment;
            cells[2].innerHTML = `<span class="badge regular">${newType}</span>`;
            cells[4].innerHTML = `<span class="count absent">${formatDate(newStartDate)}</span>`;
            cells[5].innerHTML = `<span class="rate red">${formatDate(newEndDate)}</span>`;

            showNotification('Exam timetable updated successfully!', 'success');
            modal.remove();
        });
    }

    document.body.appendChild(modal);
}

// Toggle action menu
function toggleActionMenu(button) {
    // Remove existing menus
    document.querySelectorAll('.action-menu').forEach(menu => menu.remove());

    const row = button.closest('tr');
    const menu = document.createElement('div');
    menu.className = 'action-menu';
    menu.innerHTML = `
        <div class="action-menu-item" data-action="view">
            <i class="fa fa-eye"></i> View Timetable
        </div>
        <div class="action-menu-item" data-action="edit">
            <i class="fa fa-edit"></i> Edit Timetable
        </div>
        <div class="action-menu-item" data-action="submit">
            <i class="fa fa-check"></i> Submit
        </div>
        <div class="action-menu-item" data-action="publish">
            <i class="fa fa-globe"></i> Publish
        </div>
        <div class="action-menu-item" data-action="duplicate">
            <i class="fa fa-copy"></i> Duplicate
        </div>
        <div class="action-menu-item" data-action="download">
            <i class="fa fa-download"></i> Download PDF
        </div>
        <div class="action-menu-item danger" data-action="delete">
            <i class="fa fa-trash"></i> Delete
        </div>
    `;

    document.body.appendChild(menu);

    // Position menu
    const rect = button.getBoundingClientRect();
    menu.style.top = `${rect.bottom + 5}px`;
    menu.style.left = `${rect.right - menu.offsetWidth}px`;

    // Menu item handlers
    menu.querySelectorAll('.action-menu-item').forEach(item => {
        item.addEventListener('click', () => {
            const action = item.dataset.action;
            handleMenuAction(action, row);
            menu.remove();
        });
    });
}

// Handle menu actions
function handleMenuAction(action, row) {
    const cells = row.querySelectorAll('td');
    const timetableName = cells[0].textContent.split('\n')[0].trim();

    switch (action) {
        case 'view':
            viewTimetable(row);
            break;
        case 'edit':
            editTimetable(row);
            break;
        case 'submit':
            submitTimetable(row);
            break;
        case 'publish':
            publishTimetable(row);
            break;
        case 'duplicate':
            duplicateTimetable(row);
            break;
        case 'download':
            downloadTimetable(row);
            break;
        case 'delete':
            deleteTimetable(row);
            break;
    }
}

// View timetable
function viewTimetable(row) {
    const cells = row.querySelectorAll('td');
    const timetableName = cells[0].textContent.split('\n')[0].trim();
    const department = cells[1].textContent.trim();
    const type = cells[2].textContent.trim();
    const sessions = cells[3].textContent.trim();
    const startDate = cells[4].textContent.trim();
    const endDate = cells[5].textContent.trim();
    const status = cells[6].textContent.trim();

    const modal = createModal('View Exam Timetable', `
        <div class="timetable-view">
            <div class="timetable-header">
                <h3>${timetableName}</h3>
                <p class="timetable-subtitle">${department} - ${type}</p>
            </div>
            <div class="timetable-details">
                <div class="detail-row">
                    <strong>Department:</strong> ${department}
                </div>
                <div class="detail-row">
                    <strong>Type:</strong> ${type}
                </div>
                <div class="detail-row">
                    <strong>Sessions:</strong> ${sessions}
                </div>
                <div class="detail-row">
                    <strong>Start Date:</strong> ${startDate}
                </div>
                <div class="detail-row">
                    <strong>End Date:</strong> ${endDate}
                </div>
                <div class="detail-row">
                    <strong>Status:</strong> ${status}
                </div>
            </div>
            <div class="timetable-schedule">
                <h4>Exam Schedule</h4>
                <table class="schedule-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Subject</th>
                            <th>Class</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Oct 8, 2025</td>
                            <td>9:00 AM - 11:00 AM</td>
                            <td>Mathematics</td>
                            <td>All Classes</td>
                        </tr>
                        <tr>
                            <td>Oct 9, 2025</td>
                            <td>9:00 AM - 11:00 AM</td>
                            <td>English</td>
                            <td>All Classes</td>
                        </tr>
                        <tr>
                            <td>Oct 10, 2025</td>
                            <td>9:00 AM - 11:00 AM</td>
                            <td>Science</td>
                            <td>All Classes</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `);
    document.body.appendChild(modal);
}

// Publish timetable
function publishTimetable(row) {
    const cells = row.querySelectorAll('td');
    const timetableName = cells[0].textContent.split('\n')[0].trim();

    if (confirm(`Are you sure you want to publish the exam timetable "${timetableName}"?`)) {
        const statusCell = cells[6];
        statusCell.innerHTML = '<span class="badge regular">Published</span>';
        
        showNotification(`Exam timetable "${timetableName}" published successfully!`, 'success');
    }
}

// Duplicate timetable
function duplicateTimetable(row) {
    const cells = row.querySelectorAll('td');
    const timetableName = cells[0].textContent.split('\n')[0].trim();

    if (confirm(`Duplicate exam timetable "${timetableName}"?`)) {
        const tbody = row.parentElement;
        const newRow = row.cloneNode(true);
        
        // Update name
        const nameCell = newRow.querySelector('td');
        if (nameCell) {
            nameCell.innerHTML = `${timetableName} (Copy)<div class="sub">${timetableName} 2025/2026. 1st Term</div>`;
        }
        
        // Reset status
        const statusCell = newRow.querySelectorAll('td')[6];
        if (statusCell) {
            statusCell.innerHTML = '<span class="badge regular">Draft</span>';
        }

        tbody.insertBefore(newRow, row.nextSibling);
        
        // Re-initialize actions for new row
        initRowActions(newRow);
        
        showNotification('Exam timetable duplicated successfully', 'success');
    }
}

// Download timetable
function downloadTimetable(row) {
    const cells = row.querySelectorAll('td');
    const timetableName = cells[0].textContent.split('\n')[0].trim();
    const filename = `Exam_Timetable_${timetableName.replace(/\s+/g, '_')}.pdf`;
    
    showNotification(`Downloading ${filename}...`, 'info');
    
    setTimeout(() => {
        showNotification(`${filename} downloaded successfully!`, 'success');
    }, 1500);
}

// Delete timetable
function deleteTimetable(row) {
    const cells = row.querySelectorAll('td');
    const timetableName = cells[0].textContent.split('\n')[0].trim();

    if (confirm(`Are you sure you want to delete the exam timetable "${timetableName}"? This action cannot be undone.`)) {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        row.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            row.remove();
            showNotification('Exam timetable deleted successfully', 'success');
        }, 300);
    }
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
                    <h3>Filter Exam Timetables</h3>
                    <button class="filter-modal-close">&times;</button>
                </div>
                <div class="filter-modal-body">
                    <div class="filter-group">
                        <label>Department</label>
                        <select id="filter-department" class="filter-select">
                            <option value="">All Departments</option>
                            <option value="Kindergarten">Kindergarten</option>
                            <option value="Junior High School 1">Junior High School 1</option>
                            <option value="Junior High School 2">Junior High School 2</option>
                            <option value="Junior High School 3">Junior High School 3</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Type</label>
                        <select id="filter-type" class="filter-select">
                            <option value="">All Types</option>
                            <option value="Mid-Term">Mid-Term</option>
                            <option value="Final">Final</option>
                            <option value="Quiz">Quiz</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Status</label>
                        <select id="filter-status" class="filter-select">
                            <option value="">All Status</option>
                            <option value="Published">Published</option>
                            <option value="Draft">Draft</option>
                            <option value="Submitted">Submitted</option>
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
    const department = document.getElementById('filter-department').value;
    const type = document.getElementById('filter-type').value;
    const status = document.getElementById('filter-status').value;

    const rows = document.querySelectorAll('tbody tr');
    let visibleCount = 0;

    rows.forEach(row => {
        let showRow = true;
        const cells = row.querySelectorAll('td');

        // Filter by department
        if (department && cells[1]) {
            if (!cells[1].textContent.includes(department)) {
                showRow = false;
            }
        }

        // Filter by type
        if (type && cells[2]) {
            if (!cells[2].textContent.includes(type)) {
                showRow = false;
            }
        }

        // Filter by status
        if (status && cells[6]) {
            if (!cells[6].textContent.includes(status)) {
                showRow = false;
            }
        }

        row.style.display = showRow ? '' : 'none';
        if (showRow) visibleCount++;
    });

    showNotification(`Showing ${visibleCount} of ${rows.length} timetables`, 'info');
}

// Reset filters
function resetFilters() {
    const filterModal = document.getElementById('filter-modal');
    if (filterModal) {
        document.getElementById('filter-department').value = '';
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

// Initialize row actions
function initRowActions(row) {
    const menuBtn = row.querySelector('.menu-btn');
    if (menuBtn) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleActionMenu(menuBtn);
        });
    }
}

// Helper functions
function parseDate(dateString) {
    // Convert "Oct 8, 2025" to "2025-10-08"
    const months = {
        'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04',
        'May': '05', 'Jun': '06', 'Jul': '07', 'Aug': '08',
        'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
    };
    const parts = dateString.split(', ');
    if (parts.length === 2) {
        const datePart = parts[0].split(' ');
        const month = months[datePart[0]];
        const day = datePart[1].padStart(2, '0');
        const year = parts[1];
        return `${year}-${month}-${day}`;
    }
    return new Date().toISOString().split('T')[0];
}

function formatDate(dateString) {
    // Convert "2025-10-08" to "Oct 8, 2025"
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

// Create modal helper
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'exam-timetable-modal';
    modal.innerHTML = `
        <div class="exam-timetable-modal-content">
            <div class="exam-timetable-modal-header">
                <h3>${title}</h3>
                <button class="exam-timetable-modal-close">&times;</button>
            </div>
            <div class="exam-timetable-modal-body">
                ${content}
            </div>
            <div class="modal-footer">
                <button class="btn btn-blue exam-timetable-modal-close-btn">Close</button>
            </div>
        </div>
    `;

    modal.querySelector('.exam-timetable-modal-close').addEventListener('click', () => {
        modal.remove();
    });

    modal.querySelector('.exam-timetable-modal-close-btn').addEventListener('click', () => {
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
    notification.className = `exam-timetable-notification notification-${type}`;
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

