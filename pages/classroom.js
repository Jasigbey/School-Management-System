// Classroom page functionality
// Make functions globally available
window.unassignTeacher = unassignTeacher;

document.addEventListener('DOMContentLoaded', () => {
    initClassroomButtons();
    initTableActions();
    initFilterFunctionality();
    checkForUpdates();
    checkForNewClassroom();
});

// Initialize classroom page buttons
function initClassroomButtons() {
    console.log('Initializing classroom buttons...');
    // New classroom button - redirect to new classroom page
    const newClassroomBtn = document.querySelector('button.btn.btn-blue');
    console.log('New classroom button found:', newClassroomBtn);
    if (newClassroomBtn) {
        newClassroomBtn.addEventListener('click', () => {
            console.log('New classroom button clicked, redirecting...');
            window.location.href = 'New-classroom.html';
        });
        console.log('Event listener added to new classroom button');
    } else {
        console.error('New classroom button not found');
    }
}

// Check for newly created classroom
function checkForNewClassroom() {
    const wasCreated = localStorage.getItem('classroomCreated');
    if (wasCreated === 'true') {
        localStorage.removeItem('classroomCreated');
        showNotification('New classroom has been created successfully!');
    }
}

// Initialize table actions (Edit, Delete, Menu)
function initTableActions() {
    console.log('Initializing table actions...');

    // Edit buttons
    const editButtons = document.querySelectorAll('.link.green');
    console.log('Edit buttons found:', editButtons.length);
    editButtons.forEach(btn => {
        if (btn.textContent.includes('Edit')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Edit button clicked');
                const row = btn.closest('tr');
                editClassroom(row);
            });
        }
    });

    // Unassign teacher buttons
    const unassignButtons = document.querySelectorAll('.link');
    console.log('Unassign buttons found:', unassignButtons.length);
    unassignButtons.forEach(btn => {
        if (btn.textContent.includes('Unassign Teacher')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Unassign teacher button clicked');
                const row = btn.closest('tr');
                unassignTeacher(row);
            });
        }
    });

    // Menu buttons (⋯)
    const menuButtons = document.querySelectorAll('.menu-btn');
    console.log('Menu buttons found:', menuButtons.length);
    menuButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            console.log('Menu button clicked');
            toggleActionMenu(btn);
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
}

// Check for classroom updates
function checkForUpdates() {
    const wasUpdated = localStorage.getItem('classroomUpdated');
    if (wasUpdated === 'true') {
        const updatedData = localStorage.getItem('updatedClassroom');
        if (updatedData) {
            const data = JSON.parse(updatedData);
            updateClassroomRow(data);
            localStorage.removeItem('classroomUpdated');
            localStorage.removeItem('updatedClassroom');
            localStorage.removeItem('editingClassroom');
            showNotification('Classroom updated successfully!');
        }
    }
}

// Update classroom row with new data
function updateClassroomRow(data) {
    const rows = document.querySelectorAll('tbody tr');

    if (data.rowIndex !== undefined && rows[data.rowIndex]) {
        const row = rows[data.rowIndex];
        updateRowData(row, data);
    } else {
        // Find row by matching classroom name
        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            const rowClassroom = cells[0].textContent.trim();

            if (rowClassroom === data.originalClassroom || rowClassroom === data.classroom) {
                updateRowData(row, data);
            }
        });
    }
}

// Update row data
function updateRowData(row, data) {
    const cells = row.querySelectorAll('td');

    // Update classroom name
    if (data.classroom && cells[0]) {
        cells[0].textContent = data.classroom;
    }

    // Update capacity
    if (data.capacity && cells[1]) {
        cells[1].textContent = data.capacity;
    }

    // Update teacher
    if (data.teacher && cells[2]) {
        cells[2].textContent = data.teacher;
    }

    // Update subject
    if (data.subject && cells[3]) {
        cells[3].textContent = data.subject;
    }

    // Update status
    if (data.status && cells[4]) {
        const statusClass = data.status.toLowerCase() === 'active' ? 'status-active' :
                           data.status.toLowerCase() === 'inactive' ? 'status-inactive' : 'status-pending';
        cells[4].innerHTML = `<span class="status-badge ${statusClass}">${data.status}</span>`;
    }

    // Highlight updated row
    row.style.backgroundColor = '#e8f5e9';
    setTimeout(() => {
        row.style.transition = 'background-color 0.5s';
        row.style.backgroundColor = '';
    }, 2000);
}

