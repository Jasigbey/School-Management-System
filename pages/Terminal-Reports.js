// Terminal Reports page functionality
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
        
        initTerminalReportsButtons();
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

// Initialize terminal reports page buttons
function initTerminalReportsButtons() {
    // New Report button - navigate to new report page
    const newReportBtn = document.querySelector('.btn.btn-blue');
    if (newReportBtn) {
        newReportBtn.addEventListener('click', () => {
            window.location.href = 'New-Terminal-Report.html';
        });
    }
}

// Initialize table actions (View Results, Approve Results, Menu)
function initTableActions() {
    console.log('Initializing table actions...');
    
    // View Results buttons - select all links that are not green
    const viewButtons = document.querySelectorAll('.actions .link:not(.green)');
    console.log('View buttons found:', viewButtons.length);
    viewButtons.forEach(btn => {
        if (btn.textContent.includes('View Results') || btn.textContent.includes('View')) {
            // Remove any existing listeners by cloning
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            
            newBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('View Results clicked');
                const row = newBtn.closest('tr');
                if (row) {
                    viewResults(row);
                }
            });
        }
    });

    // Approve Results buttons - select green links
    const approveButtons = document.querySelectorAll('.actions .link.green');
    console.log('Approve buttons found:', approveButtons.length);
    approveButtons.forEach(btn => {
        if (btn.textContent.includes('Approve') && !btn.style.pointerEvents) {
            // Remove any existing listeners by cloning
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            
            newBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Approve Results clicked');
                const row = newBtn.closest('tr');
                if (row) {
                    approveResults(row);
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

// View student results
function viewResults(row) {
    const cells = row.querySelectorAll('td');
    const studentName = cells[0].textContent.split('\n')[0].trim();
    const studentId = cells[0].querySelector('.sub')?.textContent.trim() || 'N/A';
    const gender = cells[1].textContent.trim();
    const className = cells[2].textContent.trim();

    // Generate sample results data
    const subjects = [
        { name: 'Mathematics', score: 85, grade: 'A', position: 3 },
        { name: 'English', score: 92, grade: 'A', position: 1 },
        { name: 'Science', score: 78, grade: 'B+', position: 5 },
        { name: 'Social Studies', score: 88, grade: 'A', position: 2 },
        { name: 'R.M.E', score: 90, grade: 'A', position: 2 },
        { name: 'Physical Education', score: 95, grade: 'A+', position: 1 },
        { name: 'ICT', score: 82, grade: 'B+', position: 4 }
    ];

    const totalScore = subjects.reduce((sum, sub) => sum + sub.score, 0);
    const average = (totalScore / subjects.length).toFixed(1);
    const overallGrade = getOverallGrade(average);
    const overallPosition = 2;

    const modal = createModal('Terminal Report - View Results', `
        <div class="results-view">
            <div class="results-header">
                <div class="student-info-header">
                    <h3>${studentName}</h3>
                    <p class="student-id">Student ID: ${studentId}</p>
                    <p class="student-class">Class: ${className} | Gender: ${gender}</p>
                </div>
                <div class="results-summary">
                    <div class="summary-item">
                        <span class="summary-label">Total Score</span>
                        <span class="summary-value">${totalScore}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Average</span>
                        <span class="summary-value">${average}%</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Overall Grade</span>
                        <span class="summary-value grade-${overallGrade.toLowerCase()}">${overallGrade}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Position</span>
                        <span class="summary-value">${overallPosition}</span>
                    </div>
                </div>
            </div>
            <div class="results-table-container">
                <table class="results-table">
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Score</th>
                            <th>Grade</th>
                            <th>Position</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${subjects.map(subject => `
                            <tr>
                                <td>${subject.name}</td>
                                <td>${subject.score}</td>
                                <td><span class="grade grade-${subject.grade.replace('+', '-plus').toLowerCase()}">${subject.grade}</span></td>
                                <td>${subject.position}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <div class="results-footer">
                <button class="btn btn-blue" onclick="this.closest('.terminal-reports-modal').querySelector('.terminal-reports-modal-close').click(); window.print();">
                    <i class="fa fa-print"></i> Print Report
                </button>
                <button class="btn btn-outline" onclick="downloadReport('${studentName}', '${studentId}')">
                    <i class="fa fa-download"></i> Download PDF
                </button>
            </div>
        </div>
    `);
    document.body.appendChild(modal);
}

// Approve results
function approveResults(row) {
    const cells = row.querySelectorAll('td');
    const studentName = cells[0].textContent.split('\n')[0].trim();
    const studentId = cells[0].querySelector('.sub')?.textContent.trim() || 'N/A';
    
    // Check if already approved
    const actionsCell = row.querySelector('.actions');
    const isAlreadyApproved = actionsCell.querySelector('.approved-badge') || 
                              actionsCell.querySelector('.link.green')?.textContent.includes('Approved');
    
    if (isAlreadyApproved) {
        showNotification(`Terminal report for ${studentName} is already approved`, 'info');
        return;
    }

    if (confirm(`Are you sure you want to approve the terminal report for ${studentName} (ID: ${studentId})?`)) {
        // Update the approve button to show approved state
        const approveBtn = row.querySelector('.link.green');
        if (approveBtn) {
            approveBtn.innerHTML = '<i class="fa fa-check-circle" aria-hidden="true"></i> Approved';
            approveBtn.style.opacity = '0.6';
            approveBtn.style.cursor = 'default';
            approveBtn.style.pointerEvents = 'none';
        }

        // Add approved indicator on the right side
        if (!actionsCell.querySelector('.approved-badge')) {
            const badge = document.createElement('span');
            badge.className = 'approved-badge';
            badge.innerHTML = '<i class="fa fa-check"></i> Approved';
            badge.style.cssText = 'color: #10b981; font-size: 13px; font-weight: 600; margin-left: auto; display: flex; align-items: center; gap: 5px;';
            actionsCell.appendChild(badge);
        }

        showNotification(`Terminal report approved for ${studentName}`, 'success');
    }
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
            <i class="fa fa-eye"></i> View Results
        </div>
        <div class="action-menu-item" data-action="approve">
            <i class="fa fa-check-circle"></i> Approve Results
        </div>
        <div class="action-menu-item" data-action="edit">
            <i class="fa fa-edit"></i> Edit Results
        </div>
        <div class="action-menu-item" data-action="print">
            <i class="fa fa-print"></i> Print Report
        </div>
        <div class="action-menu-item" data-action="download">
            <i class="fa fa-download"></i> Download PDF
        </div>
        <div class="action-menu-item" data-action="email">
            <i class="fa fa-envelope"></i> Email Report
        </div>
        <div class="action-menu-item danger" data-action="delete">
            <i class="fa fa-trash"></i> Delete Report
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
    const studentName = cells[0].textContent.split('\n')[0].trim();
    const studentId = cells[0].querySelector('.sub')?.textContent.trim() || 'N/A';

    switch (action) {
        case 'view':
            viewResults(row);
            break;
        case 'approve':
            approveResults(row);
            break;
        case 'edit':
            editResults(row);
            break;
        case 'print':
            printReport(row);
            break;
        case 'download':
            downloadReport(studentName, studentId);
            break;
        case 'email':
            emailReport(row);
            break;
        case 'delete':
            deleteReport(row);
            break;
    }
}

// Edit results
function editResults(row) {
    const cells = row.querySelectorAll('td');
    const studentName = cells[0].textContent.split('\n')[0].trim();
    const studentId = cells[0].querySelector('.sub')?.textContent.trim() || 'N/A';

    showNotification(`Edit functionality for ${studentName}'s results will be available soon.`, 'info');
    // In production, this would navigate to an edit page or open an edit modal
}

// Print report
function printReport(row) {
    viewResults(row);
    setTimeout(() => {
        window.print();
    }, 500);
}

// Download report
function downloadReport(studentName, studentId) {
    const filename = `Terminal_Report_${studentName.replace(/\s+/g, '_')}_${studentId}.pdf`;
    showNotification(`Downloading ${filename}...`, 'info');
    
    // Simulate download
    setTimeout(() => {
        showNotification(`${filename} downloaded successfully!`, 'success');
    }, 1500);
}

// Email report
function emailReport(row) {
    const cells = row.querySelectorAll('td');
    const studentName = cells[0].textContent.split('\n')[0].trim();
    
    const modal = createModal('Email Terminal Report', `
        <div class="email-form">
            <p>Send terminal report for <strong>${studentName}</strong> via email</p>
            <div class="form-group">
                <label>Recipient Email:</label>
                <input type="email" id="email-recipient" placeholder="parent@example.com" class="form-input">
            </div>
            <div class="form-group">
                <label>Subject:</label>
                <input type="text" id="email-subject" value="Terminal Report - ${studentName}" class="form-input">
            </div>
            <div class="form-group">
                <label>Message (Optional):</label>
                <textarea id="email-message" rows="4" class="form-input" placeholder="Add a personal message..."></textarea>
            </div>
        </div>
    `);

    // Add custom buttons
    const modalFooter = modal.querySelector('.modal-footer');
    if (modalFooter) {
        modalFooter.innerHTML = `
            <button class="btn btn-outline" id="email-cancel">Cancel</button>
            <button class="btn btn-blue" id="email-send">Send Email</button>
        `;

        modal.querySelector('#email-cancel').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#email-send').addEventListener('click', () => {
            const recipient = document.getElementById('email-recipient').value;
            if (recipient && recipient.includes('@')) {
                showNotification(`Terminal report sent to ${recipient}`, 'success');
                modal.remove();
            } else {
                showNotification('Please enter a valid email address', 'error');
            }
        });
    }

    document.body.appendChild(modal);
}

// Delete report
function deleteReport(row) {
    const cells = row.querySelectorAll('td');
    const studentName = cells[0].textContent.split('\n')[0].trim();
    const studentId = cells[0].querySelector('.sub')?.textContent.trim() || 'N/A';

    if (confirm(`Are you sure you want to delete the terminal report for ${studentName} (ID: ${studentId})? This action cannot be undone.`)) {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        row.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            row.remove();
            showNotification('Terminal report deleted successfully', 'success');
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
                    <h3>Filter Terminal Reports</h3>
                    <button class="filter-modal-close">&times;</button>
                </div>
                <div class="filter-modal-body">
                    <div class="filter-group">
                        <label>Class</label>
                        <select id="filter-class" class="filter-select">
                            <option value="">All Classes</option>
                            <option value="Kindergarten A">Kindergarten A</option>
                            <option value="Class 2 A">Class 2 A</option>
                            <option value="Class 2 B">Class 2 B</option>
                            <option value="Class 4 B">Class 4 B</option>
                            <option value="Class 6">Class 6</option>
                            <option value="JHS 1">JHS 1</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Gender</label>
                        <select id="filter-gender" class="filter-select">
                            <option value="">All Genders</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Status</label>
                        <select id="filter-status" class="filter-select">
                            <option value="">All Status</option>
                            <option value="approved">Approved</option>
                            <option value="pending">Pending</option>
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
    const className = document.getElementById('filter-class').value;
    const gender = document.getElementById('filter-gender').value;
    const status = document.getElementById('filter-status').value;

    const rows = document.querySelectorAll('tbody tr');
    let visibleCount = 0;

    rows.forEach(row => {
        let showRow = true;
        const cells = row.querySelectorAll('td');

        // Filter by class
        if (className && cells[2]) {
            if (!cells[2].textContent.includes(className)) {
                showRow = false;
            }
        }

        // Filter by gender
        if (gender && cells[1]) {
            if (!cells[1].textContent.includes(gender)) {
                showRow = false;
            }
        }

        // Filter by status (approved/pending)
        if (status && cells[3]) {
            const actionsCell = cells[3];
            const isApproved = actionsCell.querySelector('.approved-badge') || 
                             actionsCell.querySelector('.link.green')?.textContent.includes('Approved');
            
            if (status === 'approved' && !isApproved) {
                showRow = false;
            } else if (status === 'pending' && isApproved) {
                showRow = false;
            }
        }

        row.style.display = showRow ? '' : 'none';
        if (showRow) visibleCount++;
    });

    showNotification(`Showing ${visibleCount} of ${rows.length} reports`, 'info');
}

// Reset filters
function resetFilters() {
    const filterModal = document.getElementById('filter-modal');
    if (filterModal) {
        document.getElementById('filter-class').value = '';
        document.getElementById('filter-gender').value = '';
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

// Helper function to get overall grade
function getOverallGrade(average) {
    if (average >= 90) return 'A+';
    if (average >= 80) return 'A';
    if (average >= 70) return 'B+';
    if (average >= 60) return 'B';
    if (average >= 50) return 'C+';
    if (average >= 40) return 'C';
    return 'D';
}

// Create modal helper
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'terminal-reports-modal';
    modal.innerHTML = `
        <div class="terminal-reports-modal-content">
            <div class="terminal-reports-modal-header">
                <h3>${title}</h3>
                <button class="terminal-reports-modal-close">&times;</button>
            </div>
            <div class="terminal-reports-modal-body">
                ${content}
            </div>
            <div class="modal-footer">
                <button class="btn btn-blue terminal-reports-modal-close-btn">Close</button>
            </div>
        </div>
    `;

    modal.querySelector('.terminal-reports-modal-close').addEventListener('click', () => {
        modal.remove();
    });

    modal.querySelector('.terminal-reports-modal-close-btn').addEventListener('click', () => {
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
    notification.className = `terminal-reports-notification notification-${type}`;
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

