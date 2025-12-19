// Teacher Attendance Management Functionality

document.addEventListener('DOMContentLoaded', function() {
    initProfileButton();
    initNotificationButton();
    initBackButton();
    initFilters();
    initSearchBar();
    initTableInteractions();
    initExportFunctionality();
    setDefaultDate();
});

// Set default date to today
function setDefaultDate() {
    const dateFilter = document.getElementById('dateFilter');
    if (dateFilter) {
        const today = new Date().toISOString().split('T')[0];
        dateFilter.value = today;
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
                    <i class="fa fa-check-circle"></i>
                    <div class="notification-text">
                        <strong>Attendance Reminder</strong>
                        <p>Remember to mark attendance for today's classes</p>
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

// Initialize filters
function initFilters() {
    const classFilter = document.getElementById('classFilter');
    const dateFilter = document.getElementById('dateFilter');

    if (classFilter) {
        classFilter.addEventListener('change', () => {
            filterTable();
        });
    }

    if (dateFilter) {
        dateFilter.addEventListener('change', () => {
            filterTable();
        });
    }
}

// Filter table
function filterTable() {
    const classFilter = document.getElementById('classFilter');
    const dateFilter = document.getElementById('dateFilter');
    const selectedClass = classFilter ? classFilter.value : 'All Classes';
    const selectedDate = dateFilter ? dateFilter.value : '';

    const table = document.querySelector('table tbody');
    if (!table) return;

    const rows = table.querySelectorAll('tr');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const rowClass = cells[1] ? cells[1].textContent.trim() : '';
        const rowDate = cells[0] ? cells[0].textContent.trim() : '';

        let show = true;

        if (selectedClass !== 'All Classes' && !rowClass.includes(selectedClass)) {
            show = false;
        }

        if (selectedDate) {
            const dateStr = new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            if (!rowDate.includes(dateStr.split(',')[0])) {
                show = false;
            }
        }

        row.style.display = show ? '' : 'none';
    });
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
        row.addEventListener('mouseenter', () => {
            row.style.backgroundColor = '#f8f9fa';
        });
        row.addEventListener('mouseleave', () => {
            row.style.backgroundColor = '';
        });
    });
}