// Edit classroom
function editClassroom(row) {
    const cells = row.querySelectorAll('td');
    const classroom = cells[0].textContent.trim();
    const capacity = cells[1].textContent.trim();
    const teacher = cells[2].textContent.trim();
    const subject = cells[3].textContent.trim();
    const status = cells[4].textContent.trim();

    // Store row index for updating later
    const rows = Array.from(row.parentElement.children);
    const rowIndex = rows.indexOf(row);

    // Store classroom data in localStorage
    const classroomData = {
        rowIndex: rowIndex,
        classroom: classroom,
        originalClassroom: classroom,
        capacity: capacity,
        teacher: teacher,
        subject: subject,
        status: status
    };

    localStorage.setItem('editingClassroom', JSON.stringify(classroomData));

    // Navigate to edit page
    window.location.href = `Edit-classroom.html?id=${encodeURIComponent(classroom)}`;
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
            <i class="fa fa-eye"></i> View Details
        </div>
        <div class="action-menu-item" data-action="edit">
            <i class="fa fa-edit"></i> Edit Classroom
        </div>
        <div class="action-menu-item" data-action="assign-teacher">
            <i class="fa fa-user-plus"></i> Assign Teacher
        </div>
        <div class="action-menu-item" data-action="unassign-teacher">
            <i class="fa fa-user-times"></i> Unassign Teacher
        </div>
        <div class="action-menu-item" data-action="clone">
            <i class="fa fa-copy"></i> Duplicate
        </div>
        <div class="action-menu-item" data-action="export">
            <i class="fa fa-download"></i> Export
        </div>
        <div class="action-menu-item" data-action="schedule">
            <i class="fa fa-calendar"></i> View Schedule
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
    const classroom = cells[0].textContent.trim();

    switch (action) {
        case 'view':
            viewClassroomDetails(row);
            break;
        case 'edit':
            editClassroom(row);
            break;
        case 'assign-teacher':
            assignTeacher(row);
            break;
        case 'unassign-teacher':
            unassignTeacher(row);
            break;
        case 'clone':
            duplicateClassroom(row);
            break;
        case 'export':
            exportClassroom(row);
            break;
        case 'schedule':
            viewClassroomSchedule(row);
            break;
        case 'delete':
            deleteClassroom(row);
            break;
    }
}

// View classroom details
function viewClassroomDetails(row) {
    const cells = row.querySelectorAll('td');
    const data = {
        classroom: cells[0].textContent.trim(),
        capacity: cells[1].textContent.trim(),
        teacher: cells[2].textContent.trim(),
        subject: cells[3].textContent.trim(),
        status: cells[4].textContent.trim()
    };

    const modal = createModal('Classroom Details', `
        <div class="classroom-view">
            <div class="classroom-header">
                <div class="classroom-avatar-large">
                    <img src="/assets/images/default-avatar.png" alt="Classroom" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjMwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0yMCAzMGgxYzEuMSAwIDIgLjkgMiAybTEwIDBoMnYxMGgyMFYyMEgzMFoiIGZpbGw9IiM5Q0E0QUYiLz4KPHJlY3QgeD0iMTUiIHk9IjYwIiB3aWR0aD0iNzAiIGhlaWdodD0iMTUiIGZpbGw9IiM5Q0E0QUYiLz4KPC9zdmc+'">
                </div>
                <div class="classroom-info">
                    <h3>${data.classroom}</h3>
                    <p class="classroom-status">
                        <span class="status-badge ${data.status.toLowerCase().includes('active') ? 'status-active' : 'status-inactive'}">${data.status}</span>
                    </p>
                </div>
            </div>
            <div class="classroom-details">
                <div class="detail-row">
                    <strong>Classroom:</strong> ${data.classroom}
                </div>
                <div class="detail-row">
                    <strong>Capacity:</strong> ${data.capacity} students
                </div>
                <div class="detail-row">
                    <strong>Teacher:</strong> ${data.teacher || 'Not assigned'}
                </div>
                <div class="detail-row">
                    <strong>Subject:</strong> ${data.subject || 'General Purpose'}
                </div>
                <div class="detail-row">
                    <strong>Status:</strong> ${data.status}
                </div>
                <div class="detail-row">
                    <strong>Building:</strong> Main Building
                </div>
                <div class="detail-row">
                    <strong>Floor:</strong> 1st Floor
                </div>
            </div>
        </div>
    `);
    document.body.appendChild(modal);
}

