// Students page functionality
document.addEventListener('DOMContentLoaded', () => {
    initStudentActions();
    initSearchFunctionality();
});

// Initialize student action buttons
function initStudentActions() {
    // Action buttons
    const actionButtons = document.querySelectorAll('.actions-btn');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleActionMenu(btn);
        });
    });

    // Close menus when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.actions-btn') && !e.target.closest('.action-menu')) {
            document.querySelectorAll('.action-menu').forEach(menu => {
                menu.remove();
            });
        }
    });
}

// Initialize search functionality
function initSearchFunctionality() {
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            filterStudents(e.target.value);
        });
    }
}

// Filter students based on search
function filterStudents(searchTerm) {
    const rows = document.querySelectorAll('tbody tr');
    const term = searchTerm.toLowerCase();

    rows.forEach(row => {
        const name = row.querySelector('.name')?.textContent.toLowerCase() || '';
        const id = row.querySelector('.id')?.textContent.toLowerCase() || '';
        const className = row.querySelector('td:nth-child(3)')?.textContent.toLowerCase() || '';

        const matches = name.includes(term) || id.includes(term) || className.includes(term);
        row.style.display = matches ? '' : 'none';
    });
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
            <i class="fa fa-eye"></i> View Student
        </div>
        <div class="action-menu-item" data-action="edit">
            <i class="fa fa-edit"></i> Edit Student
        </div>
        <div class="action-menu-item" data-action="change-status">
            <i class="fa fa-toggle-on"></i> Change Status
        </div>
        <div class="action-menu-item" data-action="download">
            <i class="fa fa-download"></i> Download File
        </div>
        <div class="action-menu-item" data-action="change-level">
            <i class="fa fa-level-up"></i> Change Level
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
    const studentName = cells[1].querySelector('.name')?.textContent || 'Student';
    const studentId = cells[1].querySelector('.id')?.textContent || '';

    switch (action) {
        case 'view':
            viewStudent(row);
            break;
        case 'edit':
            editStudent(row);
            break;
        case 'change-status':
            changeStudentStatus(row);
            break;
        case 'download':
            downloadStudentFile(row);
            break;
        case 'change-level':
            changeStudentLevel(row);
            break;
    }
}

// View student details
function viewStudent(row) {
    const cells = row.querySelectorAll('td');
    const studentName = cells[1].querySelector('.name')?.textContent || 'Student Name';
    const studentId = cells[1].querySelector('.id')?.textContent || 'ID';
    const classInfo = cells[2].textContent.trim();
    const age = cells[3].textContent;
    const status = cells[4].querySelector('.status')?.textContent || 'Status';

    const modal = createModal('Student Details', `
        <div class="student-view">
            <div class="student-header">
                <div class="student-avatar-large">
                    <img src="/assets/images/default-avatar.png" alt="Student Avatar" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iNDAiIGZpbGw9IiNFNUU3RUIiLz4KPHBhdGggZD0iTTQwIDM2QzQzLjMxMzcgMzYgNDYuMiAzOC42ODYzIDQ2LjIgNDJDNDYuMiA0NS4zMTM3IDQzLjMxMzcgNDggNDAgNDhDMzYuNjg2MyA0OCAzMy44IDQ1LjMxMzcgMzMuOCA0MkMzMy44IDM4LjY4NjMgMzYuNjg2MyAzNiA0MCAzNloiIGZpbGw9IiM5Q0E0QUYiLz4KPHBhdGggZD0iTTUzIDUwQzUzIDQ2LjY4IDMwIDQ2LjY4IDMwIDUwVjU2QzMwIDU3LjY1IDI0LjY4IDU5IDQwIDU5QzQ1LjMyIDU5IDUzIDU3LjY1IDUzIDU2VjUwWiIgc3Ryb2tlPSIjOUNBNEFGIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K'">
                </div>
                <div class="student-info">
                    <h3>${studentName}</h3>
                    <p class="student-id">ID: ${studentId}</p>
                </div>
            </div>
            <div class="student-details">
                <div class="detail-row">
                    <strong>Class:</strong> ${classInfo}
                </div>
                <div class="detail-row">
                    <strong>Age:</strong> ${age}
                </div>
                <div class="detail-row">
                    <strong>Status:</strong> <span class="${status.toLowerCase().includes('active') ? 'status-active' : 'status-inactive'}">${status}</span>
                </div>
                <div class="detail-row">
                    <strong>Email:</strong> ${studentName.toLowerCase().replace(/\s+/g, '.')}@school.edu
                </div>
                <div class="detail-row">
                    <strong>Phone:</strong> +1 (555) 123-4567
                </div>
                <div class="detail-row">
                    <strong>Address:</strong> 123 School Street, Education City, EC 12345
                </div>
                <div class="detail-row">
                    <strong>Parent/Guardian:</strong> John Doe (Father)
                </div>
                <div class="detail-row">
                    <strong>Emergency Contact:</strong> +1 (555) 987-6543
                </div>
            </div>
        </div>
    `);
    document.body.appendChild(modal);
}