// Mark attendance
function markAttendance() {
    const modal = document.createElement('div');
    modal.className = 'teacher-modal';
    modal.innerHTML = `
        <div class="teacher-modal-content" style="max-width: 700px;">
            <div class="teacher-modal-header">
                <h3>Mark Attendance</h3>
                <button class="teacher-modal-close">&times;</button>
            </div>
            <div class="teacher-modal-body">
                <div style="display: grid; gap: 15px;">
                    <div>
                        <label style="display: block; font-weight: 600; margin-bottom: 8px;">Select Class</label>
                        <select id="attendanceClass" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px;">
                            <option>Mathematics - Basic 5A</option>
                            <option>English - Basic 5B</option>
                            <option>Science - Basic 6A</option>
                        </select>
                    </div>
                    <div>
                        <label style="display: block; font-weight: 600; margin-bottom: 8px;">Date</label>
                        <input type="date" id="attendanceDate" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px;" value="${new Date().toISOString().split('T')[0]}">
                    </div>
                    <div>
                        <label style="display: block; font-weight: 600; margin-bottom: 8px;">Session</label>
                        <select id="attendanceSession" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px;">
                            <option>Morning</option>
                            <option>Afternoon</option>
                        </select>
                    </div>
                    <div style="margin-top: 20px;">
                        <h4 style="margin-bottom: 15px;">Student Attendance</h4>
                        <div style="max-height: 300px; overflow-y: auto; border: 1px solid #e0e0e0; border-radius: 8px; padding: 15px;">
                            <div style="display: grid; gap: 10px;" id="studentAttendanceList">
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                                    <span>STU-2025-001 - Prince Mensah</span>
                                    <select style="padding: 5px 10px; border: 1px solid #e0e0e0; border-radius: 6px;">
                                        <option>Present</option>
                                        <option>Absent</option>
                                        <option>Late</option>
                                    </select>
                                </div>
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                                    <span>STU-2025-002 - Sarah Johnson</span>
                                    <select style="padding: 5px 10px; border: 1px solid #e0e0e0; border-radius: 6px;">
                                        <option>Present</option>
                                        <option>Absent</option>
                                        <option>Late</option>
                                    </select>
                                </div>
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                                    <span>STU-2025-003 - Michael Brown</span>
                                    <select style="padding: 5px 10px; border: 1px solid #e0e0e0; border-radius: 6px;">
                                        <option>Present</option>
                                        <option>Absent</option>
                                        <option>Late</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="teacher-modal-footer">
                <button class="btn btn-primary" onclick="saveAttendance()">Save Attendance</button>
                <button class="btn btn-secondary" onclick="this.closest('.teacher-modal').remove()">Cancel</button>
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

// Save attendance
function saveAttendance() {
    // Get attendance data from modal
    const classSelect = document.getElementById('attendanceClass');
    const dateInput = document.getElementById('attendanceDate');
    const sessionSelect = document.getElementById('attendanceSession');
    const studentList = document.getElementById('studentAttendanceList');
    
    if (!classSelect || !dateInput || !studentList) {
        showNotification('Error: Missing form data', 'error');
        return;
    }
    
    const className = classSelect.value;
    const date = dateInput.value;
    const session = sessionSelect.value;
    
    // Find class ID from shared data
    const classes = SharedData ? SharedData.getClasses() : [];
    const classData = classes.find(c => c.name === className);
    const classId = classData ? classData.id : `CLASS-${Date.now()}`;
    
    // Collect attendance records
    const attendanceRecords = [];
    const studentRows = studentList.querySelectorAll('div[style*="display: flex"]');
    
    studentRows.forEach(row => {
        const studentText = row.querySelector('span').textContent;
        const statusSelect = row.querySelector('select');
        
        // Extract student ID from text (e.g., "STU-2025-001 - Prince Mensah")
        const studentIdMatch = studentText.match(/(STU-\d+-\d+)/);
        if (studentIdMatch && statusSelect) {
            attendanceRecords.push({
                studentId: studentIdMatch[1],
                classId: classId,
                date: date,
                status: statusSelect.value,
                remarks: session
            });
        }
    });
    
    // Save to shared data if available
    if (typeof markAttendanceToShared === 'function') {
        const result = markAttendanceToShared(attendanceRecords);
        if (result.success) {
            showNotification(`Attendance marked successfully for ${result.successCount} students!`, 'success');
        } else {
            showNotification(`Attendance saved with ${result.failCount} errors`, 'error');
        }
    } else {
        // Fallback to local notification
        showNotification('Attendance marked successfully!', 'success');
    }
    
    const modal = document.querySelector('.teacher-modal');
    if (modal) {
        modal.remove();
    }
    
    // Reload page or update table
    setTimeout(() => {
        location.reload();
    }, 1500);
}

// View attendance details
function viewAttendanceDetails(date, className) {
    const modal = document.createElement('div');
    modal.className = 'teacher-modal';
    modal.innerHTML = `
        <div class="teacher-modal-content" style="max-width: 800px;">
            <div class="teacher-modal-header">
                <h3>Attendance Details - ${className}</h3>
                <button class="teacher-modal-close">&times;</button>
            </div>
            <div class="teacher-modal-body">
                <div style="margin-bottom: 20px;">
                    <strong>Date:</strong> ${date}<br>
                    <strong>Class:</strong> ${className}
                </div>
                <table style="width: 100%;">
                    <thead>
                        <tr>
                            <th>Student ID</th>
                            <th>Name</th>
                            <th>Status</th>
                            <th>Remarks</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>STU-2025-001</td>
                            <td>Prince Mensah</td>
                            <td><span class="status-badge present">Present</span></td>
                            <td>-</td>
                        </tr>
                        <tr>
                            <td>STU-2025-002</td>
                            <td>Sarah Johnson</td>
                            <td><span class="status-badge present">Present</span></td>
                            <td>-</td>
                        </tr>
                        <tr>
                            <td>STU-2025-003</td>
                            <td>Michael Brown</td>
                            <td><span class="status-badge absent">Absent</span></td>
                            <td>Excused</td>
                        </tr>
                    </tbody>
                </table>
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

// Initialize export functionality
function initExportFunctionality() {
    const header = document.querySelector('.content-section h2');
    if (header && !document.querySelector('.export-attendance-btn')) {
        header.style.display = 'flex';
        header.style.justifyContent = 'space-between';
        header.style.alignItems = 'center';
        
        const exportBtn = document.createElement('button');
        exportBtn.className = 'btn btn-secondary export-attendance-btn';
        exportBtn.style.cssText = 'margin-left: auto;';
        exportBtn.innerHTML = '<i class="fa fa-download" style="margin-right: 8px"></i>Export';
        exportBtn.addEventListener('click', exportAttendance);
        header.appendChild(exportBtn);
    }
}

// Export attendance data
function exportAttendance() {
    const table = document.querySelector('table');
    if (!table) return;

    let csv = 'Date,Class,Subject,Present,Absent,Attendance Rate\n';
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 6) {
            const date = cells[0].textContent.trim();
            const className = cells[1].textContent.trim();
            const subject = cells[2].textContent.trim();
            const present = cells[3].textContent.trim();
            const absent = cells[4].textContent.trim();
            const rate = cells[5].textContent.trim();
            csv += `"${date}","${className}","${subject}","${present}","${absent}","${rate}"\n`;
        }
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    showNotification('Attendance data exported successfully!', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.teacher-attendance-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `teacher-attendance-notification notification-${type}`;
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

