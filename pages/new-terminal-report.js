// New Terminal Report page functionality
console.log('New-terminal-report.js loaded successfully');

document.addEventListener('DOMContentLoaded', () => {
    console.log('New terminal report page DOM loaded');
    initFormValidation();
    initFormSubmission();
    setDefaultDate();
});

// Set default date to today
function setDefaultDate() {
    const reportDateInput = document.getElementById('reportDate');
    if (reportDateInput) {
        const today = new Date().toISOString().split('T')[0];
        reportDateInput.value = today;
    }
}

// Initialize form validation
function initFormValidation() {
    const form = document.getElementById('terminalReportForm');
    const inputs = form.querySelectorAll('input[required], select[required]');

    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });

        input.addEventListener('change', () => {
            clearFieldError(input);
        });
    });
}

// Validate individual field
function validateField(field) {
    const formGroup = field.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    let isValid = true;

    // Clear previous errors
    clearFieldError(field);

    // Check if field is required and empty
    if (field.hasAttribute('required') && !field.value.trim()) {
        showFieldError(field, `${field.name.replace(/([A-Z])/g, ' $1').toLowerCase()} is required`);
        isValid = false;
    }

    // Specific validations
    if (field.id === 'academicYear') {
        const yearPattern = /^\d{4}\/\d{4}$/;
        if (field.value && !yearPattern.test(field.value)) {
            showFieldError(field, 'Academic year must be in format YYYY/YYYY (e.g., 2024/2025)');
            isValid = false;
        }
    }

    return isValid;
}

// Show field error
function showFieldError(field, message) {
    const formGroup = field.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');

    formGroup.classList.add('error');
    if (errorMessage) {
        errorMessage.textContent = message;
    }
}

// Clear field error
function clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    formGroup.classList.remove('error');
}

// Initialize form submission
function initFormSubmission() {
    const form = document.getElementById('terminalReportForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateForm()) {
            submitForm();
        } else {
            showNotification('Please fix the errors in the form', 'error');
        }
    });
}

// Validate entire form
function validateForm() {
    const form = document.getElementById('terminalReportForm');
    const requiredFields = form.querySelectorAll('input[required], select[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    return isValid;
}

// Submit form
function submitForm() {
    console.log('Form submission triggered');
    const formData = new FormData(document.getElementById('terminalReportForm'));

    const reportData = {
        studentName: formData.get('studentName'),
        className: formData.get('className'),
        term: formData.get('term'),
        academicYear: formData.get('academicYear'),
        reportDate: formData.get('reportDate'),
        status: formData.get('status'),
        remarks: formData.get('remarks'),
        createdAt: new Date().toISOString(),
        id: Date.now().toString() // Simple ID generation
    };

    console.log('Terminal report data:', reportData);

    // Simulate API call
    showNotification('Creating terminal report...', 'info');

    setTimeout(() => {
        // Save to localStorage for demonstration
        saveTerminalReport(reportData);

        showNotification('Terminal report created successfully!', 'success');

        // Redirect back to terminal reports list after a delay
        setTimeout(() => {
            window.location.href = 'Terminal-Reports.html';
        }, 1500);
    }, 1000);
}

// Save terminal report to localStorage
function saveTerminalReport(reportData) {
    try {
        const existingReports = JSON.parse(localStorage.getItem('school_terminal_reports') || '[]');
        existingReports.push(reportData);
        localStorage.setItem('school_terminal_reports', JSON.stringify(existingReports));

        // Also trigger reports list update
        localStorage.setItem('terminalReportCreated', 'true');
    } catch (error) {
        console.error('Error saving terminal report:', error);
        showNotification('Error saving terminal report data', 'error');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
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

