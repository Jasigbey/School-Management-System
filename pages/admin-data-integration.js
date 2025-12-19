/**
 * Admin Portal Data Integration
 * Connects admin portal to shared data system
 */

// Listen for data changes
window.addEventListener('schoolsys_data_changed', function() {
    console.log('Shared data updated - refreshing admin portal...');
    // Trigger page refresh or update UI
    if (typeof refreshAdminData === 'function') {
        refreshAdminData();
    }
});

// Add student (from admin enrollment)
function addStudentToShared(studentData) {
    return SharedData.addStudent(studentData);
}

// Update student
function updateStudentInShared(studentId, updates) {
    return SharedData.updateStudent(studentId, updates);
}

// Delete student
function deleteStudentFromShared(studentId) {
    return SharedData.deleteStudent(studentId);
}

// Get all students
function getAllStudentsFromShared() {
    return SharedData.getStudents();
}

// Add teacher
function addTeacherToShared(teacherData) {
    return SharedData.addTeacher(teacherData);
}

// Update teacher
function updateTeacherInShared(teacherId, updates) {
    return SharedData.updateTeacher(teacherId, updates);
}

// Get all teachers
function getAllTeachersFromShared() {
    return SharedData.getTeachers();
}

// Add class
function addClassToShared(classData) {
    return SharedData.addClass(classData);
}

// Get all classes
function getAllClassesFromShared() {
    return SharedData.getClasses();
}

// Get all attendance
function getAllAttendanceFromShared(filters = {}) {
    return SharedData.getAttendance(filters);
}

// Get all grades
function getAllGradesFromShared(filters = {}) {
    return SharedData.getGrades(filters);
}

// Add announcement
function addAnnouncementToShared(announcementData) {
    return SharedData.addAnnouncement(announcementData);
}

// Get all announcements
function getAllAnnouncementsFromShared() {
    return SharedData.getAnnouncements();
}

// Get statistics
function getStatisticsFromShared() {
    const data = SharedData.getAllData();
    if (!data) return null;

    return {
        totalStudents: data.students.length,
        totalTeachers: data.teachers.length,
        totalClasses: data.classes.length,
        totalAttendanceRecords: (data.attendance || []).length,
        totalGrades: (data.grades || []).length,
        totalAnnouncements: (data.announcements || []).length,
        lastUpdated: data.lastUpdated
    };
}

