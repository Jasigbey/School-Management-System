// Fees Setup Page - Save all data and create student

document.addEventListener('DOMContentLoaded', function() {
    const submitBtn = document.getElementById('submitBtn');
    const applicableFeesSelect = document.getElementById('applicableFees');
    const paymentDueDateInput = document.getElementById('paymentDueDate');

    // Check if editing
    const isEditing = localStorage.getItem('isEditingStudent') === 'true';
    if (isEditing) {
        const titleEl = document.querySelector('.title');
        if (titleEl) {
            titleEl.textContent = 'Edit Student';
        }
        if (submitBtn) {
            submitBtn.textContent = 'Save Changes';
        }
    }

    // Load previously saved student data
    loadStudentData();

    // Handle Submit button click
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Validate form
            if (!applicableFeesSelect.value || !paymentDueDateInput.value) {
                alert('Please fill in all required fields');
                return;
            }

            // Get all student data
            const studentData = JSON.parse(localStorage.getItem('newStudentData') || '{}');
            
            // Check if we have all required data
            if (!studentData.personal || !studentData.academic || !studentData.guardian) {
                alert('Please complete all previous steps before submitting.');
                window.location.href = 'New-students.html';
                return;
            }

            // Save fees information
            studentData.fees = {
                applicableFees: applicableFeesSelect.value,
                paymentDueDate: paymentDueDateInput.value
            };

            // Check if we're editing
            const isEditing = localStorage.getItem('isEditingStudent') === 'true';
            const editingStudentId = localStorage.getItem('editingStudentId');

            // Create complete student object
            const completeStudent = createStudentObject(studentData);

            // If editing, use the existing student ID
            if (isEditing && editingStudentId) {
                completeStudent.id = editingStudentId;
            }

            // Save to shared data system
            if (typeof SharedData !== 'undefined') {
                let success = false;
                
                if (isEditing && editingStudentId) {
                    // Update existing student
                    success = SharedData.updateStudent(editingStudentId, completeStudent);
                } else {
                    // Add new student
                    success = SharedData.addStudent(completeStudent);
                }

                if (success) {
                    // Clear temporary data
                    localStorage.removeItem('newStudentData');
                    localStorage.removeItem('isEditingStudent');
                    localStorage.removeItem('editingStudentId');
                    localStorage.removeItem('editingStudentData');
                    
                    // Show success message
                    alert(isEditing ? 'Student updated successfully!' : 'Student created successfully!');
                    
                    // Navigate to Students page
                    window.location.href = 'Students.html';
                } else {
                    alert(isEditing ? 'Error updating student. Please try again.' : 'Error creating student. Please try again.');
                }
            } else {
                // Fallback: Save to localStorage directly
                if (isEditing && editingStudentId) {
                    updateStudentInLocalStorage(editingStudentId, completeStudent);
                } else {
                    saveStudentToLocalStorage(completeStudent);
                }
                localStorage.removeItem('newStudentData');
                localStorage.removeItem('isEditingStudent');
                localStorage.removeItem('editingStudentId');
                localStorage.removeItem('editingStudentData');
                alert(isEditing ? 'Student updated successfully!' : 'Student created successfully!');
                window.location.href = 'Students.html';
            }
        });
    }

    function createStudentObject(studentData) {
        const personal = studentData.personal;
        const academic = studentData.academic;
        const guardian = studentData.guardian;
        const fees = studentData.fees;

        // Generate student ID if not exists
        const studentId = personal.admissionNumber || generateStudentId();

        // Calculate age from date of birth
        const age = calculateAge(personal.dateOfBirth);

        // Create student object
        return {
            id: studentId,
            admissionNumber: personal.admissionNumber,
            firstName: personal.firstName,
            lastName: personal.lastName || '',
            otherNames: personal.otherNames || '',
            fullName: `${personal.firstName} ${personal.lastName || ''} ${personal.otherNames || ''}`.trim(),
            dateOfBirth: personal.dateOfBirth,
            age: age,
            gender: personal.gender,
            email: personal.email,
            phone: personal.phone,
            address: personal.address,
            photo: personal.photo || '',
            currentClass: academic.currentClass,
            admissionDate: academic.admissionDate,
            guardian: {
                firstName: guardian.firstName,
                lastName: guardian.lastName,
                otherNames: guardian.otherNames || '',
                relationship: guardian.relationship,
                email: guardian.email,
                phone: guardian.phone,
                address: guardian.address,
                occupation: guardian.occupation
            },
            fees: {
                applicableFees: fees.applicableFees,
                paymentDueDate: fees.paymentDueDate
            },
            status: 'Active',
            createdAt: new Date().toISOString()
        };
    }

    function generateStudentId() {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000);
        return `STU-${timestamp}-${random}`;
    }

    function calculateAge(dateOfBirth) {
        if (!dateOfBirth) return null;
        const today = new Date();
        const birthDate = new Date(dateOfBirth);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    }

    function saveStudentToLocalStorage(student) {
        let students = JSON.parse(localStorage.getItem('students') || '[]');
        students.push(student);
        localStorage.setItem('students', JSON.stringify(students));
    }

    function updateStudentInLocalStorage(studentId, updatedStudent) {
        let students = JSON.parse(localStorage.getItem('students') || '[]');
        const index = students.findIndex(s => s.id === studentId || s.admissionNumber === studentId);
        if (index !== -1) {
            students[index] = updatedStudent;
            localStorage.setItem('students', JSON.stringify(students));
        } else {
            // If not found, add as new
            students.push(updatedStudent);
            localStorage.setItem('students', JSON.stringify(students));
        }
    }

    function loadStudentData() {
        const studentData = JSON.parse(localStorage.getItem('newStudentData') || '{}');
        
        if (studentData.fees) {
            if (studentData.fees.applicableFees) {
                applicableFeesSelect.value = studentData.fees.applicableFees;
            }
            if (studentData.fees.paymentDueDate) {
                paymentDueDateInput.value = studentData.fees.paymentDueDate;
            }
        }
    }
});

