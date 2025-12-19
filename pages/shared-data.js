/**
 * Shared Data Management System
 * Allows Admin, Student, and Teacher portals to communicate and share data
 */

// Shared Data Structure
const SharedData = {
    // Initialize shared data structure
    init: function() {
        if (!localStorage.getItem('schoolsys_data')) {
            const initialData = {
                students: [],
                teachers: [],
                classes: [],
                attendance: [],
                grades: [],
                announcements: [],
                timetables: [],
                fees: [],
                lastUpdated: new Date().toISOString()
            };
            localStorage.setItem('schoolsys_data', JSON.stringify(initialData));
        }
        this.setupStorageListener();
    },

    // Setup storage event listener for real-time updates across tabs/portals
    setupStorageListener: function() {
        window.addEventListener('storage', (e) => {
            if (e.key === 'schoolsys_data') {
                // Data was updated in another tab/portal
                this.triggerDataUpdate();
            }
        });
        
        // Also listen for custom events (for same-tab updates)
        window.addEventListener('schoolsys_data_updated', () => {
            this.triggerDataUpdate();
        });
    },

    // Trigger data update event
    triggerDataUpdate: function() {
        const event = new CustomEvent('schoolsys_data_changed', {
            detail: { timestamp: new Date().toISOString() }
        });
        window.dispatchEvent(event);
    },

    // Get all data
    getAllData: function() {
        try {
            const data = localStorage.getItem('schoolsys_data');
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error reading shared data:', error);
            return null;
        }
    },

    // Save all data
    saveAllData: function(data) {
        try {
            data.lastUpdated = new Date().toISOString();
            localStorage.setItem('schoolsys_data', JSON.stringify(data));
            // Trigger update event
            window.dispatchEvent(new CustomEvent('schoolsys_data_updated'));
            return true;
        } catch (error) {
            console.error('Error saving shared data:', error);
            return false;
        }
    },

    // ========== STUDENTS ==========
    getStudents: function() {
        const data = this.getAllData();
        return data ? data.students : [];
    },

    getStudent: function(studentId) {
        const students = this.getStudents();
        return students.find(s => s.id === studentId);
    },

    addStudent: function(student) {
        const data = this.getAllData();
        if (!data) return false;
        
        // Check if student already exists
        if (data.students.find(s => s.id === student.id)) {
            return false; // Student already exists
        }
        
        data.students.push({
            ...student,
            createdAt: new Date().toISOString()
        });
        return this.saveAllData(data);
    },

    updateStudent: function(studentId, updates) {
        const data = this.getAllData();
        if (!data) return false;
        
        const index = data.students.findIndex(s => s.id === studentId);
        if (index === -1) return false;
        
        data.students[index] = {
            ...data.students[index],
            ...updates,
            updatedAt: new Date().toISOString()
        };
        return this.saveAllData(data);
    },

    deleteStudent: function(studentId) {
        const data = this.getAllData();
        if (!data) return false;
        
        data.students = data.students.filter(s => s.id !== studentId);
        return this.saveAllData(data);
    },

    // ========== TEACHERS ==========
    getTeachers: function() {
        const data = this.getAllData();
        return data ? data.teachers : [];
    },

    getTeacher: function(teacherId) {
        const teachers = this.getTeachers();
        return teachers.find(t => t.id === teacherId);
    },

    addTeacher: function(teacher) {
        const data = this.getAllData();
        if (!data) return false;
        
        if (data.teachers.find(t => t.id === teacher.id)) {
            return false;
        }
        
        data.teachers.push({
            ...teacher,
            createdAt: new Date().toISOString()
        });
        return this.saveAllData(data);
    },

    updateTeacher: function(teacherId, updates) {
        const data = this.getAllData();
        if (!data) return false;
        
        const index = data.teachers.findIndex(t => t.id === teacherId);
        if (index === -1) return false;
        
        data.teachers[index] = {
            ...data.teachers[index],
            ...updates,
            updatedAt: new Date().toISOString()
        };
        return this.saveAllData(data);
    },

    // ========== CLASSES ==========
    getClasses: function() {
        const data = this.getAllData();
        return data ? data.classes : [];
    },

    getClass: function(classId) {
        const classes = this.getClasses();
        return classes.find(c => c.id === classId);
    },

    getClassesByTeacher: function(teacherId) {
        const classes = this.getClasses();
        return classes.filter(c => c.teacherId === teacherId);
    },

    addClass: function(classData) {
        const data = this.getAllData();
        if (!data) return false;
        
        data.classes.push({
            ...classData,
            id: classData.id || `CLASS-${Date.now()}`,
            createdAt: new Date().toISOString()
        });
        return this.saveAllData(data);
    },

    // ========== ATTENDANCE ==========
    getAttendance: function(filters = {}) {
        const data = this.getAllData();
        if (!data) return [];
        
        let attendance = data.attendance || [];
        
        // Apply filters
        if (filters.studentId) {
            attendance = attendance.filter(a => a.studentId === filters.studentId);
        }
        if (filters.classId) {
            attendance = attendance.filter(a => a.classId === filters.classId);
        }
        if (filters.date) {
            attendance = attendance.filter(a => a.date === filters.date);
        }
        if (filters.teacherId) {
            attendance = attendance.filter(a => a.teacherId === filters.teacherId);
        }
        
        return attendance;
    },

    markAttendance: function(attendanceData) {
        const data = this.getAllData();
        if (!data) return false;
        
        if (!data.attendance) {
            data.attendance = [];
        }
        
        // Check if attendance already exists for this student/class/date
        const existing = data.attendance.find(a => 
            a.studentId === attendanceData.studentId &&
            a.classId === attendanceData.classId &&
            a.date === attendanceData.date
        );
        
        if (existing) {
            // Update existing
            Object.assign(existing, attendanceData, {
                updatedAt: new Date().toISOString()
            });
        } else {
            // Add new
            data.attendance.push({
                ...attendanceData,
                id: `ATT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                createdAt: new Date().toISOString()
            });
        }
        
        return this.saveAllData(data);
    },

    // ========== GRADES ==========
    getGrades: function(filters = {}) {
        const data = this.getAllData();
        if (!data) return [];
        
        let grades = data.grades || [];
        
        if (filters.studentId) {
            grades = grades.filter(g => g.studentId === filters.studentId);
        }
        if (filters.classId) {
            grades = grades.filter(g => g.classId === filters.classId);
        }
        if (filters.term) {
            grades = grades.filter(g => g.term === filters.term);
        }
        
        return grades;
    },

    addGrade: function(gradeData) {
        const data = this.getAllData();
        if (!data) return false;
        
        if (!data.grades) {
            data.grades = [];
        }
        
        data.grades.push({
            ...gradeData,
            id: `GRADE-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            createdAt: new Date().toISOString()
        });
        
        return this.saveAllData(data);
    },

    updateGrade: function(gradeId, updates) {
        const data = this.getAllData();
        if (!data) return false;
        
        const index = (data.grades || []).findIndex(g => g.id === gradeId);
        if (index === -1) return false;
        
        data.grades[index] = {
            ...data.grades[index],
            ...updates,
            updatedAt: new Date().toISOString()
        };
        return this.saveAllData(data);
    },

    // ========== ANNOUNCEMENTS ==========
    getAnnouncements: function() {
        const data = this.getAllData();
        return data ? (data.announcements || []) : [];
    },

    addAnnouncement: function(announcement) {
        const data = this.getAllData();
        if (!data) return false;
        
        if (!data.announcements) {
            data.announcements = [];
        }
        
        data.announcements.unshift({
            ...announcement,
            id: `ANN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            createdAt: new Date().toISOString()
        });
        
        return this.saveAllData(data);
    },

    // ========== TIMETABLES ==========
    getTimetable: function(classId) {
        const data = this.getAllData();
        if (!data) return null;
        
        return (data.timetables || []).find(t => t.classId === classId);
    },

    saveTimetable: function(timetableData) {
        const data = this.getAllData();
        if (!data) return false;
        
        if (!data.timetables) {
            data.timetables = [];
        }
        
        const existing = data.timetables.findIndex(t => t.classId === timetableData.classId);
        if (existing !== -1) {
            data.timetables[existing] = timetableData;
        } else {
            data.timetables.push(timetableData);
        }
        
        return this.saveAllData(data);
    },

    // ========== FEES ==========
    getFees: function(studentId) {
        const data = this.getAllData();
        if (!data) return [];
        
        return (data.fees || []).filter(f => f.studentId === studentId);
    },

    addFee: function(feeData) {
        const data = this.getAllData();
        if (!data) return false;
        
        if (!data.fees) {
            data.fees = [];
        }
        
        data.fees.push({
            ...feeData,
            id: `FEE-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            createdAt: new Date().toISOString()
        });
        
        return this.saveAllData(data);
    },

    updateFee: function(feeId, updates) {
        const data = this.getAllData();
        if (!data) return false;
        
        const index = (data.fees || []).findIndex(f => f.id === feeId);
        if (index === -1) return false;
        
        data.fees[index] = {
            ...data.fees[index],
            ...updates,
            updatedAt: new Date().toISOString()
        };
        return this.saveAllData(data);
    },

    // ========== UTILITY FUNCTIONS ==========
    
    // Get student's classes
    getStudentClasses: function(studentId) {
        const classes = this.getClasses();
        return classes.filter(c => c.students && c.students.includes(studentId));
    },

    // Get class students
    getClassStudents: function(classId) {
        const classData = this.getClass(classId);
        if (!classData || !classData.students) return [];
        
        const students = this.getStudents();
        return students.filter(s => classData.students.includes(s.id));
    },

    // Calculate student attendance rate
    getStudentAttendanceRate: function(studentId, classId = null) {
        const attendance = this.getAttendance({ studentId });
        const filtered = classId ? attendance.filter(a => a.classId === classId) : attendance;
        
        if (filtered.length === 0) return 0;
        
        const present = filtered.filter(a => a.status === 'Present' || a.status === 'present').length;
        return Math.round((present / filtered.length) * 100);
    },

    // Calculate student GPA
    calculateGPA: function(studentId, term = null) {
        const grades = this.getGrades({ studentId, term });
        if (grades.length === 0) return 0;
        
        const totalPoints = grades.reduce((sum, grade) => {
            const score = grade.total || grade.final || 0;
            // Convert to GPA (assuming 100-point scale)
            let gpaPoints = 0;
            if (score >= 90) gpaPoints = 4.0;
            else if (score >= 80) gpaPoints = 3.0;
            else if (score >= 70) gpaPoints = 2.0;
            else if (score >= 60) gpaPoints = 1.0;
            return sum + gpaPoints;
        }, 0);
        
        return (totalPoints / grades.length).toFixed(2);
    }
};

// Initialize on load
if (typeof window !== 'undefined') {
    SharedData.init();
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SharedData;
}