// Edit student (redirects to edit attendance page)
function editStudent(row) {
    const cells = row.querySelectorAll('td');
    const studentName = cells[1].querySelector('.name')?.textContent || 'Student Name';
    const studentId = cells[1].querySelector('.id')?.textContent || 'ID';
    const classInfo = cells[2].textContent.trim();

    // Extract class information for attendance context
    const classMatch = classInfo.match(/([A-Za-z\s]+)\s*(\d+)/);
    let classroom = classInfo;
    let term = '1st Term'; // Default term

    if (classMatch) {
        classroom = classMatch[1].trim() + ' ' + classMatch[2];
    }

    // Store student data for editing in attendance context
    const studentData = {
        name: studentName,
        id: studentId,
        classroom: classroom,
        term: term,
        date: new Date().toISOString().split('T')[0], // Today's date
        rowIndex: Array.from(row.parentElement.children).indexOf(row)
    };

    localStorage.setItem('editingStudent', JSON.stringify(studentData));

    // Navigate to edit attendance page with student context
    const params = new URLSearchParams({
        studentId: studentId,
        studentName: studentName,
        classroom: classroom,
        term: term,
        date: studentData.date
    });

    window.location.href = `Edit-Attendance.html?${params.toString()}`;
}

// Change student status
function changeStudentStatus(row) {
    const cells = row.querySelectorAll('td');
    const statusCell = cells[4];
    const currentStatus = statusCell.querySelector('.status')?.textContent || '';

    // Create status change modal
    const modal = createModal('Change Student Status', `
        <div class="status-change">
            <p>Current Status: <strong>${currentStatus}</strong></p>
            <div class="status-options">
                <label class="radio-option">
                    <input type="radio" name="new-status" value="active" ${currentStatus.includes('Active') ? 'checked' : ''}>
                    <span>Active</span>
                </label>
                <label class="radio-option">
                    <input type="radio" name="new-status" value="inactive" ${currentStatus.includes('Inactive') ? 'checked' : ''}>
                    <span>Inactive</span>
                </label>
                <label class="radio-option">
                    <input type="radio" name="new-status" value="suspended">
                    <span>Suspended</span>
                </label>
                <label class="radio-option">
                    <input type="radio" name="new-status" value="graduated">
                    <span>Graduated</span>
                </label>
            </div>
            <div class="form-group">
                <label>Reason for status change:</label>
                <textarea id="status-reason" placeholder="Optional reason..." rows="3"></textarea>
            </div>
        </div>
    `);

    // Add custom buttons to modal
    const modalFooter = modal.querySelector('.modal-footer');
    if (modalFooter) {
        modalFooter.innerHTML = `
            <button class="btn btn-outline" id="status-cancel">Cancel</button>
            <button class="btn btn-blue" id="status-confirm">Update Status</button>
        `;

        modal.querySelector('#status-cancel').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#status-confirm').addEventListener('click', () => {
            const newStatus = document.querySelector('input[name="new-status"]:checked')?.value;
            if (newStatus) {
                updateStudentStatus(row, newStatus);
                modal.remove();
            } else {
                showNotification('Please select a status');
            }
        });
    }

    document.body.appendChild(modal);
}

// Update student status
function updateStudentStatus(row, newStatus) {
    const statusCell = row.querySelector('td:nth-child(5)');

    const statusClasses = {
        'active': 'status-active',
        'inactive': 'status-inactive',
        'suspended': 'status-suspended',
        'graduated': 'status-graduated'
    };

    const statusTexts = {
        'active': '● Active',
        'inactive': '● Inactive',
        'suspended': '● Suspended',
        'graduated': '● Graduated'
    };

    statusCell.innerHTML = `<span class="status ${statusClasses[newStatus]}">${statusTexts[newStatus]}</span>`;

    showNotification(`Student status updated to ${newStatus.charAt(0).toUpperCase() + newStatus.slice(1)}`);
}