// Assign teacher to classroom
function assignTeacher(row) {
    const cells = row.querySelectorAll('td');
    const classroom = cells[0].textContent.trim();
    const currentTeacher = cells[2].textContent.trim();

    if (currentTeacher && currentTeacher !== 'Not assigned') {
        showNotification(`Teacher already assigned to ${classroom}`, 'warning');
        return;
    }

    // Create teacher assignment modal
    const modal = createModal('Assign Teacher', `
        <div class="teacher-assignment">
            <p>Assign a teacher to <strong>${classroom}</strong></p>
            <div class="form-group">
                <label>Select Teacher:</label>
                <select id="teacher-select" class="form-select">
                    <option value="">Choose a teacher...</option>
                    <option value="John Doe">John Doe - Mathematics</option>
                    <option value="Jane Smith">Jane Smith - English</option>
                    <option value="Robert Brown">Robert Brown - Science</option>
                    <option value="Mary Johnson">Mary Johnson - Social Studies</option>
                    <option value="David Wilson">David Wilson - Physical Education</option>
                    <option value="Lisa Davis">Lisa Davis - Art</option>
                    <option value="Michael Garcia">Michael Garcia - Music</option>
                    <option value="Sarah Miller">Sarah Miller - Computer Science</option>
                </select>
            </div>
            <div class="form-group">
                <label>Subject (Optional):</label>
                <select id="subject-select" class="form-select">
                    <option value="">Keep current subject</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="English">English</option>
                    <option value="Science">Science</option>
                    <option value="Social Studies">Social Studies</option>
                    <option value="Physical Education">Physical Education</option>
                    <option value="Art">Art</option>
                    <option value="Music">Music</option>
                    <option value="Computer Science">Computer Science</option>
                </select>
            </div>
        </div>
    `);

    // Add custom buttons
    const modalFooter = modal.querySelector('.modal-footer');
    if (modalFooter) {
        modalFooter.innerHTML = `
            <button class="btn btn-outline" id="assign-cancel">Cancel</button>
            <button class="btn btn-blue" id="assign-confirm">Assign Teacher</button>
        `;

        modal.querySelector('#assign-cancel').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#assign-confirm').addEventListener('click', () => {
            const teacherSelect = document.getElementById('teacher-select');
            const subjectSelect = document.getElementById('subject-select');
            const selectedTeacher = teacherSelect.value;
            const selectedSubject = subjectSelect.value;

            if (!selectedTeacher) {
                showNotification('Please select a teacher', 'error');
                return;
            }

            // Update the classroom row
            const teacherCell = row.querySelector('td:nth-child(3)');
            const subjectCell = row.querySelector('td:nth-child(4)');

            teacherCell.textContent = selectedTeacher.split(' - ')[0]; // Just the name

            if (selectedSubject) {
                subjectCell.textContent = selectedSubject;
            }

            showNotification(`Teacher assigned to ${classroom} successfully!`);
            modal.remove();
        });
    }

    document.body.appendChild(modal);
}

