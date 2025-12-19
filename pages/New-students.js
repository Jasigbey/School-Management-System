// New Students Page - Save personal information

document.addEventListener('DOMContentLoaded', function() {
    const nextBtn = document.getElementById('nextBtn');
    const form = document.querySelector('.form-grid');

    // Check if we're editing a student
    const isEditing = localStorage.getItem('isEditingStudent') === 'true';
    
    if (isEditing) {
        // Load student data for editing
        loadStudentForEditing();
        // Update page title
        const titleEl = document.querySelector('.title');
        if (titleEl) {
            titleEl.textContent = 'Edit Student';
        }
        // Update breadcrumb
        const linkEl = document.querySelector('.link');
        if (linkEl) {
            linkEl.textContent = 'Student > Edit';
        }
    } else {
        // Load previously saved student data (for multi-step form)
        loadStudentData();
    }

    // Handle Next button click
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Validate required fields
            const requiredFields = [
                { id: 'admissionNumber', name: 'Admission number' },
                { id: 'firstName', name: 'First Name' },
                { id: 'dateOfBirth', name: 'Date of birth' },
                { id: 'gender', name: 'Gender' },
                { id: 'email', name: 'Email' },
                { id: 'phone', name: 'Phone Number' },
                { id: 'address', name: 'Address' }
            ];

            let isValid = true;
            let missingFields = [];

            requiredFields.forEach(field => {
                const element = document.getElementById(field.id);
                if (!element || !element.value.trim()) {
                    isValid = false;
                    missingFields.push(field.name);
                }
            });

            if (!isValid) {
                alert('Please fill in all required fields:\n' + missingFields.join('\n'));
                return;
            }

            // Save personal information to localStorage
            savePersonalData();

            // Navigate to next page
            window.location.href = 'Academic-information.html';
        });
    }

    // Handle photo upload
    const photoInput = document.getElementById('studentPhoto');
    if (photoInput) {
        photoInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Convert to base64 for storage
                const reader = new FileReader();
                reader.onload = function(event) {
                    const photoData = event.target.result;
                    let studentData = JSON.parse(localStorage.getItem('newStudentData') || '{}');
                    if (!studentData.personal) studentData.personal = {};
                    studentData.personal.photo = photoData;
                    localStorage.setItem('newStudentData', JSON.stringify(studentData));
                };
                reader.readAsDataURL(file);
            }
        });
    }

    function savePersonalData() {
        // Get existing student data or create new object
        let studentData = JSON.parse(localStorage.getItem('newStudentData') || '{}');
        
        // Save personal information
        studentData.personal = {
            admissionNumber: document.getElementById('admissionNumber').value.trim(),
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim() || '',
            otherNames: document.getElementById('otherNames').value.trim() || '',
            dateOfBirth: document.getElementById('dateOfBirth').value,
            gender: document.getElementById('gender').value,
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            address: document.getElementById('address').value.trim(),
            photo: studentData.personal?.photo || ''
        };

        // Save back to localStorage
        localStorage.setItem('newStudentData', JSON.stringify(studentData));
    }

    function loadStudentData() {
        const studentData = JSON.parse(localStorage.getItem('newStudentData') || '{}');
        
        if (studentData.personal) {
            const personal = studentData.personal;
            if (document.getElementById('admissionNumber')) document.getElementById('admissionNumber').value = personal.admissionNumber || '';
            if (document.getElementById('firstName')) document.getElementById('firstName').value = personal.firstName || '';
            if (document.getElementById('lastName')) document.getElementById('lastName').value = personal.lastName || '';
            if (document.getElementById('otherNames')) document.getElementById('otherNames').value = personal.otherNames || '';
            if (document.getElementById('dateOfBirth')) document.getElementById('dateOfBirth').value = personal.dateOfBirth || '';
            if (document.getElementById('gender')) document.getElementById('gender').value = personal.gender || '';
            if (document.getElementById('email')) document.getElementById('email').value = personal.email || '';
            if (document.getElementById('phone')) document.getElementById('phone').value = personal.phone || '';
            if (document.getElementById('address')) document.getElementById('address').value = personal.address || '';
        }
    }

    function loadStudentForEditing() {
        const editingStudentData = localStorage.getItem('editingStudentData');
        if (!editingStudentData) {
            alert('Student data not found for editing');
            localStorage.removeItem('isEditingStudent');
            return;
        }

        try {
            const student = JSON.parse(editingStudentData);
            
            // Pre-fill form with student data
            if (document.getElementById('admissionNumber')) document.getElementById('admissionNumber').value = student.admissionNumber || '';
            if (document.getElementById('firstName')) document.getElementById('firstName').value = student.firstName || '';
            if (document.getElementById('lastName')) document.getElementById('lastName').value = student.lastName || '';
            if (document.getElementById('otherNames')) document.getElementById('otherNames').value = student.otherNames || '';
            if (document.getElementById('dateOfBirth')) document.getElementById('dateOfBirth').value = student.dateOfBirth || '';
            if (document.getElementById('gender')) document.getElementById('gender').value = student.gender || '';
            if (document.getElementById('email')) document.getElementById('email').value = student.email || '';
            if (document.getElementById('phone')) document.getElementById('phone').value = student.phone || '';
            if (document.getElementById('address')) document.getElementById('address').value = student.address || '';

            // Store student data in newStudentData format for multi-step form
            const studentData = {
                personal: {
                    admissionNumber: student.admissionNumber || '',
                    firstName: student.firstName || '',
                    lastName: student.lastName || '',
                    otherNames: student.otherNames || '',
                    dateOfBirth: student.dateOfBirth || '',
                    gender: student.gender || '',
                    email: student.email || '',
                    phone: student.phone || '',
                    address: student.address || '',
                    photo: student.photo || ''
                },
                academic: student.currentClass ? {
                    currentClass: student.currentClass,
                    admissionDate: student.admissionDate || ''
                } : null,
                guardian: student.guardian || null,
                fees: student.fees || null
            };

            localStorage.setItem('newStudentData', JSON.stringify(studentData));
            localStorage.setItem('editingStudentId', student.id || student.admissionNumber);

        } catch (e) {
            console.error('Error loading student for editing:', e);
            alert('Error loading student data');
            localStorage.removeItem('isEditingStudent');
            localStorage.removeItem('editingStudentData');
        }
    }
});

