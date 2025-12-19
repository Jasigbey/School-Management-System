// Teacher Grading Functionality

document.addEventListener('DOMContentLoaded', function() {
    initProfileButton();
    initNotificationButton();
    initBackButton();
    initFilters();
    initSearchBar();
    initTableInteractions();
    initExportFunctionality();
});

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
                    <i class="fa fa-graduation-cap"></i>
                    <div class="notification-text">
                        <strong>Grade Submission Due</strong>
                        <p>Midterm grades due by Friday</p>
                        <span class="notification-time">2 hours ago</span>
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
    const termFilter = document.getElementById('termFilter');

    if (classFilter) {
        classFilter.addEventListener('change', () => {
            filterTable();
        });
    }

    if (termFilter) {
        termFilter.addEventListener('change', () => {
            filterTable();
        });
    }
}

// Filter table
function filterTable() {
    const classFilter = document.getElementById('classFilter');
    const termFilter = document.getElementById('termFilter');
    const selectedClass = classFilter ? classFilter.value : 'All Classes';
    const selectedTerm = termFilter ? termFilter.value : 'All Terms';

    const table = document.querySelector('table tbody');
    if (!table) return;

    const rows = table.querySelectorAll('tr');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const rowClass = cells[2] ? cells[2].textContent.trim() : '';

        let show = true;

        if (selectedClass !== 'All Classes' && !rowClass.includes(selectedClass)) {
            show = false;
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

// Enter grades
function enterGrades() {
    const modal = document.createElement('div');
    modal.className = 'teacher-modal';
    modal.innerHTML = `
        <div class="teacher-modal-content" style="max-width: 700px;">
            <div class="teacher-modal-header">
                <h3>Enter Grades</h3>
                <button class="teacher-modal-close">&times;</button>
            </div>
            <div class="teacher-modal-body">
                <div style="display: grid; gap: 15px;">
                    <div>
                        <label style="display: block; font-weight: 600; margin-bottom: 8px;">Select Class</label>
                        <select id="gradeClass" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px;">
                            <option>Mathematics - Basic 5A</option>
                            <option>English - Basic 5B</option>
                            <option>Science - Basic 6A</option>
                        </select>
                    </div>
                    <div>
                        <label style="display: block; font-weight: 600; margin-bottom: 8px;">Assessment Type</label>
                        <select id="assessmentType" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px;">
                            <option>Assignment</option>
                            <option>Midterm Exam</option>
                            <option>Final Exam</option>
                            <option>Quiz</option>
                        </select>
                    </div>
                    <div>
                        <label style="display: block; font-weight: 600; margin-bottom: 8px;">Term</label>
                        <select id="gradeTerm" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px;">
                            <option>1st Term 2025/2026</option>
                            <option>2nd Term 2024/2025</option>
                        </select>
                    </div>
                    <div style="margin-top: 20px;">
                        <h4 style="margin-bottom: 15px;">Student Grades</h4>
                        <div style="max-height: 300px; overflow-y: auto; border: 1px solid #e0e0e0; border-radius: 8px; padding: 15px;">
                            <div style="display: grid; gap: 10px;" id="studentGradesList">
                                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 10px; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                                    <span>STU-2025-001 - Prince Mensah</span>
                                    <input type="number" min="0" max="100" placeholder="Score" style="padding: 8px; border: 1px solid #e0e0e0; border-radius: 6px;">
                                </div>
                                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 10px; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                                    <span>STU-2025-002 - Sarah Johnson</span>
                                    <input type="number" min="0" max="100" placeholder="Score" style="padding: 8px; border: 1px solid #e0e0e0; border-radius: 6px;">
                                </div>
                                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 10px; align-items: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                                    <span>STU-2025-003 - Michael Brown</span>
                                    <input type="number" min="0" max="100" placeholder="Score" style="padding: 8px; border: 1px solid #e0e0e0; border-radius: 6px;">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="teacher-modal-footer">
                <button class="btn btn-primary" onclick="saveGrades()">Save Grades</button>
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

// Save grades
function saveGrades() {
    showNotification('Grades saved successfully!', 'success');
    const modal = document.querySelector('.teacher-modal');
    if (modal) {
        modal.remove();
    }
    setTimeout(() => {
        location.reload();
    }, 1500);
}

// Edit grade
function editGrade(studentId) {
    const row = Array.from(document.querySelectorAll('tbody tr')).find(r => 
        r.querySelector('td:first-child').textContent.trim() === studentId
    );
    
    if (!row) return;

    const cells = row.querySelectorAll('td');
    const name = cells[1].textContent.trim();
    const studentClass = cells[2].textContent.trim();
    const assignment = cells[3].textContent.trim();
    const midterm = cells[4].textContent.trim();
    const final = cells[5].textContent.trim();

    const modal = document.createElement('div');
    modal.className = 'teacher-modal';
    modal.innerHTML = `
        <div class="teacher-modal-content">
            <div class="teacher-modal-header">
                <h3>Edit Grade - ${name}</h3>
                <button class="teacher-modal-close">&times;</button>
            </div>
            <div class="teacher-modal-body">
                <div style="display: grid; gap: 15px;">
                    <div>
                        <label style="display: block; font-weight: 600; margin-bottom: 8px;">Student</label>
                        <input type="text" value="${name} (${studentId})" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px;" readonly>
                    </div>
                    <div>
                        <label style="display: block; font-weight: 600; margin-bottom: 8px;">Class</label>
                        <input type="text" value="${studentClass}" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px;" readonly>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px;">
                        <div>
                            <label style="display: block; font-weight: 600; margin-bottom: 8px;">Assignment</label>
                            <input type="number" id="editAssignment" value="${assignment}" min="0" max="100" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px;">
                        </div>
                        <div>
                            <label style="display: block; font-weight: 600; margin-bottom: 8px;">Midterm</label>
                            <input type="number" id="editMidterm" value="${midterm}" min="0" max="100" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px;">
                        </div>
                        <div>
                            <label style="display: block; font-weight: 600; margin-bottom: 8px;">Final</label>
                            <input type="number" id="editFinal" value="${final}" min="0" max="100" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px;">
                        </div>
                    </div>
                </div>
            </div>
            <div class="teacher-modal-footer">
                <button class="btn btn-primary" onclick="updateGrade('${studentId}')">Update Grade</button>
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

// Update grade
function updateGrade(studentId) {
    const assignment = document.getElementById('editAssignment').value;
    const midterm = document.getElementById('editMidterm').value;
    const final = document.getElementById('editFinal').value;

    if (!assignment || !midterm || !final) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    showNotification('Grade updated successfully!', 'success');
    const modal = document.querySelector('.teacher-modal');
    if (modal) {
        modal.remove();
    }
    setTimeout(() => {
        location.reload();
    }, 1500);
}

// Initialize export functionality
function initExportFunctionality() {
    const header = document.querySelector('.content-section h2');
    if (header && !document.querySelector('.export-grades-btn')) {
        header.style.display = 'flex';
        header.style.justifyContent = 'space-between';
        header.style.alignItems = 'center';
        
        const exportBtn = document.createElement('button');
        exportBtn.className = 'btn btn-secondary export-grades-btn';
        exportBtn.style.cssText = 'margin-left: auto;';
        exportBtn.innerHTML = '<i class="fa fa-download" style="margin-right: 8px"></i>Export';
        exportBtn.addEventListener('click', exportGrades);
        header.appendChild(exportBtn);
    }
}

// Export grades data
function exportGrades() {
    const table = document.querySelector('table');
    if (!table) return;

    let csv = 'Student ID,Name,Class,Assignment,Midterm,Final,Total,Grade\n';
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 8) {
            const studentId = cells[0].textContent.trim();
            const name = cells[1].textContent.trim();
            const studentClass = cells[2].textContent.trim();
            const assignment = cells[3].textContent.trim();
            const midterm = cells[4].textContent.trim();
            const final = cells[5].textContent.trim();
            const total = cells[6].textContent.trim();
            const grade = cells[7].textContent.trim();
            csv += `"${studentId}","${name}","${studentClass}","${assignment}","${midterm}","${final}","${total}","${grade}"\n`;
        }
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grades_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    showNotification('Grades data exported successfully!', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.teacher-grading-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `teacher-grading-notification notification-${type}`;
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