// Unassign teacher from classroom
function unassignTeacher(row) {
    console.log('Unassign teacher function called');
    const cells = row.querySelectorAll('td');
    const classroom = cells[0].textContent.trim();
    const teacherCell = cells[2];
    const currentTeacher = teacherCell.textContent.trim();

    console.log('Classroom:', classroom, 'Current teacher:', currentTeacher);

    if (!currentTeacher || currentTeacher === 'Not assigned' || currentTeacher === '') {
        showNotification(`No teacher assigned to ${classroom}`, 'warning');
        return;
    }

    if (confirm(`Are you sure you want to unassign ${currentTeacher} from ${classroom}?`)) {
        teacherCell.textContent = 'Not assigned';
        showNotification(`Teacher unassigned from ${classroom} successfully!`);
        console.log('Teacher unassigned successfully');
    } else {
        console.log('User cancelled unassignment');
    }
}

// Duplicate classroom
function duplicateClassroom(row) {
    const cells = row.querySelectorAll('td');
    const classroom = cells[0].textContent.trim();

    if (confirm(`Duplicate classroom "${classroom}"?`)) {
        // Create a new row
        const tbody = row.parentElement;
        const newRow = row.cloneNode(true);

        // Update classroom name (add "Copy" suffix)
        const nameCell = newRow.querySelector('td');
        if (nameCell) {
            nameCell.textContent = `${classroom} (Copy)`;
        }

        // Reset teacher assignment
        const teacherCell = newRow.querySelector('td:nth-child(3)');
        if (teacherCell) {
            teacherCell.textContent = 'Not assigned';
        }

        // Insert after current row
        tbody.insertBefore(newRow, row.nextSibling);

        // Re-initialize actions for new row
        initRowActions(newRow);

        // Highlight new row
        newRow.style.backgroundColor = '#e8f5e9';
        setTimeout(() => {
            newRow.style.transition = 'background-color 0.5s';
            newRow.style.backgroundColor = '';
        }, 2000);

        showNotification('Classroom duplicated successfully');
    }
}

