// Attendance page functionality
document.addEventListener('DOMContentLoaded', () => {
    initAttendanceButtons();
    initFilterFunctionality();
    initTableActions();
    initAttendanceSummary();
    checkForUpdates();
});

// Check if attendance was updated and reflect changes
function checkForUpdates() {
    const wasUpdated = localStorage.getItem('attendanceUpdated');
    if (wasUpdated === 'true') {
        const updatedData = localStorage.getItem('updatedAttendance');
        if (updatedData) {
            const data = JSON.parse(updatedData);
            updateAttendanceRow(data);
            localStorage.removeItem('attendanceUpdated');
            localStorage.removeItem('updatedAttendance');
            localStorage.removeItem('editingAttendance');
            showNotification('Attendance updated successfully!');
        }
    }
}

// Update attendance row with new data
function updateAttendanceRow(data) {
    const rows = document.querySelectorAll('tbody tr');
    
    // If we have rowIndex, update that specific row
    if (data.rowIndex !== undefined && rows[data.rowIndex]) {
        const row = rows[data.rowIndex];
        updateRowData(row, data);
    } else {
        // Otherwise, find row by matching date and classroom
        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            const rowDate = cells[0].textContent.trim();
            const rowClassroom = cells[1].querySelector('div').textContent.trim();
            
            // Convert dates for comparison
            const originalDate = new Date(data.originalDate || rowDate);
            const newDate = new Date(data.date);
            const dateMatch = originalDate.getTime() === newDate.getTime() || 
                            rowDate.includes(data.originalDate?.split(',')[0]);
            
            if (dateMatch && rowClassroom === data.classroom) {
                updateRowData(row, data);
            }
        });
    }
}

// Update row data
function updateRowData(row, data) {
    const cells = row.querySelectorAll('td');
    
    // Update date
    if (data.date) {
        try {
            const dateObj = new Date(data.date);
            if (!isNaN(dateObj.getTime())) {
                const formattedDate = dateObj.toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                });
                cells[0].textContent = formattedDate;
            }
        } catch (e) {
            console.error('Date update error:', e);
        }
    }
    
    // Update classroom (if changed)
    if (data.classroom && cells[1]) {
        // Preserve the sub div format
        const subText = `${data.classroom} Class`;
        cells[1].innerHTML = `${data.classroom}<div class="sub">${subText}</div>`;
    }
    
    // Update term
    if (data.term && cells[2]) {
        cells[2].textContent = data.term;
    }
    
    // Update session/status
    if (data.status && cells[3]) {
        const badge = cells[3].querySelector('.badge');
        if (badge) {
            badge.textContent = data.status;
        } else {
            cells[3].innerHTML = `<span class="badge regular">${data.status}</span>`;
        }
    }
    
    // Update present count
    if (data.present !== undefined && cells[4]) {
        const presentSpan = cells[4].querySelector('.count.present');
        if (presentSpan) {
            presentSpan.textContent = data.present;
        } else {
            cells[4].innerHTML = `<span class="count present">${data.present}</span>`;
        }
    }
    
    // Update absent count
    if (data.absent !== undefined && cells[5]) {
        const absentSpan = cells[5].querySelector('.count.absent');
        if (absentSpan) {
            absentSpan.textContent = data.absent;
        } else {
            cells[5].innerHTML = `<span class="count absent">${data.absent}</span>`;
        }
    }
    
    // Update rate
    if (data.rate && cells[6]) {
        const rateNum = parseFloat(data.rate.replace('%', ''));
        const rateClass = rateNum >= 80 ? 'green' : 'red';
        const rateSpan = cells[6].querySelector('.rate');
        if (rateSpan) {
            rateSpan.textContent = data.rate;
            rateSpan.className = `rate ${rateClass}`;
        } else {
            cells[6].innerHTML = `<span class="rate ${rateClass}">${data.rate}</span>`;
        }
    }
    
    // Highlight updated row
    row.style.backgroundColor = '#e8f5e9';
    setTimeout(() => {
        row.style.transition = 'background-color 0.5s';
        row.style.backgroundColor = '';
    }, 2000);
}

// Initialize all attendance page buttons
function initAttendanceButtons() {
    // Attendance Summary button
    const summaryBtn = document.querySelector('.btn-green');
    if (summaryBtn) {
        summaryBtn.addEventListener('click', () => {
            showAttendanceSummary();
        });
    }
}

