/**
 * Teacher Portal Data Integration
 * Connects teacher portal to shared data system
 */

// Listen for data changes
window.addEventListener('schoolsys_data_changed', function() {
    console.log('Shared data updated - refreshing teacher portal...');
    // Trigger page refresh or update UI
    if (typeof refreshTeacherData === 'function') {
        refreshTeacherData();
    }
});

// Enhanced attendance marking that saves to shared data
function markAttendanceToShared(attendanceRecords) {
    let successCount = 0;
    let failCount = 0;

    attendanceRecords.forEach(record => {
        const result = SharedData.markAttendance({
            studentId: record.studentId,
            classId: record.classId,
            teacherId: getCurrentTeacherId(),
            date: record.date,
            status: record.status,
            remarks: record.remarks || ''
        });

        if (result) {
            successCount++;
        } else {
            failCount++;
        }
    });

    return {
        success: failCount === 0,
        successCount,
        failCount
    };
}

// Enhanced grade entry that saves to shared data
function saveGradeToShared(gradeData) {
    return SharedData.addGrade({
        ...gradeData,
        teacherId: getCurrentTeacherId()
    });
}

// Update grade in shared data
function updateGradeInShared(gradeId, updates) {
    return SharedData.updateGrade(gradeId, updates);
}

// Get current teacher ID
function getCurrentTeacherId() {
    const user = JSON.parse(localStorage.getItem('schoolsys_user') || '{}');
    return user.id || null;
}

// Get teacher's classes from shared data
function getTeacherClassesFromShared() {
    const teacherId = getCurrentTeacherId();
    if (!teacherId) return [];

    return SharedData.getClassesByTeacher(teacherId);
}

// Get students in a class from shared data
function getClassStudentsFromShared(classId) {
    return SharedData.getClassStudents(classId);
}

// Get attendance for a class
function getClassAttendanceFromShared(classId, date = null) {
    const filters = { classId };
    if (date) filters.date = date;
    return SharedData.getAttendance(filters);
}

// Get grades for a class
function getClassGradesFromShared(classId) {
    return SharedData.getGrades({ classId });
}

