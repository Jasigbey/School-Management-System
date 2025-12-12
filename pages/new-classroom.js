// New Classroom page functionality
console.log('New-classroom.js loaded successfully');

document.addEventListener('DOMContentLoaded', () => {
    console.log('New classroom page DOM loaded');
    initFormValidation();
    initFormSubmission();
});

// Initialize form validation
function initFormValidation() {
    const form = document.getElementById('classroomForm');
    const inputs = form.querySelectorAll('input[required], select[required]');

    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });

        input.addEventListener('input', () => {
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
    if (field.id === 'capacity') {
        const capacity = parseInt(field.value);
        if (field.value && (capacity < 1 || capacity > 100)) {
            showFieldError(field, 'Capacity must be between 1 and 100');
            isValid = false;
        }
    }

    if (field.id === 'classroomName') {
        if (field.value && field.value.length < 2) {
            showFieldError(field, 'Classroom name must be at least 2 characters');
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
    const form = document.getElementById('classroomForm');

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
    const form = document.getElementById('classroomForm');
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
    const formData = new FormData(document.getElementById('classroomForm'));

    const classroomData = {
        name: formData.get('classroomName'),
        capacity: parseInt(formData.get('capacity')),
        subject: formData.get('subject') || 'General Purpose',
        type: formData.get('classroomType'),
        description: formData.get('description'),
        building: formData.get('building'),
        floor: formData.get('floor'),
        status: formData.get('status'),
        createdAt: new Date().toISOString(),
        id: Date.now().toString() // Simple ID generation
    };

    console.log('Classroom data:', classroomData);

    // Simulate API call
    showNotification('Creating classroom...', 'info');

    setTimeout(() => {
        // Save to localStorage for demonstration
        saveClassroom(classroomData);

        showNotification('Classroom created successfully!', 'success');

        // Redirect back to classroom list after a delay
        setTimeout(() => {
            window.location.href = 'classroom.html';
        }, 1500);
    }, 1000);
}

// Save classroom to localStorage
function saveClassroom(classroomData) {
    try {
        const existingClassrooms = JSON.parse(localStorage.getItem('school_classrooms') || '[]');
        existingClassrooms.push(classroomData);
        localStorage.setItem('school_classrooms', JSON.stringify(existingClassrooms));

        // Also trigger classroom list update
        localStorage.setItem('classroomCreated', 'true');
    } catch (error) {
        console.error('Error saving classroom:', error);
        showNotification('Error saving classroom data', 'error');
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
