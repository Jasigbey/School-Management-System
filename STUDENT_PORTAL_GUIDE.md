# Student Portal - Implementation Guide

## Overview
A complete student portal has been added to the School Management System, allowing students to access their academic information, grades, attendance, fees, and more.

## Features Implemented

### 1. Student Login (`student-login.html`)
- Separate login page for students
- Uses Student ID/Registration Number for authentication
- Links to admin login page

### 2. Student Dashboard (`student-dashboard.html`)
- Personalized welcome card with student information
- Quick stats cards showing:
  - Attendance Rate
  - Average Grade/GPA
  - Enrolled Courses
  - Fee Status
- Recent announcements section
- Upcoming events calendar
- Recent attendance summary

### 3. My Profile (`student-profile.html`)
- View and edit personal information
- Guardian information display
- Profile photo placeholder
- Contact details management

### 4. My Attendance (`student-attendance.html`)
- Overall attendance statistics
- Detailed attendance records by subject
- Filter by subject and date
- Status badges (Present/Absent)

### 5. My Grades (`student-grades.html`)
- Current GPA and average grade display
- Detailed grade breakdown by subject
- Filter by term
- Assignment and exam scores

### 6. My Timetable (`student-timetable.html`)
- Weekly class schedule
- Subject, teacher, and room information
- Color-coded subjects
- Time slots displayed

### 7. My Fees (`student-fees.html`)
- Fee payment status overview
- Outstanding balance display
- Payment history table
- Receipt download buttons (ready for implementation)

### 8. My Courses (`student-courses.html`)
- Course cards with subject information
- Teacher details
- Current grades per course
- Attendance per course
- Room assignments

### 9. Announcements (`student-announcements.html`)
- School announcements feed
- Categorized announcements
- Date stamps
- Important notices

### 10. Academic Calendar (`student-calendar.html`)
- Term dates display
- Important dates and events
- Color-coded event categories
- Exam schedules

## File Structure

```
pages/
├── student-login.html
├── student-login.js
├── student-dashboard.html
├── student-profile.html
├── student-attendance.html
├── student-grades.html
├── student-timetable.html
├── student-fees.html
├── student-courses.html
├── student-announcements.html
└── student-calendar.html

css/
└── student-portal.css (shared styles for all student pages)
```

## Navigation

All student pages include:
- Consistent navigation sidebar
- Header with search, notifications, and profile
- Back button (collapses/expands sidebar)
- Logout functionality

## Authentication

- Uses localStorage for session management
- Student role checking on all pages
- Automatic redirect to login if not authenticated
- Logout clears session and redirects to login

## Design Features

- Consistent color scheme matching admin portal
- Responsive design
- Modern UI with cards and tables
- Status badges for quick information
- Interactive elements with hover effects
- Smooth transitions and animations

## Integration

- Links between admin and student login pages
- Shared common.js for functionality
- Consistent styling across both portals
- Same navigation pattern as admin portal

## Usage

1. **Student Login**: Navigate to `student-login.html`
2. **Enter Credentials**: Use Student ID and password
3. **Access Dashboard**: After login, redirected to student dashboard
4. **Navigate**: Use sidebar to access different sections
5. **Logout**: Click logout button in sidebar

## Future Enhancements

- Backend API integration
- Real-time data updates
- Payment gateway integration
- File upload/download functionality
- Email notifications
- Mobile app version

