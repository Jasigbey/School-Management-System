// Student Fees Page Functionality

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initProfileButton();
    initNotificationButton();
    initBackButton();
    initFilters();
    initSearchBar();
    initTableInteractions();
    initReceiptButtons();
    initExportFunctionality();
    calculateFeeSummary();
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
                    <i class="fa fa-money-bill"></i>
                    <div class="notification-text">
                        <strong>Payment Reminder</strong>
                        <p>Tuition fee payment due in 5 days</p>
                        <span class="notification-time">1 hour ago</span>
                    </div>
                </div>
                <div class="notification-item">
                    <i class="fa fa-check-circle"></i>
                    <div class="notification-text">
                        <strong>Payment Received</strong>
                        <p>Your library fee payment has been confirmed</p>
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
    // Add filter dropdown if not exists
    const header = document.querySelector('.content-section h2');
    if (header && !document.querySelector('.fees-filter-container')) {
        const filterContainer = document.createElement('div');
        filterContainer.className = 'fees-filter-container';
        filterContainer.style.cssText = 'margin: 20px 0; display: flex; gap: 10px; align-items: center;';
        filterContainer.innerHTML = `
            <select id="statusFilter" style="padding: 10px; border: 1px solid #e0e0e0; border-radius: 8px; font-size: 14px; font-family: Poppins, sans-serif;">
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="overdue">Overdue</option>
            </select>
            <select id="termFilter" style="padding: 10px; border: 1px solid #e0e0e0; border-radius: 8px; font-size: 14px; font-family: Poppins, sans-serif;">
                <option value="all">All Terms</option>
                <option value="1st Term">1st Term</option>
                <option value="2nd Term">2nd Term</option>
                <option value="3rd Term">3rd Term</option>
            </select>
        `;
        header.parentNode.insertBefore(filterContainer, header.nextElementSibling.nextElementSibling);

        const statusFilter = document.getElementById('statusFilter');
        const termFilter = document.getElementById('termFilter');

        if (statusFilter) {
            statusFilter.addEventListener('change', () => {
                filterTableByStatus(statusFilter.value);
            });
        }

        if (termFilter) {
            termFilter.addEventListener('change', () => {
                filterTableByTerm(termFilter.value);
            });
        }
    }
}

