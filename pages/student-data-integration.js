/**
 * Student Portal Data Integration
 * Connects student portal to shared data system
 */

// Listen for data changes
window.addEventListener('schoolsys_data_changed', function() {
    console.log('Shared data updated - refreshing student portal...');
    // Trigger page refresh or update UI
    if (typeof refreshStudentData === 'function') {
        refreshStudentData();
    }
});

// Get current student ID
function getCurrentStudentId() {
    const user = JSON.parse(localStorage.getItem('schoolsys_user') || '{}');
    return user.id || null;
}

// Get student data from shared system
function getStudentDataFromShared() {
    const studentId = getCurrentStudentId();
    if (!studentId) return null;

    const student = SharedData.getStudent(studentId);
    
    // Also get related data
    if (student) {
        student.classes = SharedData.getStudentClasses(studentId);
        student.attendanceRate = SharedData.getStudentAttendanceRate(studentId);
        student.gpa = SharedData.calculateGPA(studentId);
    }

    return student;
}

// Get student attendance from shared data
function getStudentAttendanceFromShared(filters = {}) {
    const studentId = getCurrentStudentId();
    if (!studentId) return [];

    return SharedData.getAttendance({
        studentId,
        ...filters
    });
}

// Get student grades from shared data
function getStudentGradesFromShared(term = null) {
    const studentId = getCurrentStudentId();
    if (!studentId) return [];

    const filters = { studentId };
    if (term) filters.term = term;

    return SharedData.getGrades(filters);
}

// Get student fees from shared data
function getStudentFeesFromShared() {
    const studentId = getCurrentStudentId();
    if (!studentId) return [];

    return SharedData.getFees(studentId);
}

// Get student timetable
function getStudentTimetableFromShared() {
    const studentId = getCurrentStudentId();
    if (!studentId) return null;

    const student = SharedData.getStudent(studentId);
    if (!student || !student.class) return null;

    // Find timetable for student's class
    const classes = SharedData.getStudentClasses(studentId);
    if (classes.length === 0) return null;

    // Get timetable for first class (can be enhanced)
    return SharedData.getTimetable(classes[0].id);
}

// Get announcements from shared data
function getAnnouncementsFromShared() {
    return SharedData.getAnnouncements();
}

// Update student profile in shared data
function updateStudentProfileInShared(updates) {
    const studentId = getCurrentStudentId();
    if (!studentId) return false;

    return SharedData.updateStudent(studentId, updates);
}

