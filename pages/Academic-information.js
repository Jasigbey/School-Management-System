// Academic Information Page - Save data and navigate to next step

document.addEventListener('DOMContentLoaded', function() {
    const nextBtn = document.getElementById('nextBtn');
    const currentClassSelect = document.getElementById('currentClass');
    const admissionDateInput = document.getElementById('admissionDate');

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
            
            // Validate form
            if (!currentClassSelect.value || !admissionDateInput.value) {
                alert('Please fill in all required fields');
                return;
            }

            // Save academic information to localStorage
            saveAcademicData();

            // Navigate to next page
            window.location.href = 'Guardian-information.html';
        });
    }

    function saveAcademicData() {
        // Get existing student data or create new object
        let studentData = JSON.parse(localStorage.getItem('newStudentData') || '{}');
        
        // Save academic information
        studentData.academic = {
            currentClass: currentClassSelect.value,
            admissionDate: admissionDateInput.value
        };

        // Save back to localStorage
        localStorage.setItem('newStudentData', JSON.stringify(studentData));
    }

    function loadStudentData() {
        const studentData = JSON.parse(localStorage.getItem('newStudentData') || '{}');
        
        if (studentData.academic) {
            if (studentData.academic.currentClass) {
                currentClassSelect.value = studentData.academic.currentClass;
            }
            if (studentData.academic.admissionDate) {
                admissionDateInput.value = studentData.academic.admissionDate;
            }
        }
    }
});

