/**
 * Demo Data Initialization
 * Populates the shared data system with sample data for demonstration
 */

document.addEventListener('DOMContentLoaded', function() {
    // Only initialize demo data if the data store is empty
    const existingData = SharedData.getAllData();
    if (existingData && existingData.students.length > 0) {
        return; // Data already exists
    }

    // Initialize with demo data
    initializeDemoData();
});

function initializeDemoData() {
    console.log('Initializing demo data...');

    // Add demo students
    const demoStudents = [
        {
            id: 'STU-2025-001',
            name: 'Prince Mensah',
            email: 'prince.mensah@school.com',
            phone: '+1234567890',
            class: 'Basic 5A',
            address: '123 Main Street, City, State 12345',
            guardian: {
                name: 'John Mensah',
                phone: '+1234567891',
                relationship: 'Father',
                email: 'john.mensah@email.com'
            }
        },
        {
            id: 'STU-2025-002',
            name: 'Sarah Johnson',
            email: 'sarah.johnson@school.com',
            phone: '+1234567892',
            class: 'Basic 5A',
            address: '456 Oak Avenue, City, State 12345'
        },
        {
            id: 'STU-2025-003',
            name: 'Michael Brown',
            email: 'michael.brown@school.com',
            phone: '+1234567893',
            class: 'Basic 5B',
            address: '789 Pine Road, City, State 12345'
        }
    ];

    demoStudents.forEach(student => SharedData.addStudent(student));

    // Add demo teachers
    const demoTeachers = [
        {
            id: 'TCH-2025-001',
            name: 'Mr. Samuel Sarpong',
            email: 'samuel.sarpong@school.com',
            phone: '+1234567800',
            department: 'Mathematics',
            classes: ['Mathematics - Basic 5A', 'Mathematics - Basic 6B']
        },
        {
            id: 'TCH-2025-002',
            name: 'Ms. Jane Smith',
            email: 'jane.smith@school.com',
            phone: '+1234567801',
            department: 'English',
            classes: ['English - Basic 5B']
        }
    ];

    demoTeachers.forEach(teacher => SharedData.addTeacher(teacher));

    // Add demo classes
    const demoClasses = [
        {
            id: 'CLASS-001',
            name: 'Mathematics - Basic 5A',
            teacherId: 'TCH-2025-001',
            students: ['STU-2025-001', 'STU-2025-002'],
            schedule: 'Mon, Wed, Fri - 9:00 AM',
            room: 'Room 101',
            term: '1st Term 2025/2026'
        },
        {
            id: 'CLASS-002',
            name: 'English - Basic 5B',
            teacherId: 'TCH-2025-002',
            students: ['STU-2025-003'],
            schedule: 'Tue, Thu - 10:00 AM',
            room: 'Room 102',
            term: '1st Term 2025/2026'
        }
    ];

    demoClasses.forEach(classData => SharedData.addClass(classData));

    // Add demo announcements
    const demoAnnouncements = [
        {
            title: 'Staff Meeting',
            content: 'All staff members are required to attend the monthly staff meeting scheduled for tomorrow at 3:00 PM in the conference room.',
            category: 'Important',
            date: new Date().toISOString(),
            author: 'Admin'
        },
        {
            title: 'Grade Submission Deadline',
            content: 'Midterm grades for all classes must be submitted by Friday, November 29, 2025.',
            category: 'Urgent',
            date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
            author: 'Admin'
        }
    ];

    demoAnnouncements.forEach(announcement => SharedData.addAnnouncement(announcement));

    // Add demo attendance
    const today = new Date().toISOString().split('T')[0];
    const demoAttendance = [
        {
            studentId: 'STU-2025-001',
            classId: 'CLASS-001',
            teacherId: 'TCH-2025-001',
            date: today,
            status: 'Present',
            remarks: ''
        },
        {
            studentId: 'STU-2025-002',
            classId: 'CLASS-001',
            teacherId: 'TCH-2025-001',
            date: today,
            status: 'Present',
            remarks: ''
        }
    ];

    demoAttendance.forEach(attendance => SharedData.markAttendance(attendance));

    // Add demo grades
    const demoGrades = [
        {
            studentId: 'STU-2025-001',
            classId: 'CLASS-001',
            teacherId: 'TCH-2025-001',
            assignment: 85,
            midterm: 90,
            final: 88,
            total: 87.7,
            grade: 'A',
            term: '1st Term 2025/2026'
        }
    ];

    demoGrades.forEach(grade => SharedData.addGrade(grade));

    console.log('Demo data initialized successfully!');
}