// Initialize filter functionality
function initFilterFunctionality() {
    // Filter chip close button
    const filterCloseBtns = document.querySelectorAll('.filter-chip .close');
    filterCloseBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const chip = btn.closest('.filter-chip');
            if (chip) {
                chip.style.opacity = '0';
                chip.style.transform = 'scale(0.8)';
                chip.style.transition = 'all 0.3s ease';
                setTimeout(() => {
                    chip.remove();
                    updateFilterDisplay();
                }, 300);
            }
        });
    });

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

// Show filter modal
function showFilterModal() {
    // Check if modal already exists
    let modal = document.getElementById('filter-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'filter-modal';
        modal.className = 'filter-modal';
        modal.innerHTML = `
            <div class="filter-modal-content">
                <div class="filter-modal-header">
                    <h3>Filter Attendance</h3>
                    <button class="filter-modal-close">&times;</button>
                </div>
                <div class="filter-modal-body">
                    <div class="filter-group">
                        <label>Term</label>
                        <select id="filter-term" class="filter-select">
                            <option value="">All Terms</option>
                            <option value="2025/2026, 1st Term" selected>2025/2026, 1st Term</option>
                            <option value="2025/2026, 2nd Term">2025/2026, 2nd Term</option>
                            <option value="2025/2026, 3rd Term">2025/2026, 3rd Term</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Classroom</label>
                        <select id="filter-classroom" class="filter-select">
                            <option value="">All Classrooms</option>
                            <option value="Basic 1">Basic 1</option>
                            <option value="Basic 2">Basic 2</option>
                            <option value="JHS 1">JHS 1</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Date Range</label>
                        <div class="date-range">
                            <input type="date" id="filter-date-from" class="filter-input">
                            <span>to</span>
                            <input type="date" id="filter-date-to" class="filter-input">
                        </div>
                    </div>
                    <div class="filter-group">
                        <label>Attendance Rate</label>
                        <select id="filter-rate" class="filter-select">
                            <option value="">All Rates</option>
                            <option value="high">High (80%+)</option>
                            <option value="medium">Medium (60-79%)</option>
                            <option value="low">Low (Below 60%)</option>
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
    const term = document.getElementById('filter-term').value;
    const classroom = document.getElementById('filter-classroom').value;
    const dateFrom = document.getElementById('filter-date-from').value;
    const dateTo = document.getElementById('filter-date-to').value;
    const rate = document.getElementById('filter-rate').value;

    const rows = document.querySelectorAll('tbody tr');
    let visibleCount = 0;

    rows.forEach(row => {
        let showRow = true;
        const cells = row.querySelectorAll('td');

        // Filter by term
        if (term && cells[2] && !cells[2].textContent.includes(term)) {
            showRow = false;
        }

        // Filter by classroom
        if (classroom && cells[1] && !cells[1].textContent.includes(classroom)) {
            showRow = false;
        }

        // Filter by date
        if (dateFrom || dateTo) {
            const dateText = cells[0].textContent.trim();
            const rowDate = new Date(dateText);
            if (dateFrom && rowDate < new Date(dateFrom)) showRow = false;
            if (dateTo && rowDate > new Date(dateTo)) showRow = false;
        }

        // Filter by rate
        if (rate && cells[6]) {
            const rateText = cells[6].textContent.replace('%', '').trim();
            const rateNum = parseFloat(rateText);
            if (rate === 'high' && rateNum < 80) showRow = false;
            if (rate === 'medium' && (rateNum < 60 || rateNum >= 80)) showRow = false;
            if (rate === 'low' && rateNum >= 60) showRow = false;
        }

        row.style.display = showRow ? '' : 'none';
        if (showRow) visibleCount++;
    });

    // Update active filters display
    updateActiveFilters(term, classroom, dateFrom, dateTo, rate);
    
    // Show notification
    showNotification(`Showing ${visibleCount} of ${rows.length} attendance records`);
}

// Reset filters
function resetFilters() {
    document.getElementById('filter-term').value = '';
    document.getElementById('filter-classroom').value = '';
    document.getElementById('filter-date-from').value = '';
    document.getElementById('filter-date-to').value = '';
    document.getElementById('filter-rate').value = '';

    document.querySelectorAll('tbody tr').forEach(row => {
        row.style.display = '';
    });

    // Clear active filters
    const activeFilters = document.querySelector('.active-filters');
    const chips = activeFilters.querySelectorAll('.filter-chip');
    chips.forEach(chip => {
        if (chip.querySelector('.close')) {
            chip.remove();
        }
    });

    showNotification('Filters reset');
}

// Update active filters display
function updateActiveFilters(term, classroom, dateFrom, dateTo, rate) {
    const activeFilters = document.querySelector('.active-filters');
    const existingChips = activeFilters.querySelectorAll('.filter-chip');
    existingChips.forEach(chip => {
        if (chip.querySelector('.close')) {
            chip.remove();
        }
    });

    if (term) {
        addFilterChip('Term', term);
    }
    if (classroom) {
        addFilterChip('Classroom', classroom);
    }
    if (dateFrom || dateTo) {
        const dateRange = dateFrom && dateTo ? `${dateFrom} to ${dateTo}` : (dateFrom || dateTo);
        addFilterChip('Date', dateRange);
    }
    if (rate) {
        const rateLabels = { high: 'High (80%+)', medium: 'Medium (60-79%)', low: 'Low (<60%)' };
        addFilterChip('Rate', rateLabels[rate]);
    }
}

// Add filter chip
function addFilterChip(label, value) {
    const activeFilters = document.querySelector('.active-filters');
    const chip = document.createElement('div');
    chip.className = 'filter-chip';
    chip.innerHTML = `${label}: ${value} <span class="close">×</span>`;
    activeFilters.appendChild(chip);

    chip.querySelector('.close').addEventListener('click', (e) => {
        e.stopPropagation();
        chip.style.opacity = '0';
        chip.style.transform = 'scale(0.8)';
        chip.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            chip.remove();
            applyFilters(); // Re-apply filters without this one
        }, 300);
    });
}

// Update filter display
function updateFilterDisplay() {
    const chips = document.querySelectorAll('.filter-chip');
    if (chips.length === 0) {
        const activeFilters = document.querySelector('.active-filters');
        const span = activeFilters.querySelector('span');
        if (span && span.textContent === 'Active filters') {
            span.style.display = 'none';
        }
    }
}

// Toggle table view (list/card)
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

// Initialize table actions (Clone, Edit, Menu)
function initTableActions() {
    // Clone buttons
    const cloneButtons = document.querySelectorAll('.clone-btn, .actions .link:first-child');
    cloneButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            cloneAttendanceRecord(btn.closest('tr'));
        });
    });

    // Edit buttons
    const editButtons = document.querySelectorAll('.edit-btn, .actions .link.green');
    editButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            editAttendance(btn.closest('tr'));
        });
    });

    // Menu buttons (⋯)
    const menuButtons = document.querySelectorAll('.menu-btn');
    menuButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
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

// Clone attendance record
function cloneAttendanceRecord(row) {
    const cells = row.querySelectorAll('td');
    const date = cells[0].textContent.trim();
    const classroom = cells[1].querySelector('div').textContent.trim();
    const term = cells[2].textContent.trim();

    if (confirm(`Clone attendance record for ${classroom} on ${date}?`)) {
        // Create a new row with today's date
        const tbody = row.parentElement;
        const newRow = row.cloneNode(true);
        
        // Update date to today
        const today = new Date();
        const todayStr = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        newRow.querySelector('td').textContent = todayStr;
        
        // Reset counts (they would be filled when taking attendance)
        const presentCell = newRow.querySelector('.count.present');
        const absentCell = newRow.querySelector('.count.absent');
        const rateCell = newRow.querySelector('.rate');
        
        if (presentCell) presentCell.textContent = '0';
        if (absentCell) absentCell.textContent = '0';
        if (rateCell) {
            rateCell.textContent = '0%';
            rateCell.className = 'rate';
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

        showNotification('Attendance record cloned successfully');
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
            <i class="fa fa-eye"></i> View Details
        </div>
        <div class="action-menu-item" data-action="edit">
            <i class="fa fa-edit"></i> Edit
        </div>
        <div class="action-menu-item" data-action="clone">
            <i class="fa fa-copy"></i> Clone
        </div>
        <div class="action-menu-item" data-action="export">
            <i class="fa fa-download"></i> Export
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
    const date = cells[0].textContent.trim();
    const classroom = cells[1].querySelector('div').textContent.trim();
    const term = cells[2].textContent.trim();

    switch (action) {
        case 'view':
            viewAttendanceDetails(row);
            break;
        case 'edit':
            editAttendance(row);
            break;
        case 'clone':
            cloneAttendanceRecord(row);
            break;
        case 'export':
            exportAttendance(row);
            break;
        case 'delete':
            deleteAttendance(row);
            break;
    }
}

// View attendance details
function viewAttendanceDetails(row) {
    const cells = row.querySelectorAll('td');
    const data = {
        date: cells[0].textContent.trim(),
        classroom: cells[1].querySelector('div').textContent.trim(),
        term: cells[2].textContent.trim(),
        session: cells[3].textContent.trim(),
        present: cells[4].textContent.trim(),
        absent: cells[5].textContent.trim(),
        rate: cells[6].textContent.trim()
    };

    const modal = createModal('Attendance Details', `
        <div class="detail-view">
            <div class="detail-row">
                <strong>Date:</strong> ${data.date}
            </div>
            <div class="detail-row">
                <strong>Classroom:</strong> ${data.classroom}
            </div>
            <div class="detail-row">
                <strong>Term:</strong> ${data.term}
            </div>
            <div class="detail-row">
                <strong>Session:</strong> ${data.session}
            </div>
            <div class="detail-row">
                <strong>Present:</strong> ${data.present}
            </div>
            <div class="detail-row">
                <strong>Absent:</strong> ${data.absent}
            </div>
            <div class="detail-row">
                <strong>Attendance Rate:</strong> ${data.rate}
            </div>
        </div>
    `);
    document.body.appendChild(modal);
}

// Edit attendance
function editAttendance(row) {
    const cells = row.querySelectorAll('td');
    const date = cells[0].textContent.trim();
    
    // Get classroom - extract main text (before sub div)
    let classroom = '';
    const classroomCell = cells[1];
    // Get all text nodes and find the one before the sub div
    const walker = document.createTreeWalker(
        classroomCell,
        NodeFilter.SHOW_TEXT,
        null
    );
    let textNode = walker.nextNode();
    if (textNode) {
        classroom = textNode.textContent.trim();
    }
    // Fallback: if no text node found, try getting first text content
    if (!classroom) {
        const allText = classroomCell.textContent.trim();
        const subDiv = classroomCell.querySelector('.sub');
        if (subDiv) {
            const subText = subDiv.textContent.trim();
            classroom = allText.replace(subText, '').trim();
        } else {
            classroom = allText.split('\n')[0].trim();
        }
    }
    
    const term = cells[2].textContent.trim();
    const session = cells[3].querySelector('.badge')?.textContent.trim() || cells[3].textContent.trim();
    const present = cells[4].querySelector('.count.present')?.textContent.trim() || cells[4].textContent.trim();
    const absent = cells[5].querySelector('.count.absent')?.textContent.trim() || cells[5].textContent.trim();
    const rate = cells[6].querySelector('.rate')?.textContent.trim() || cells[6].textContent.trim();

    // Convert date format from "Nov 26, 2025" to "2025-11-26" for date input
    let formattedDate = '';
    try {
        const dateObj = new Date(date);
        if (!isNaN(dateObj.getTime())) {
            formattedDate = dateObj.toISOString().split('T')[0];
        } else {
            // Fallback: try parsing "Nov 26, 2025" format manually
            const months = {
                'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04', 'May': '05', 'Jun': '06',
                'Jul': '07', 'Aug': '08', 'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
            };
            const parts = date.split(' ');
            if (parts.length >= 3) {
                const month = months[parts[0]] || '01';
                const day = parts[1].replace(',', '').padStart(2, '0');
                const year = parts[2];
                formattedDate = `${year}-${month}-${day}`;
            }
        }
    } catch (e) {
        console.error('Date parsing error:', e);
        formattedDate = new Date().toISOString().split('T')[0]; // Fallback to today
    }

    // Store row index for updating later
    const rows = Array.from(document.querySelectorAll('tbody tr'));
    const rowIndex = rows.indexOf(row);

    // Store attendance data in localStorage for retrieval after update
    const attendanceData = {
        rowIndex: rowIndex,
        date: formattedDate,
        originalDate: date,
        classroom: classroom,
        term: term,
        session: session,
        present: present.replace(/\D/g, ''), // Extract numbers only
        absent: absent.replace(/\D/g, ''), // Extract numbers only
        rate: rate
    };

    localStorage.setItem('editingAttendance', JSON.stringify(attendanceData));

    // Navigate to edit page with parameters
    const params = new URLSearchParams({
        date: formattedDate,
        classroom: classroom,
        term: term,
        session: session,
        present: attendanceData.present,
        absent: attendanceData.absent,
        rate: rate
    });
    window.location.href = `Edit-Attendance.html?${params.toString()}`;
}

// Export attendance
function exportAttendance(row) {
    const cells = row.querySelectorAll('td');
    const data = [
        ['Date', 'Classroom', 'Term', 'Session', 'Present', 'Absent', 'Rate'],
        [
            cells[0].textContent.trim(),
            cells[1].querySelector('div').textContent.trim(),
            cells[2].textContent.trim(),
            cells[3].textContent.trim(),
            cells[4].textContent.trim(),
            cells[5].textContent.trim(),
            cells[6].textContent.trim()
        ]
    ];

    // Convert to CSV
    const csv = data.map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_${cells[0].textContent.trim().replace(/\s/g, '_')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    showNotification('Attendance record exported');
}

// Delete attendance
function deleteAttendance(row) {
    const cells = row.querySelectorAll('td');
    const date = cells[0].textContent.trim();
    const classroom = cells[1].querySelector('div').textContent.trim();

    if (confirm(`Are you sure you want to delete attendance record for ${classroom} on ${date}?`)) {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        row.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            row.remove();
            showNotification('Attendance record deleted');
        }, 300);
    }
}

// Initialize row actions
function initRowActions(row) {
    const cloneBtn = row.querySelector('.clone-btn, .actions .link:first-child');
    const editBtn = row.querySelector('.edit-btn, .actions .link.green');
    const menuBtn = row.querySelector('.menu-btn');
    
    if (cloneBtn) {
        cloneBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cloneAttendanceRecord(row);
        });
    }

    if (editBtn) {
        editBtn.addEventListener('click', (e) => {
            e.preventDefault();
            editAttendance(row);
        });
    }
    
    if (menuBtn) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleActionMenu(menuBtn);
        });
    }
}

// Show attendance summary
function initAttendanceSummary() {
    // This can be expanded to show a summary modal or navigate to a summary page
}

function showAttendanceSummary() {
    const rows = document.querySelectorAll('tbody tr');
    let totalPresent = 0;
    let totalAbsent = 0;
    let totalRecords = rows.length;

    rows.forEach(row => {
        const present = parseInt(row.querySelector('.count.present')?.textContent || '0');
        const absent = parseInt(row.querySelector('.count.absent')?.textContent || '0');
        totalPresent += present;
        totalAbsent += absent;
    });

    const totalStudents = totalPresent + totalAbsent;
    const overallRate = totalStudents > 0 ? ((totalPresent / totalStudents) * 100).toFixed(2) : 0;

    const modal = createModal('Attendance Summary', `
        <div class="summary-view">
            <div class="summary-stat">
                <div class="stat-label">Total Records</div>
                <div class="stat-value">${totalRecords}</div>
            </div>
            <div class="summary-stat">
                <div class="stat-label">Total Present</div>
                <div class="stat-value">${totalPresent}</div>
            </div>
            <div class="summary-stat">
                <div class="stat-label">Total Absent</div>
                <div class="stat-value">${totalAbsent}</div>
            </div>
            <div class="summary-stat">
                <div class="stat-label">Overall Attendance Rate</div>
                <div class="stat-value">${overallRate}%</div>
            </div>
        </div>
    `);
    document.body.appendChild(modal);
}

// Create modal helper
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'attendance-modal';
    modal.innerHTML = `
        <div class="attendance-modal-content">
            <div class="attendance-modal-header">
                <h3>${title}</h3>
                <button class="attendance-modal-close">&times;</button>
            </div>
            <div class="attendance-modal-body">
                ${content}
            </div>
            <div class="attendance-modal-footer">
                <button class="btn btn-blue attendance-modal-close-btn">Close</button>
            </div>
        </div>
    `;

    modal.querySelector('.attendance-modal-close').addEventListener('click', () => {
        modal.remove();
    });

    modal.querySelector('.attendance-modal-close-btn').addEventListener('click', () => {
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
    notification.className = 'attendance-notification';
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

