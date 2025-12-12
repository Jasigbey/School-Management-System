// Enrollment page functionality
document.addEventListener('DOMContentLoaded', () => {
    initEnrollmentButtons();
    initTableActions();
    checkForNewEnrollment();
    checkForUpdatedEnrollment();
});

// Initialize enrollment page buttons
function initEnrollmentButtons() {
    // Bulk Import button
    const bulkImportBtn = document.querySelector('.btn-outline');
    if (bulkImportBtn && bulkImportBtn.textContent.includes('Bulk Import')) {
        bulkImportBtn.addEventListener('click', () => {
            showBulkImportModal();
        });
    }
}

// Initialize table actions (Edit, Delete)
function initTableActions() {
    // Edit buttons
    const editButtons = document.querySelectorAll('.action-btn.edit');
    editButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            editEnrollment(btn.closest('tr'));
        });
    });

    // Delete buttons
    const deleteButtons = document.querySelectorAll('.action-btn.delete');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            deleteEnrollment(btn.closest('tr'));
        });
    });
}

// Edit enrollment
function editEnrollment(row) {
    const cells = row.querySelectorAll('td');
    const classroom = cells[0].textContent.trim();
    const term = cells[1].textContent.trim();
    const academicYear = cells[2].textContent.trim();
    const enrollmentDate = cells[3].textContent.trim();
    const status = cells[4].querySelector('.status-badge')?.textContent.trim() || cells[4].textContent.trim();

    // Convert date format from "Sep 1, 2025" to "2025-09-01" for date input
    let formattedDate = '';
    try {
        const dateObj = new Date(enrollmentDate);
        if (!isNaN(dateObj.getTime())) {
            formattedDate = dateObj.toISOString().split('T')[0];
        } else {
            // Fallback: try parsing "Sep 1, 2025" format manually
            const months = {
                'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04', 'May': '05', 'Jun': '06',
                'Jul': '07', 'Aug': '08', 'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
            };
            const parts = enrollmentDate.split(' ');
            if (parts.length >= 3) {
                const month = months[parts[0]] || '01';
                const day = parts[1].replace(',', '').padStart(2, '0');
                const year = parts[2];
                formattedDate = `${year}-${month}-${day}`;
            }
        }
    } catch (e) {
        console.error('Date parsing error:', e);
        formattedDate = new Date().toISOString().split('T')[0];
    }

    // Store row index for updating later
    const rows = Array.from(document.querySelectorAll('tbody tr'));
    const rowIndex = rows.indexOf(row);

    // Store enrollment data in localStorage
    const enrollmentData = {
        rowIndex: rowIndex,
        classroom: classroom,
        term: term,
        academicYear: academicYear,
        enrollmentDate: formattedDate,
        originalDate: enrollmentDate,
        status: status
    };

    localStorage.setItem('editingEnrollment', JSON.stringify(enrollmentData));

    // Navigate to edit page (we'll use New-enrollment.html as edit page with mode parameter)
    const params = new URLSearchParams({
        mode: 'edit',
        classroom: classroom,
        term: term,
        academicYear: academicYear,
        enrollmentDate: formattedDate,
        status: status
    });
    window.location.href = `New-enrollment.html?${params.toString()}`;
}

// Delete enrollment
function deleteEnrollment(row) {
    const cells = row.querySelectorAll('td');
    const classroom = cells[0].textContent.trim();
    const term = cells[1].textContent.trim();
    const enrollmentDate = cells[3].textContent.trim();

    if (confirm(`Are you sure you want to delete enrollment for ${classroom} - ${term} (${enrollmentDate})?`)) {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        row.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            row.remove();
            showNotification('Enrollment deleted successfully');
            updateTableCount();
        }, 300);
    }
}

