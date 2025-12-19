# Shared Data System - Portal Communication

## Overview

The Shared Data System allows the **Admin Portal**, **Student Portal**, and **Teacher Portal** to communicate and share data in real-time. All portals read from and write to a common data store, enabling seamless data synchronization.

## How It Works

### Core Components

1. **`shared-data.js`** - Main data management system
   - Centralized data storage in localStorage
   - CRUD operations for all entities
   - Real-time update events

2. **Portal Integration Files**
   - `teacher-data-integration.js` - Teacher portal integration
   - `student-data-integration.js` - Student portal integration
   - `admin-data-integration.js` - Admin portal integration

3. **`shared-data-demo.js`** - Demo data initialization

## Data Structure

The shared data system stores:
- **Students** - Student profiles and information
- **Teachers** - Teacher profiles and information
- **Classes** - Class information and student assignments
- **Attendance** - Attendance records
- **Grades** - Student grades and assessments
- **Announcements** - School announcements
- **Timetables** - Class schedules
- **Fees** - Student fee records

## Usage Examples

### In Teacher Portal

```javascript
// Include the shared data system
<script src="shared-data.js"></script>
<script src="teacher-data-integration.js"></script>

// Mark attendance (saves to shared data)
const attendanceRecords = [
    {
        studentId: 'STU-2025-001',
        classId: 'CLASS-001',
        date: '2025-11-25',
        status: 'Present',
        remarks: ''
    }
];
const result = markAttendanceToShared(attendanceRecords);

// Add grades
saveGradeToShared({
    studentId: 'STU-2025-001',
    classId: 'CLASS-001',
    assignment: 85,
    midterm: 90,
    final: 88,
    total: 87.7,
    grade: 'A',
    term: '1st Term 2025/2026'
});

// Get teacher's classes
const classes = getTeacherClassesFromShared();

// Get students in a class
const students = getClassStudentsFromShared('CLASS-001');
```

### In Student Portal

```javascript
// Include the shared data system
<script src="shared-data.js"></script>
<script src="student-data-integration.js"></script>

// Get student data
const student = getStudentDataFromShared();
console.log(student.attendanceRate); // Automatically calculated
console.log(student.gpa); // Automatically calculated

// Get attendance
const attendance = getStudentAttendanceFromShared({
    date: '2025-11-25'
});

// Get grades
const grades = getStudentGradesFromShared('1st Term 2025/2026');

// Get announcements
const announcements = getAnnouncementsFromShared();
```

### In Admin Portal

```javascript
// Include the shared data system
<script src="shared-data.js"></script>
<script src="admin-data-integration.js"></script>

// Add new student
addStudentToShared({
    id: 'STU-2025-004',
    name: 'Emily Davis',
    email: 'emily.davis@school.com',
    class: 'Basic 6A'
});

// Get all students
const allStudents = getAllStudentsFromShared();

// Add announcement
addAnnouncementToShared({
    title: 'School Holiday',
    content: 'School will be closed on...',
    category: 'General',
    author: 'Admin'
});

// Get statistics
const stats = getStatisticsFromShared();
```

## Real-Time Updates

The system uses browser storage events to detect changes across tabs/portals:

```javascript
// Listen for data changes
window.addEventListener('schoolsys_data_changed', function(event) {
    console.log('Data was updated!', event.detail);
    // Refresh your UI here
    refreshData();
});
```

## Integration Steps

### 1. Include Required Scripts

Add to your HTML pages (before your page-specific JS):

```html
<!-- For all portals -->
<script src="shared-data.js"></script>

<!-- For teacher portal -->
<script src="teacher-data-integration.js"></script>

<!-- For student portal -->
<script src="student-data-integration.js"></script>

<!-- For admin portal -->
<script src="admin-data-integration.js"></script>

<!-- Optional: Initialize demo data -->
<script src="shared-data-demo.js"></script>
```

### 2. Update Your Code

Replace localStorage operations with SharedData functions:

**Before:**
```javascript
// Old way - isolated data
const attendance = JSON.parse(localStorage.getItem('attendance') || '[]');
attendance.push(newRecord);
localStorage.setItem('attendance', JSON.stringify(attendance));
```

**After:**
```javascript
// New way - shared data
SharedData.markAttendance({
    studentId: 'STU-2025-001',
    classId: 'CLASS-001',
    date: '2025-11-25',
    status: 'Present'
});
```

### 3. Listen for Updates

Add event listeners to refresh data when it changes:

```javascript
window.addEventListener('schoolsys_data_changed', function() {
    // Reload data and update UI
    loadAttendanceData();
    renderAttendanceTable();
});
```

## Benefits

1. **Real-Time Sync** - Changes in one portal appear in others
2. **Single Source of Truth** - All data in one place
3. **Consistency** - No data duplication or conflicts
4. **Easy Integration** - Simple API for all operations
5. **Cross-Portal Communication** - Teachers mark attendance, students see it immediately

## Example Workflow

1. **Admin** creates a student → Saved to shared data
2. **Teacher** views class → Sees the new student
3. **Teacher** marks attendance → Saved to shared data
4. **Student** views attendance → Sees their attendance record
5. **Teacher** enters grades → Saved to shared data
6. **Student** views grades → Sees their grades
7. **Admin** views reports → Sees all data

## Data Flow

```
Admin Portal → Shared Data ← Teacher Portal
                    ↓
              Student Portal
```

All portals read from and write to the same shared data store.

## Notes

- Data persists in browser localStorage
- Works across tabs/windows in the same browser
- For production, consider migrating to a backend API
- Demo data initializes automatically on first load