// Download student file
function downloadStudentFile(row) {
    const cells = row.querySelectorAll('td');
    const studentName = cells[1].querySelector('.name')?.textContent || 'Student';
    const studentId = cells[1].querySelector('.id')?.textContent || 'ID';

    // Simulate file download
    const filename = `${studentName.replace(/\s+/g, '_')}_${studentId}_profile.pdf`;

    showNotification(`Downloading ${filename}...`);

    // In a real application, this would trigger an actual download
    setTimeout(() => {
        showNotification(`${filename} downloaded successfully!`);
    }, 1500);
}

// Change student level/class
function changeStudentLevel(row) {
    const cells = row.querySelectorAll('td');
    const currentClass = cells[2].textContent.trim();

    // Create level change modal
    const modal = createModal('Change Student Level', `
        <div class="level-change">
            <p>Current Class: <strong>${currentClass}</strong></p>
            <div class="form-group">
                <label>New Class:</label>
                <select id="new-class">
                    <option value="">Select New Class</option>
                    <optgroup label="Basic School">
                        <option value="Basic 1">Basic 1</option>
                        <option value="Basic 2">Basic 2</option>
                        <option value="Basic 3">Basic 3</option>
                        <option value="Basic 4">Basic 4</option>
                        <option value="Basic 5">Basic 5</option>
                        <option value="Basic 6">Basic 6</option>
                    </optgroup>
                    <optgroup label="Junior High School">
                        <option value="JHS 1">JHS 1</option>
                        <option value="JHS 2">JHS 2</option>
                        <option value="JHS 3">JHS 3</option>
                    </optgroup>
                    <optgroup label="Senior High School">
                        <option value="SHS 1">SHS 1</option>
                        <option value="SHS 2">SHS 2</option>
                        <option value="SHS 3">SHS 3</option>
                    </optgroup>
                </select>
            </div>
            <div class="form-group">
                <label>Effective Date:</label>
                <input type="date" id="effective-date" value="${new Date().toISOString().split('T')[0]}">
            </div>
            <div class="form-group">
                <label>Reason for level change:</label>
                <textarea id="level-reason" placeholder="e.g., Promotion, Transfer, etc." rows="3"></textarea>
            </div>
        </div>
    `);

    // Add custom buttons to modal
    const modalFooter = modal.querySelector('.modal-footer');
    if (modalFooter) {
        modalFooter.innerHTML = `
            <button class="btn btn-outline" id="level-cancel">Cancel</button>
            <button class="btn btn-blue" id="level-confirm">Change Level</button>
        `;

        modal.querySelector('#level-cancel').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#level-confirm').addEventListener('click', () => {
            const newClass = document.getElementById('new-class').value;
            const effectiveDate = document.getElementById('effective-date').value;

            if (newClass && effectiveDate) {
                updateStudentLevel(row, newClass, effectiveDate);
                modal.remove();
            } else {
                showNotification('Please fill in all required fields');
            }
        });
    }

    document.body.appendChild(modal);
}

// Update student level
function updateStudentLevel(row, newClass, effectiveDate) {
    const classCell = row.querySelector('td:nth-child(3)');

    // Update the class information
    const classParts = newClass.split(' ');
    const classNumber = classParts[1];
    const subText = `${newClass} Class`;

    classCell.innerHTML = `
        ${newClass} <br>
        <span class="sub-text">${subText}</span>
    `;

    showNotification(`Student level changed to ${newClass} (Effective: ${new Date(effectiveDate).toLocaleDateString()})`);
}

// Create modal helper
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'student-modal';
    modal.innerHTML = `
        <div class="student-modal-content">
            <div class="student-modal-header">
                <h3>${title}</h3>
                <button class="student-modal-close">&times;</button>
            </div>
            <div class="student-modal-body">
                ${content}
            </div>
            <div class="student-modal-footer">
                <button class="btn btn-blue student-modal-close-btn">Close</button>
            </div>
        </div>
    `;

    modal.querySelector('.student-modal-close').addEventListener('click', () => {
        modal.remove();
    });

    modal.querySelector('.student-modal-close-btn').addEventListener('click', () => {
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
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'student-notification';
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
