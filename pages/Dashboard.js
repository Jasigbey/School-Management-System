// Dashboard functionality
document.addEventListener('DOMContentLoaded', () => {
    // Initialize SharedData if available
    if (typeof SharedData !== 'undefined') {
        SharedData.init();
    }
    
    // Update current date/time
    updateCurrentDateTime();
    
    // Load and display attendance statistics
    loadAttendanceStatistics();
    
    // Listen for attendance data updates
    if (typeof SharedData !== 'undefined') {
        window.addEventListener('schoolsys_data_changed', () => {
            loadAttendanceStatistics();
        });
    }
    
    // Refresh attendance stats every minute
    setInterval(loadAttendanceStatistics, 60000);
});

// Update current date and time display
function updateCurrentDateTime() {
    const dateTimeElement = document.getElementById('current-date-time');
    if (dateTimeElement) {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        dateTimeElement.textContent = now.toLocaleDateString('en-US', options);
    }
}

// Load and calculate attendance statistics
function loadAttendanceStatistics() {
    if (typeof SharedData === 'undefined') {
        console.warn('SharedData not available');
        return;
    }
    
    // Get all classes and attendance records
    const classes = SharedData.getClasses() || [];
    const allAttendance = SharedData.getAttendance() || [];
    
    // Calculate today's attendance
    calculateTodayAttendance(classes, allAttendance);
    
    // Calculate this week's attendance
    calculateWeekAttendance(classes, allAttendance);
    
    // Calculate this month's attendance
    calculateMonthAttendance(classes, allAttendance);
}

// Calculate today's attendance statistics
function calculateTodayAttendance(classes, allAttendance) {
    const today = new Date();
    const todayStr = formatDate(today);
    
    // Get unique classes that have attendance today
    const todayAttendance = allAttendance.filter(a => a.date === todayStr);
    const classesWithAttendance = new Set(todayAttendance.map(a => a.classId));
    const classesWithAttendanceCount = classesWithAttendance.size;
    const totalClasses = classes.length;
    
    // Calculate percentage
    const percentage = totalClasses > 0 
        ? Math.round((classesWithAttendanceCount / totalClasses) * 100) 
        : 0;
    
    // Update UI
    const percentageEl = document.getElementById('today-percentage');
    const classesEl = document.getElementById('today-classes');
    const dateEl = document.getElementById('today-date');
    
    if (percentageEl) {
        percentageEl.textContent = `${percentage}%`;
    }
    if (classesEl) {
        classesEl.textContent = `${classesWithAttendanceCount}/${totalClasses} classes`;
    }
    if (dateEl) {
        dateEl.textContent = formatDateDisplay(today);
    }
}

// Calculate this week's attendance statistics
function calculateWeekAttendance(classes, allAttendance) {
    const today = new Date();
    const startOfWeek = getStartOfWeek(today);
    const endOfWeek = getEndOfWeek(today);
    
    // Get all weekdays in the week (Monday to Friday)
    const weekdays = getWeekdaysInRange(startOfWeek, endOfWeek);
    
    // Calculate expected attendance sessions (classes × weekdays)
    const totalClasses = classes.length;
    const expectedSessions = totalClasses * weekdays.length;
    
    // Get actual attendance records for this week
    const weekAttendance = allAttendance.filter(a => {
        if (!a.date) return false;
        const recordDate = new Date(a.date + 'T00:00:00');
        const start = new Date(startOfWeek);
        start.setHours(0, 0, 0, 0);
        const end = new Date(endOfWeek);
        end.setHours(23, 59, 59, 999);
        return recordDate >= start && recordDate <= end;
    });
    
    // Count unique class-date combinations (each represents a session)
    const uniqueSessions = new Set(
        weekAttendance.map(a => `${a.classId}-${a.date}`)
    );
    const actualSessions = uniqueSessions.size;
    
    // Calculate percentage
    const percentage = expectedSessions > 0 
        ? Math.round((actualSessions / expectedSessions) * 100) 
        : 0;
    
    // Update UI
    const percentageEl = document.getElementById('week-percentage');
    const expectedEl = document.getElementById('week-expected');
    const dateRangeEl = document.getElementById('week-date-range');
    
    if (percentageEl) {
        percentageEl.textContent = `${percentage}%`;
    }
    if (expectedEl) {
        expectedEl.textContent = `${actualSessions}/${expectedSessions} expected`;
    }
    if (dateRangeEl) {
        dateRangeEl.textContent = `${formatDateDisplay(startOfWeek)} - ${formatDateDisplay(endOfWeek)}`;
    }
}

// Calculate this month's attendance statistics
function calculateMonthAttendance(classes, allAttendance) {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    
    // Get all weekdays in the month (Monday to Friday)
    const weekdays = getWeekdaysInRange(startOfMonth, endOfMonth);
    
    // Calculate expected attendance sessions (classes × weekdays)
    const totalClasses = classes.length;
    const expectedSessions = totalClasses * weekdays.length;
    
    // Get actual attendance records for this month
    const monthAttendance = allAttendance.filter(a => {
        if (!a.date) return false;
        const recordDate = new Date(a.date + 'T00:00:00');
        const start = new Date(startOfMonth);
        start.setHours(0, 0, 0, 0);
        const end = new Date(endOfMonth);
        end.setHours(23, 59, 59, 999);
        return recordDate >= start && recordDate <= end;
    });
    
    // Count unique class-date combinations (each represents a session)
    const uniqueSessions = new Set(
        monthAttendance.map(a => `${a.classId}-${a.date}`)
    );
    const actualSessions = uniqueSessions.size;
    
    // Calculate percentage
    const percentage = expectedSessions > 0 
        ? Math.round((actualSessions / expectedSessions) * 100) 
        : 0;
    
    // Update UI
    const percentageEl = document.getElementById('month-percentage');
    const expectedEl = document.getElementById('month-expected');
    const monthNameEl = document.getElementById('month-name');
    
    if (percentageEl) {
        percentageEl.textContent = `${percentage}%`;
    }
    if (expectedEl) {
        expectedEl.textContent = `${actualSessions}/${expectedSessions} expected`;
    }
    if (monthNameEl) {
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                           'July', 'August', 'September', 'October', 'November', 'December'];
        monthNameEl.textContent = `${monthNames[today.getMonth()]} ${today.getFullYear()}`;
    }
}

// Helper function to format date as YYYY-MM-DD
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Helper function to format date for display (e.g., "Nov 25, 2025")
function formatDateDisplay(date) {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Get start of week (Monday)
function getStartOfWeek(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
    return new Date(d.setDate(diff));
}

// Get end of week (Friday)
function getEndOfWeek(date) {
    const start = getStartOfWeek(date);
    const end = new Date(start);
    end.setDate(start.getDate() + 4); // Friday is 4 days after Monday
    return end;
}

// Get all weekdays (Monday-Friday) in a date range
function getWeekdaysInRange(startDate, endDate) {
    const weekdays = [];
    const current = new Date(startDate);
    
    while (current <= endDate) {
        const dayOfWeek = current.getDay();
        // Monday = 1, Friday = 5, Sunday = 0
        if (dayOfWeek >= 1 && dayOfWeek <= 5) {
            weekdays.push(new Date(current));
        }
        current.setDate(current.getDate() + 1);
    }
    
    return weekdays;
}