// Show bulk import modal
function showBulkImportModal() {
    let modal = document.getElementById('bulk-import-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'bulk-import-modal';
        modal.className = 'enrollment-modal';
        modal.innerHTML = `
            <div class="enrollment-modal-content">
                <div class="enrollment-modal-header">
                    <h3>Bulk Import Enrollments</h3>
                    <button class="enrollment-modal-close">&times;</button>
                </div>
                <div class="enrollment-modal-body">
                    <div class="import-instructions">
                        <p><strong>Instructions:</strong></p>
                        <ol>
                            <li>Download the template file</li>
                            <li>Fill in the enrollment data</li>
                            <li>Upload the completed file</li>
                        </ol>
                    </div>
                    <div class="import-actions">
                        <button class="btn btn-outline" id="download-template">
                            <i class="fas fa-download"></i> Download Template
                        </button>
                        <div class="file-upload-area" id="file-upload-area">
                            <i class="fas fa-cloud-upload-alt" style="font-size: 48px; color: #999; margin-bottom: 10px;"></i>
                            <p>Drag and drop your file here or</p>
                            <label for="file-input" class="file-label">
                                <span class="btn btn-primary">Browse Files</span>
                                <input type="file" id="file-input" accept=".csv,.xlsx,.xls" style="display: none;">
                            </label>
                            <p class="file-info">Supported formats: CSV, Excel (.xlsx, .xls)</p>
                        </div>
                        <div id="file-preview" style="display: none; margin-top: 20px;">
                            <div class="file-preview-item">
                                <span id="file-name"></span>
                                <button class="remove-file">&times;</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="enrollment-modal-footer">
                    <button class="btn btn-outline enrollment-modal-close-btn">Cancel</button>
                    <button class="btn btn-primary" id="import-submit" disabled>Import Enrollments</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        // Close modal handlers
        modal.querySelector('.enrollment-modal-close').addEventListener('click', () => {
            modal.style.display = 'none';
            resetFileUpload();
        });

        modal.querySelector('.enrollment-modal-close-btn').addEventListener('click', () => {
            modal.style.display = 'none';
            resetFileUpload();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                resetFileUpload();
            }
        });

        // Download template
        document.getElementById('download-template').addEventListener('click', () => {
            downloadTemplate();
        });

        // File input handler
        const fileInput = document.getElementById('file-input');
        const fileUploadArea = document.getElementById('file-upload-area');
        const filePreview = document.getElementById('file-preview');
        const fileName = document.getElementById('file-name');
        const importSubmit = document.getElementById('import-submit');

        fileInput.addEventListener('change', (e) => {
            handleFileSelect(e.target.files[0]);
        });

        // Drag and drop
        fileUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUploadArea.style.backgroundColor = '#f0f0f0';
        });

        fileUploadArea.addEventListener('dragleave', () => {
            fileUploadArea.style.backgroundColor = '';
        });

        fileUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUploadArea.style.backgroundColor = '';
            if (e.dataTransfer.files.length > 0) {
                handleFileSelect(e.dataTransfer.files[0]);
            }
        });

        // Remove file
        filePreview.querySelector('.remove-file').addEventListener('click', () => {
            resetFileUpload();
        });

        // Import submit
        importSubmit.addEventListener('click', () => {
            processBulkImport(fileInput.files[0]);
        });
    }

    modal.style.display = 'flex';
}

// Handle file select
function handleFileSelect(file) {
    if (!file) return;

    const validTypes = ['text/csv', 'application/vnd.ms-excel', 
                       'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
    const validExtensions = ['.csv', '.xlsx', '.xls'];
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();

    if (!validTypes.includes(file.type) && !validExtensions.includes(fileExtension)) {
        alert('Please upload a valid CSV or Excel file');
        return;
    }

    document.getElementById('file-name').textContent = file.name;
    document.getElementById('file-preview').style.display = 'block';
    document.getElementById('import-submit').disabled = false;
    document.getElementById('file-upload-area').style.display = 'none';
}

// Reset file upload
function resetFileUpload() {
    document.getElementById('file-input').value = '';
    document.getElementById('file-preview').style.display = 'none';
    document.getElementById('file-upload-area').style.display = 'block';
    document.getElementById('import-submit').disabled = true;
}

// Download template
function downloadTemplate() {
    const csv = `Classroom,Term,Academic Year,Enrollment Date,Status
Kindergarten A,2025/2026 1st Term,2025/2026,2025-09-01,Active
Basic 1 A,2025/2026 1st Term,2025/2026,2025-09-01,Active`;

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'enrollment_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);

    showNotification('Template downloaded successfully');
}

// Process bulk import
function processBulkImport(file) {
    if (!file) {
        alert('Please select a file to import');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        const text = e.target.result;
        const lines = text.split('\n').filter(line => line.trim());
        const headers = lines[0].split(',');
        
        // Skip header row and process data
        const importedData = [];
        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',');
            if (values.length >= 5) {
                importedData.push({
                    classroom: values[0].trim(),
                    term: values[1].trim(),
                    academicYear: values[2].trim(),
                    enrollmentDate: values[3].trim(),
                    status: values[4].trim()
                });
            }
        }

        if (importedData.length === 0) {
            alert('No valid data found in the file');
            return;
        }

        // Add imported enrollments to table
        addImportedEnrollments(importedData);
        
        // Close modal
        document.getElementById('bulk-import-modal').style.display = 'none';
        resetFileUpload();
        
        showNotification(`Successfully imported ${importedData.length} enrollment(s)`);
    };

    reader.readAsText(file);
}

// Add imported enrollments to table
function addImportedEnrollments(data) {
    const tbody = document.querySelector('.table tbody');
    if (!tbody) return;

    data.forEach(item => {
        const row = document.createElement('tr');
        
        // Format date
        let formattedDate = item.enrollmentDate;
        try {
            const dateObj = new Date(item.enrollmentDate);
            if (!isNaN(dateObj.getTime())) {
                formattedDate = dateObj.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                });
            }
        } catch (e) {
            // Keep original format if parsing fails
        }

        // Determine status badge class
        const statusClass = item.status.toLowerCase() === 'active' ? 'status-active' : 
                           item.status.toLowerCase() === 'withdrawn' ? 'status-pending' : 'status-inactive';

        row.innerHTML = `
            <td>${item.classroom}</td>
            <td>${item.term}</td>
            <td>${item.academicYear}</td>
            <td>${formattedDate}</td>
            <td><span class="status-badge ${statusClass}">${item.status}</span></td>
            <td>
                <button class="action-btn edit">✏</button>
                <button class="action-btn delete">🗑</button>
            </td>
        `;

        // Add to beginning of table
        tbody.insertBefore(row, tbody.firstChild);

        // Initialize actions for new row
        initRowActions(row);
    });

    updateTableCount();
}

// Initialize row actions
function initRowActions(row) {
    const editBtn = row.querySelector('.action-btn.edit');
    const deleteBtn = row.querySelector('.action-btn.delete');

    if (editBtn) {
        editBtn.addEventListener('click', (e) => {
            e.preventDefault();
            editEnrollment(row);
        });
    }

    if (deleteBtn) {
        deleteBtn.addEventListener('click', (e) => {
            e.preventDefault();
            deleteEnrollment(row);
        });
    }
}

// Check for new enrollment from create page
function checkForNewEnrollment() {
    const newEnrollment = localStorage.getItem('newEnrollment');
    if (newEnrollment) {
        const data = JSON.parse(newEnrollment);
        addEnrollmentRow(data);
        localStorage.removeItem('newEnrollment');
        showNotification('Enrollment created successfully!');
    }
}

// Check for updated enrollment
function checkForUpdatedEnrollment() {
    const wasUpdated = localStorage.getItem('enrollmentUpdated');
    if (wasUpdated === 'true') {
        const updatedData = localStorage.getItem('updatedEnrollment');
        if (updatedData) {
            const data = JSON.parse(updatedData);
            updateEnrollmentRow(data);
            localStorage.removeItem('enrollmentUpdated');
            localStorage.removeItem('updatedEnrollment');
            localStorage.removeItem('editingEnrollment');
            showNotification('Enrollment updated successfully!');
        }
    }
}

// Add enrollment row
function addEnrollmentRow(data) {
    const tbody = document.querySelector('.table tbody');
    if (!tbody) return;

    const row = document.createElement('tr');
    
    // Format date
    let formattedDate = data.enrollmentDate || new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
    
    try {
        const dateObj = new Date(data.enrollmentDate);
        if (!isNaN(dateObj.getTime())) {
            formattedDate = dateObj.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
        }
    } catch (e) {
        // Keep original format
    }

    const status = data.status || 'Active';
    const statusClass = status.toLowerCase() === 'active' ? 'status-active' : 
                       status.toLowerCase() === 'withdrawn' ? 'status-pending' : 'status-inactive';

    row.innerHTML = `
        <td>${data.classroom || 'N/A'}</td>
        <td>${data.term || 'N/A'}</td>
        <td>${data.academicYear || 'N/A'}</td>
        <td>${formattedDate}</td>
        <td><span class="status-badge ${statusClass}">${status}</span></td>
        <td>
            <button class="action-btn edit">✏</button>
            <button class="action-btn delete">🗑</button>
        </td>
    `;

    // Add to beginning of table
    tbody.insertBefore(row, tbody.firstChild);

    // Initialize actions
    initRowActions(row);

    // Highlight new row
    row.style.backgroundColor = '#e8f5e9';
    setTimeout(() => {
        row.style.transition = 'background-color 0.5s';
        row.style.backgroundColor = '';
    }, 2000);

    updateTableCount();
}

// Update enrollment row
function updateEnrollmentRow(data) {
    const rows = document.querySelectorAll('tbody tr');
    
    if (data.rowIndex !== undefined && rows[data.rowIndex]) {
        const row = rows[data.rowIndex];
        updateRowData(row, data);
    } else {
        // Find row by matching classroom and term
        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            const rowClassroom = cells[0].textContent.trim();
            const rowTerm = cells[1].textContent.trim();
            
            if (rowClassroom === data.classroom && rowTerm === data.term) {
                updateRowData(row, data);
            }
        });
    }
}

// Update row data
function updateRowData(row, data) {
    const cells = row.querySelectorAll('td');
    
    if (data.classroom && cells[0]) {
        cells[0].textContent = data.classroom;
    }
    
    if (data.term && cells[1]) {
        cells[1].textContent = data.term;
    }
    
    if (data.academicYear && cells[2]) {
        cells[2].textContent = data.academicYear;
    }
    
    if (data.enrollmentDate && cells[3]) {
        try {
            const dateObj = new Date(data.enrollmentDate);
            if (!isNaN(dateObj.getTime())) {
                const formattedDate = dateObj.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                });
                cells[3].textContent = formattedDate;
            }
        } catch (e) {
            cells[3].textContent = data.enrollmentDate;
        }
    }
    
    if (data.status && cells[4]) {
        const statusClass = data.status.toLowerCase() === 'active' ? 'status-active' : 
                           data.status.toLowerCase() === 'withdrawn' ? 'status-pending' : 'status-inactive';
        cells[4].innerHTML = `<span class="status-badge ${statusClass}">${data.status}</span>`;
    }
    
    // Highlight updated row
    row.style.backgroundColor = '#e8f5e9';
    setTimeout(() => {
        row.style.transition = 'background-color 0.5s';
        row.style.backgroundColor = '';
    }, 2000);
}

// Update table count (if there's a count display)
function updateTableCount() {
    const rows = document.querySelectorAll('tbody tr');
    // You can add count display update here if needed
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'enrollment-notification';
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