// Filter table by status
function filterTableByStatus(status) {
    const table = document.querySelector('table tbody');
    if (!table) return;

    const rows = table.querySelectorAll('tr');
    rows.forEach(row => {
        const statusCell = row.querySelector('td:nth-child(4)');
        if (statusCell) {
            const statusBadge = statusCell.querySelector('.status-badge');
            const rowStatus = statusBadge ? statusBadge.textContent.trim().toLowerCase() : '';
            
            if (status === 'all' || rowStatus === status) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    });
    showNotification(`Filtered by status: ${status}`, 'info');
}

// Filter table by term
function filterTableByTerm(term) {
    const table = document.querySelector('table tbody');
    if (!table) return;

    const rows = table.querySelectorAll('tr');
    rows.forEach(row => {
        const feeTypeCell = row.querySelector('td:first-child');
        if (feeTypeCell) {
            const feeType = feeTypeCell.textContent.trim();
            
            if (term === 'all' || feeType.includes(term)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    });
    showNotification(`Filtered by term: ${term}`, 'info');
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

    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        row.style.cursor = 'pointer';
        row.addEventListener('click', (e) => {
            // Don't trigger if clicking on button
            if (!e.target.closest('button')) {
                showFeeDetails(row);
            }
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

// Show fee details
function showFeeDetails(row) {
    const cells = row.querySelectorAll('td');
    const feeType = cells[0].textContent.trim();
    const amount = cells[1].textContent.trim();
    const dueDate = cells[2].textContent.trim();
    const status = cells[3].textContent.trim();
    const paymentDate = cells[4].textContent.trim();

    const modal = document.createElement('div');
    modal.className = 'fees-modal';
    modal.innerHTML = `
        <div class="fees-modal-content">
            <div class="fees-modal-header">
                <h3>Fee Details</h3>
                <button class="fees-modal-close">&times;</button>
            </div>
            <div class="fees-modal-body">
                <div style="display: grid; gap: 15px;">
                    <div>
                        <strong>Fee Type:</strong> ${feeType}
                    </div>
                    <div>
                        <strong>Amount:</strong> ${amount}
                    </div>
                    <div>
                        <strong>Due Date:</strong> ${dueDate}
                    </div>
                    <div>
                        <strong>Status:</strong> ${status}
                    </div>
                    <div>
                        <strong>Payment Date:</strong> ${paymentDate || 'Not paid'}
                    </div>
                </div>
            </div>
            <div class="fees-modal-footer">
                <button class="btn btn-primary" onclick="this.closest('.fees-modal').remove()">Close</button>
                ${status.includes('Paid') ? '<button class="btn btn-secondary" onclick="downloadReceipt(\'' + feeType + '\', \'' + amount + '\', \'' + paymentDate + '\')">Download Receipt</button>' : ''}
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('.fees-modal-close').addEventListener('click', () => {
        modal.remove();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Initialize receipt buttons
function initReceiptButtons() {
    const receiptButtons = document.querySelectorAll('table tbody button');
    receiptButtons.forEach(button => {
        if (button.textContent.trim() === 'Receipt') {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const row = button.closest('tr');
                const cells = row.querySelectorAll('td');
                const feeType = cells[0].textContent.trim();
                const amount = cells[1].textContent.trim();
                const paymentDate = cells[4].textContent.trim();
                downloadReceipt(feeType, amount, paymentDate);
            });
        }
    });
}

// Download receipt
function downloadReceipt(feeType, amount, paymentDate) {
    const studentData = JSON.parse(localStorage.getItem('schoolsys_user') || '{}');
    const studentName = studentData.name || 'Prince Mensah';
    const studentId = studentData.id || 'STU-2025-001';

    // Create receipt HTML
    const receiptHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Payment Receipt - ${feeType}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; }
                .receipt-header { text-align: center; margin-bottom: 30px; }
                .receipt-header h1 { color: #0f2a3b; }
                .receipt-details { margin: 20px 0; }
                .receipt-details table { width: 100%; border-collapse: collapse; }
                .receipt-details td { padding: 10px; border-bottom: 1px solid #e0e0e0; }
                .receipt-details td:first-child { font-weight: bold; width: 40%; }
                .receipt-footer { margin-top: 40px; text-align: center; color: #666; }
            </style>
        </head>
        <body>
            <div class="receipt-header">
                <h1>Bridge International School</h1>
                <p>Payment Receipt</p>
            </div>
            <div class="receipt-details">
                <table>
                    <tr><td>Student Name:</td><td>${studentName}</td></tr>
                    <tr><td>Student ID:</td><td>${studentId}</td></tr>
                    <tr><td>Fee Type:</td><td>${feeType}</td></tr>
                    <tr><td>Amount:</td><td>${amount}</td></tr>
                    <tr><td>Payment Date:</td><td>${paymentDate}</td></tr>
                    <tr><td>Receipt Number:</td><td>RCP-${Date.now()}</td></tr>
                </table>
            </div>
            <div class="receipt-footer">
                <p>This is a computer-generated receipt. No signature required.</p>
                <p>Thank you for your payment!</p>
            </div>
        </body>
        </html>
    `;

    // Create blob and download
    const blob = new Blob([receiptHTML], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Receipt_${feeType.replace(/\s+/g, '_')}_${paymentDate.replace(/\s+/g, '_')}.html`;
    a.click();
    window.URL.revokeObjectURL(url);
    showNotification('Receipt downloaded successfully!', 'success');
}

// Calculate fee summary
function calculateFeeSummary() {
    const table = document.querySelector('table tbody');
    if (!table) return;

    let totalOutstanding = 0;
    let totalPaid = 0;
    let nextDueDate = null;

    const rows = table.querySelectorAll('tr');
    const today = new Date();

    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 5) {
            const amountText = cells[1].textContent.trim();
            const amount = parseFloat(amountText.replace(/[^0-9.]/g, ''));
            const status = cells[3].textContent.trim();
            const dueDateText = cells[2].textContent.trim();

            if (status.includes('Paid')) {
                totalPaid += amount;
            } else {
                totalOutstanding += amount;
                // Find next due date
                const dueDate = parseDate(dueDateText);
                if (dueDate && dueDate >= today) {
                    if (!nextDueDate || dueDate < nextDueDate) {
                        nextDueDate = dueDate;
                    }
                }
            }
        }
    });

    // Update summary cards
    updateSummaryCard(0, formatCurrency(totalOutstanding));
    updateSummaryCard(1, formatCurrency(totalPaid));
    
    if (nextDueDate) {
        const dateStr = nextDueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        updateSummaryCard(2, dateStr);
    }
}

// Update summary card
function updateSummaryCard(index, value) {
    const cards = document.querySelectorAll('.content-section > div[style*="grid-template-columns"] > div');
    if (cards[index]) {
        const valueDiv = cards[index].querySelector('div[style*="font-size: 32px"]');
        if (valueDiv) {
            valueDiv.textContent = value;
        }
    }
}

// Format currency
function formatCurrency(amount) {
    return 'GH₵' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Parse date string
function parseDate(dateString) {
    const months = {
        'Jan': 0, 'Feb': 1, 'Mar': 2, 'Apr': 3, 'May': 4, 'Jun': 5,
        'Jul': 6, 'Aug': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dec': 11
    };
    
    const match = dateString.match(/(\w+)\s+(\d+),\s+(\d+)/);
    if (match) {
        const month = months[match[1]];
        const day = parseInt(match[2]);
        const year = parseInt(match[3]);
        return new Date(year, month, day);
    }
    return null;
}

// Initialize export functionality
function initExportFunctionality() {
    const header = document.querySelector('.content-section h2');
    if (header && !document.querySelector('.export-fees-btn')) {
        // Make header a flex container
        header.style.display = 'flex';
        header.style.justifyContent = 'space-between';
        header.style.alignItems = 'center';
        
        const exportBtn = document.createElement('button');
        exportBtn.className = 'btn btn-secondary export-fees-btn';
        exportBtn.style.cssText = 'margin-left: auto;';
        exportBtn.innerHTML = '<i class="fa fa-download" style="margin-right: 8px"></i>Export';
        exportBtn.addEventListener('click', exportFees);
        header.appendChild(exportBtn);
    }
}

// Export fees data
function exportFees() {
    const table = document.querySelector('table');
    if (!table) return;

    let csv = 'Fee Type,Amount,Due Date,Status,Payment Date\n';
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 5) {
            const feeType = cells[0].textContent.trim();
            const amount = cells[1].textContent.trim();
            const dueDate = cells[2].textContent.trim();
            const status = cells[3].textContent.trim();
            const paymentDate = cells[4].textContent.trim();
            csv += `"${feeType}","${amount}","${dueDate}","${status}","${paymentDate}"\n`;
        }
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fees_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    showNotification('Fees data exported successfully!', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.student-fees-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `student-fees-notification notification-${type}`;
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