// Export classroom
function exportClassroom(row) {
    const cells = row.querySelectorAll('td');
    const data = [
        ['Classroom', 'Capacity', 'Teacher', 'Subject', 'Status'],
        [
            cells[0].textContent.trim(),
            cells[1].textContent.trim(),
            cells[2].textContent.trim(),
            cells[3].textContent.trim(),
            cells[4].textContent.trim()
        ]
    ];

    // Convert to CSV
    const csv = data.map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `classroom_${cells[0].textContent.trim().replace(/\s+/g, '_')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    showNotification('Classroom data exported');
}

// View classroom schedule
function viewClassroomSchedule(row) {
    const cells = row.querySelectorAll('td');
    const classroom = cells[0].textContent.trim();

    const modal = createModal('Classroom Schedule', `
        <div class="schedule-view">
            <h4>Weekly Schedule for ${classroom}</h4>
            <div class="schedule-grid">
                <div class="schedule-day">
                    <h5>Monday</h5>
                    <div class="schedule-item">9:00 AM - Mathematics</div>
                    <div class="schedule-item">10:30 AM - English</div>
                    <div class="schedule-item">2:00 PM - Science</div>
                </div>
                <div class="schedule-day">
                    <h5>Tuesday</h5>
                    <div class="schedule-item">9:00 AM - Social Studies</div>
                    <div class="schedule-item">10:30 AM - R.M.E</div>
                    <div class="schedule-item">2:00 PM - Physical Education</div>
                </div>
                <div class="schedule-day">
                    <h5>Wednesday</h5>
                    <div class="schedule-item">9:00 AM - Mathematics</div>
                    <div class="schedule-item">10:30 AM - English</div>
                    <div class="schedule-item">2:00 PM - Computer Science</div>
                </div>
                <div class="schedule-day">
                    <h5>Thursday</h5>
                    <div class="schedule-item">9:00 AM - Science</div>
                    <div class="schedule-item">10:30 AM - Social Studies</div>
                    <div class="schedule-item">2:00 PM - Art</div>
                </div>
                <div class="schedule-day">
                    <h5>Friday</h5>
                    <div class="schedule-item">9:00 AM - English</div>
                    <div class="schedule-item">10:30 AM - Mathematics</div>
                    <div class="schedule-item">2:00 PM - Music</div>
                </div>
            </div>
        </div>
    `);
    document.body.appendChild(modal);
}

// Delete classroom
function deleteClassroom(row) {
    const cells = row.querySelectorAll('td');
    const classroom = cells[0].textContent.trim();

    if (confirm(`Are you sure you want to delete classroom "${classroom}"? This action cannot be undone.`)) {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        row.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            row.remove();
            showNotification('Classroom deleted successfully');
        }, 300);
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
                    <h3>Filter Classrooms</h3>
                    <button class="filter-modal-close">&times;</button>
                </div>
                <div class="filter-modal-body">
                    <div class="filter-group">
                        <label>Status</label>
                        <select id="filter-status" class="filter-select">
                            <option value="">All Status</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Teacher</label>
                        <select id="filter-teacher" class="filter-select">
                            <option value="">All Teachers</option>
                            <option value="John Doe">John Doe</option>
                            <option value="Jane Smith">Jane Smith</option>
                            <option value="Robert Brown">Robert Brown</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Subject</label>
                        <select id="filter-subject" class="filter-select">
                            <option value="">All Subjects</option>
                            <option value="Mathematics">Mathematics</option>
                            <option value="English">English</option>
                            <option value="Science">Science</option>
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
    const status = document.getElementById('filter-status').value;
    const teacher = document.getElementById('filter-teacher').value;
    const subject = document.getElementById('filter-subject').value;

    const rows = document.querySelectorAll('tbody tr');
    let visibleCount = 0;

    rows.forEach(row => {
        let showRow = true;
        const cells = row.querySelectorAll('td');

        // Filter by status
        if (status && cells[4]) {
            if (!cells[4].textContent.includes(status)) {
                showRow = false;
            }
        }

        // Filter by teacher
        if (teacher && cells[2]) {
            if (!cells[2].textContent.includes(teacher)) {
                showRow = false;
            }
        }

        // Filter by subject
        if (subject && cells[3]) {
            if (!cells[3].textContent.includes(subject)) {
                showRow = false;
            }
        }

        row.style.display = showRow ? '' : 'none';
        if (showRow) visibleCount++;
    });

    showNotification(`Showing ${visibleCount} of ${rows.length} classrooms`);
}

// Reset filters
function resetFilters() {
    document.getElementById('filter-status').value = '';
    document.getElementById('filter-teacher').value = '';
    document.getElementById('filter-subject').value = '';

    document.querySelectorAll('tbody tr').forEach(row => {
        row.style.display = '';
    });

    showNotification('Filters reset');
}

// Toggle table view
function toggleTableView() {
    const tableWrapper = document.querySelector('.table-wrapper');
    const isCardView = tableWrapper.classList.contains('card-view');

    if (isCardView) {
        tableWrapper.classList.remove('card-view');
        showNotification('Switched to list view');
    } else {
        tableWrapper.classList.add('card-view');
        showNotification('Switched to card view');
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

// Create modal helper
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'classroom-modal';
    modal.innerHTML = `
        <div class="classroom-modal-content">
            <div class="classroom-modal-header">
                <h3>${title}</h3>
                <button class="classroom-modal-close">&times;</button>
            </div>
            <div class="classroom-modal-body">
                ${content}
            </div>
            <div class="classroom-modal-footer">
                <button class="btn btn-blue classroom-modal-close-btn">Close</button>
            </div>
        </div>
    `;

    modal.querySelector('.classroom-modal-close').addEventListener('click', () => {
        modal.remove();
    });

    modal.querySelector('.classroom-modal-close-btn').addEventListener('click', () => {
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
    notification.className = `classroom-notification notification-${type}`;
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
