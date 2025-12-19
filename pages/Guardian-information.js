// Guardian Information Page - Save data and navigate to next step

document.addEventListener('DOMContentLoaded', function() {
    const nextBtn = document.getElementById('nextBtn');
    const form = document.querySelector('.form-grid');

    // Check if editing
    const isEditing = localStorage.getItem('isEditingStudent') === 'true';
    if (isEditing) {
        const titleEl = document.querySelector('.title');
        if (titleEl) {
            titleEl.textContent = 'Edit Student';
        }
    }

    // Load previously saved student data
    loadStudentData();

    // Handle Next button click
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Validate required fields
            const requiredFields = [
                { id: 'guardianFirstName', name: 'Guardian First Name' },
                { id: 'guardianLastName', name: 'Guardian Last Name' },
                { id: 'guardianRelationship', name: 'Relationship to Student' },
                { id: 'guardianEmail', name: 'Email' },
                { id: 'guardianPhone', name: 'Phone Number' },
                { id: 'guardianAddress', name: 'Guardian Address' },
                { id: 'guardianOccupation', name: 'Occupation' }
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

            // Save guardian information to localStorage
            saveGuardianData();

            // Navigate to next page
            window.location.href = 'Fees-setup.html';
        });
    }

    function saveGuardianData() {
        // Get existing student data or create new object
        let studentData = JSON.parse(localStorage.getItem('newStudentData') || '{}');
        
        // Save guardian information
        studentData.guardian = {
            firstName: document.getElementById('guardianFirstName').value.trim(),
            lastName: document.getElementById('guardianLastName').value.trim(),
            otherNames: document.getElementById('guardianOtherNames').value.trim() || '',
            relationship: document.getElementById('guardianRelationship').value,
            email: document.getElementById('guardianEmail').value.trim(),
            phone: document.getElementById('guardianPhone').value.trim(),
            address: document.getElementById('guardianAddress').value.trim(),
            occupation: document.getElementById('guardianOccupation').value.trim()
        };

        // Save back to localStorage
        localStorage.setItem('newStudentData', JSON.stringify(studentData));
    }

    function loadStudentData() {
        const studentData = JSON.parse(localStorage.getItem('newStudentData') || '{}');
        
        if (studentData.guardian) {
            const guardian = studentData.guardian;
            if (document.getElementById('guardianFirstName')) document.getElementById('guardianFirstName').value = guardian.firstName || '';
            if (document.getElementById('guardianLastName')) document.getElementById('guardianLastName').value = guardian.lastName || '';
            if (document.getElementById('guardianOtherNames')) document.getElementById('guardianOtherNames').value = guardian.otherNames || '';
            if (document.getElementById('guardianRelationship')) document.getElementById('guardianRelationship').value = guardian.relationship || '';
            if (document.getElementById('guardianEmail')) document.getElementById('guardianEmail').value = guardian.email || '';
            if (document.getElementById('guardianPhone')) document.getElementById('guardianPhone').value = guardian.phone || '';
            if (document.getElementById('guardianAddress')) document.getElementById('guardianAddress').value = guardian.address || '';
            if (document.getElementById('guardianOccupation')) document.getElementById('guardianOccupation').value = guardian.occupation || '';
        }
    }
});

