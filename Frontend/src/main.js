const root = document.querySelector("#root");
const tokenKey = "taskmate.accessToken";

// Translations dictionary (English & Arabic)
const i18n = {
  en: {
    appName: "TaskMate",
    tagline: "Student Task Manager",
    heroTitle: "Organize your semester.<br><i>Never miss a deadline.</i>",
    heroDesc: "Assignments, courses, exams, study schedules, and Pomodoro — all in one calm student workspace.",
    heroFeatures: "✓ Course management with progress & grade tracking<br>✓ Subtasks with automatic completion<br>✓ Month, Week & Day Calendar with lecture schedules<br>✓ Focus Pomodoro Timer & Weekly Goals",
    signIn: "Sign In",
    createAccount: "Create Account",
    welcomeBack: "Welcome back",
    enterCredentials: "Enter your credentials to access your study plan.",
    startPlanning: "Start planning your academic journey in seconds.",
    fullName: "Full Name",
    email: "Email Address",
    password: "Password",
    continueWithGoogle: "Continue with Google",
    orDivider: "or",
    googleAuthFailed: "Google sign-in failed. Please try again.",
    googleEmailUnverified: "Your Google account must have a verified email address.",
    googleNotConfigured: "Google Sign-In is not configured on the server yet.",
    verifyEmail: "Verify your email",
    verifyDesc: "Enter the six-digit code sent to your email to activate your account.",
    verifyBtn: "Verify & Start Studying",
    resendCode: "Resend Code",
    backToRegister: "Back to Registration",
    dashboard: "Dashboard",
    myTasks: "My Tasks",
    courses: "Courses",
    calendar: "Calendar",
    schedule: "Weekly Schedule",
    pomodoro: "Pomodoro Focus",
    settings: "Settings",
    profile: "Profile & Settings",
    signOut: "Sign Out",
    addTask: "Add Task",
    searchPlaceholder: "Search tasks, courses, notes...",
    totalTasks: "Total Tasks",
    completedTasks: "Completed Tasks",
    incompletedTasks: "Incomplete Tasks",
    overdueTasks: "Overdue Tasks",
    todayTasks: "Today's Tasks",
    thisWeekTasks: "This Week",
    overallCompletion: "Overall Completion",
    incompleteByPriority: "Incomplete Tasks by Priority",
    weeklyActivity: "Weekly Activity",
    weeklyActivityDesc: "Tasks completed during past 7 days",
    emailReminders: "Email Deadline Reminders",
    emailRemindersDesc: "Email me at the reminder time selected on each task. Tasks with no reminder stay silent.",
    remindBefore: "Remind me",
    sendEmailNow: "Send Reminder Email Now",
    emailRemindersSaved: "Email reminder preferences saved.",
    emailSentSuccess: "Reminder email sent",
    emailNoDueTasks: "No upcoming or overdue tasks to remind right now.",
    smtpNotConfiguredNote: "SMTP is not configured in appsettings.json yet — emails are logged in the server console (Dev Mode).",
    highPriority: "High Priority",
    mediumPriority: "Medium Priority",
    lowPriority: "Low Priority",
    weeklyGoal: "Weekly Goal",
    weeklyGoalDesc: "Tasks you complete this week count toward this goal.",
    setWeeklyGoal: "Set Weekly Goal",
    targetTasks: "Target Tasks",
    saveGoal: "Save Goal",
    coursesOverview: "Courses Overview",
    coursesOverviewDesc: "Track progress, tasks, and grades for each course.",
    tasksShort: "tasks",
    percentComplete: "complete",
    addCourse: "Add Course",
    editCourse: "Edit Course",
    editTask: "Edit Task",
    editScheduleItem: "Edit Class / Section",
    editGoal: "Edit Weekly Goal",
    courseName: "Course Name",
    courseCode: "Course Code",
    courseColor: "Color",
    instructorName: "Instructor Name (Optional)",
    deleteCourseConfirm: "Are you sure you want to delete this course?",
    deleteTaskConfirm: "Are you sure you want to delete this task?",
    deleteScheduleConfirm: "Are you sure you want to delete this schedule item?",
    subtasks: "Subtasks",
    addSubtask: "Add Subtask",
    subtaskPlaceholder: "New subtask title...",
    draftSubtasks: "Subtasks to create",
    attachmentUrl: "Attachment Link (e.g. Google Drive, OneDrive)",
    openAttachment: "Open Attachment",
    expectedGrade: "Expected Grade",
    actualGrade: "Actual Grade",
    gradesSummary: "Grades Summary",
    overallAverage: "Average Grade",
    gradedCount: "Graded Items",
    reminder: "Reminder",
    reminder15Min: "15 Minutes Before",
    reminder30Min: "30 Minutes Before",
    reminder1Hour: "1 Hour Before",
    reminder2Hours: "2 Hours Before",
    reminder1Day: "1 Day Before",
    reminder2Days: "2 Days Before",
    reminderCustom: "Custom Date & Time",
    noReminder: "No Reminder",
    noCourseOption: "None (General Task)",
    newTaskSubtitle: "Add an assignment, exam, or study item to your semester schedule.",
    editTaskSubtitle: "Update details, deadlines, status, or breakdown subtasks.",
    dueTimeOptional: "Deadline Time (Optional)",
    startDateOptional: "Start Date (Optional)",
    taskTitlePlaceholder: "e.g. Complete Chemistry Lab Report",
    taskDescPlaceholder: "Add instructions, lecture references, or notes...",
    attachmentUrlPlaceholder: "https://drive.google.com/... or OneDrive link",
    attachmentFile: "File Attachment (PDF or Image)",
    uploadPdfOrImage: "Upload PDF or Image (max 10 MB)",
    removeFile: "Remove file",
    viewAttachment: "Open File",
    estimatedTime: "Estimated Study Time",
    noEstimate: "No estimate",
    dailyWorkload: "Today's Load",
    weeklyWorkload: "This Week's Load",
    planMyDay: "Plan My Day",
    smartPlanTitle: "Smart Daily Study Plan",
    smartPlanDesc: "Your pending tasks ordered by deadline urgency, priority, and estimated study time.",
    startFocus: "Start Focus",
    noTasksToPlan: "All caught up! You have no pending tasks to schedule.",
    exams: "Exam Mode",
    examMode: "Exam Mode",
    examModeDesc: "Track upcoming exams, readiness percentage, and suggested daily study steps.",
    readiness: "Readiness",
    suggestedPlan: "Suggested Study Plan",
    noExamsYet: "No upcoming exams yet. Add a task with category 'Exam' to track it here.",
    addExam: "Add Exam",
    achievements: "Achievements & Streak",
    studyStreak: "Study Streak",
    daysStreak: "day streak",
    badgesEarned: "Badges",
    enableNotifications: "Enable Browser Alerts",
    notificationsOn: "Browser Alerts Active",
    notificationsBlocked: "Notifications Blocked in Browser",
    notifyDesc: "Receive desktop/browser alerts for Pomodoro timers and upcoming deadlines even in another tab.",
    deadlineSection: "Deadline & Schedule",
    subtasksChecklist: "Checklist / Steps",
    remindersList: "Upcoming & Due Reminders",
    noReminders: "No active reminders right now.",
    dueNow: "DUE NOW",
    overdue: "OVERDUE",
    prevWeek: "Previous Week",
    nextWeek: "Next Week",
    currentWeek: "This Week",
    tasksDue: "Tasks Due",
    noTasksDue: "No tasks due on this day.",
    dueTime: "Due Time",
    requiredField: "This field is required.",
    invalidEmail: "Please enter a valid email address.",
    passwordMinLength: "Password must be at least 6 characters.",
    fillRequiredFields: "Please check the highlighted fields above.",
    pomodoroTimer: "Pomodoro Study Timer",
    pomodoroDesc: "Set your own focus and break times — the timer stays with you while you study.",
    start: "Start",
    pause: "Pause",
    reset: "Reset",
    skip: "Skip",
    workTime: "Study Focus",
    breakTime: "Break Time",
    longBreakTime: "Long Break",
    selectTaskForPomo: "Select Task to log focus:",
    logSession: "Log Session to Task",
    noneTask: "No task",
    presetClassic: "Classic 25 / 5",
    presetDeep: "Deep 50 / 10",
    presetSprint: "Sprint 15 / 5",
    customTimes: "Your times",
    workMinutes: "Focus (min)",
    breakMinutes: "Break (min)",
    longBreakMinutes: "Long break (min)",
    applyTimes: "Use these times",
    pomoSessions: "Focus rounds this cycle",
    pomoToastWorkDone: "Focus session done. Time for a break.",
    pomoToastBreakDone: "Break is over. Ready for the next focus session?",
    pomoToastLongBreak: "Four rounds done. Take a longer break.",
    monthView: "Month",
    weekView: "Week",
    dayView: "Day",
    today: "Today",
    allStatuses: "All Statuses",
    allCourses: "All Courses",
    sortBy: "Sort by",
    sortDueDate: "Due Date",
    sortCreatedAt: "Created Date",
    sortPriority: "Priority",
    sortCourse: "Course",
    sortStatus: "Status",
    filterAll: "All",
    filterToday: "Today",
    filterWeek: "This Week",
    filterWeekGoal: "Weekly goal",
    filterOverdue: "Overdue",
    filterCompleted: "Completed",
    filterNoDate: "No Date",
    saveTask: "Save Task",
    cancel: "Cancel",
    taskTitle: "Task Title",
    notes: "Notes & Instructions",
    startDate: "Start Date",
    dueDate: "Deadline (Due Date)",
    priority: "Priority",
    status: "Status",
    category: "Category",
    accountSettings: "Account Settings",
    saveChanges: "Save Changes",
    changePassword: "Change Password",
    currentPassword: "Current Password",
    newPassword: "New Password",
    confirmNewPassword: "Confirm New Password",
    updatePassword: "Update Password",
    language: "Language",
    arabic: "العربية (Arabic)",
    english: "English",
    theme: "Appearance Theme",
    lightMode: "Light Mode",
    darkMode: "Dark Mode",
    scheduleTitle: "Class / Section Title",
    dayOfWeek: "Day of the Week",
    startTime: "Start Time",
    endTime: "End Time",
    locationOrLink: "Location or Online Meeting Link",
    addScheduleItem: "Add Class / Section",
    noTasksFound: "No tasks found matching your filter.",
    noCoursesFound: "No courses yet. Add a course to start organizing your semester.",
    noScheduleFound: "No classes scheduled yet.",
    profileUpdated: "Profile updated successfully!",
    passwordUpdated: "Password updated successfully!",
    invalidDateRange: "Start date cannot be after due date.",
    invalidTimeRange: "Start time must be before end time.",
    invalidUrl: "Attachment link must start with http:// or https://",
    sessionLogged: "Pomodoro session recorded successfully!",
    studentStatus: "Active Student",
    enrolledCoursesCount: "Courses Enrolled",
    weeklyLecturesCount: "Weekly Classes",
    academicGpa: "Grade Average",
    noGradesYet: "No grades recorded yet",
    gradedItemsCount: "graded items",
    studyFocusRounds: "Focus Sessions",
    pomoPreferencesTitle: "Study Timer Preferences",
    pomoPreferencesDesc: "Customize your focus sessions and break intervals.",
    workDurationLabel: "Focus Duration",
    shortBreakLabel: "Short Break",
    longBreakLabel: "Long Break",
    minutesAbbr: "min",
    appearanceAndLanguage: "Appearance & Language",
    activeCoursesTitle: "Enrolled Semester Courses",
    activeCoursesDesc: "Your registered courses for this academic term.",
    savedSuccessfully: "Settings saved successfully!",
    studyTimeLogged: "focus minutes logged",
    semesterProgress: "Semester Progress",
    personalInfoTitle: "Personal Information",
    personalInfoDesc: "Update your name and primary email address.",
    securityTitle: "Account Security",
    securityDesc: "Manage and update your account password."
  },
  ar: {
    appName: "تاسك ميت",
    tagline: "مدير مهام الطلاب الأكاديمي",
    heroTitle: "نظّم فصلك الدراسي.<br><i>ولا تفوّت أي موعد تسليم.</i>",
    heroDesc: "الواجبات، المواد، الامتحانات، الجدول الأسبوعي، ومؤقت بومودورو — كل ما تحتاجه في مساحة هادئة ومركزة.",
    heroFeatures: "✓ إدارة المواد الدراسية مع تتبع التقدم والدرجات<br>✓ مهام فرعية وحساب تلقائي لنسبة الإنجاز<br>✓ تقويم متكامل (شهري، أسبوعي، يومي) مع مواعيد المحاضرات<br>✓ مؤقت بومودورو للمذاكرة وأهداف أسبوعية",
    signIn: "تسجيل الدخول",
    createAccount: "إنشاء حساب جديد",
    welcomeBack: "مرحباً بعودتك",
    enterCredentials: "أدخل بياناتك للوصول إلى خطتك الدراسية.",
    startPlanning: "ابدأ تنظيم موادك الأكاديمية خلال ثوانٍ.",
    fullName: "الاسم الكامل",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    continueWithGoogle: "المتابعة باستخدام Google",
    orDivider: "أو",
    googleAuthFailed: "تعذر تسجيل الدخول عبر Google. يرجى المحاولة مرة أخرى.",
    googleEmailUnverified: "يجب أن يكون البريد الإلكتروني في حساب Google مفعّلاً.",
    googleNotConfigured: "تسجيل الدخول عبر Google غير مُعد على السيرفر بعد.",
    verifyEmail: "تأكيد البريد الإلكتروني",
    verifyDesc: "أدخل الرمز المكون من 6 أرقام المرسل إلى بريدك لتفعيل حسابك.",
    verifyBtn: "تأكيد وبدء الدراسة",
    resendCode: "إعادة إرسال الرمز",
    backToRegister: "العودة للتسجيل",
    dashboard: "لوحة التحكم",
    myTasks: "مهامي",
    courses: "المواد الدراسية",
    calendar: "التقويم الدراسي",
    schedule: "الجدول الأسبوعي",
    pomodoro: "مؤقت بومودورو",
    settings: "الإعدادات",
    profile: "الملف الشخصي والإعدادات",
    signOut: "تسجيل الخروج",
    addTask: "إضافة مهمة",
    searchPlaceholder: "ابحث في المهام، المواد، الملاحظات...",
    totalTasks: "إجمالي المهام",
    completedTasks: "المهام المكتملة",
    incompletedTasks: "المهام المتبقية",
    overdueTasks: "المهام المتأخرة",
    todayTasks: "مهام اليوم",
    thisWeekTasks: "مهام هذا الأسبوع",
    overallCompletion: "نسبة الإنجاز العامة",
    incompleteByPriority: "المهام المتبقية حسب الأولوية",
    weeklyActivity: "النشاط الأسبوعي",
    weeklyActivityDesc: "المهام المكتملة خلال آخر 7 أيام",
    emailReminders: "تذكيرات المهام عبر البريد الإلكتروني",
    emailRemindersDesc: "استلام بريد في وقت التذكير المحدد لكل مهمة. لن تصلك رسالة للمهام بدون تذكير.",
    remindBefore: "التذكير قبل الموعد بـ",
    sendEmailNow: "إرسال تذكير بالبريد الآن",
    emailRemindersSaved: "تم حفظ إعدادات التذكير بالبريد.",
    emailSentSuccess: "تم إرسال البريد التذكيري",
    emailNoDueTasks: "لا توجد مهام قريبة أو متأخرة لإرسال تذكير بها حالياً.",
    smtpNotConfiguredNote: "إعدادات SMTP غير مفعلة في appsettings.json بعد — يتم تسجيل الرسائل في الـ Console (وضع التطوير).",
    highPriority: "أولوية عالية",
    mediumPriority: "أولوية متوسطة",
    lowPriority: "أولوية منخفضة",
    weeklyGoal: "الهدف الأسبوعي",
    weeklyGoalDesc: "المهام التي تنجزها هذا الأسبوع تُحتسب في هذا الهدف.",
    setWeeklyGoal: "تحديد الهدف الأسبوعي",
    targetTasks: "عدد المهام المستهدفة",
    saveGoal: "حفظ الهدف",
    coursesOverview: "نظرة عامة على المواد",
    coursesOverviewDesc: "تابع تقدم المهام والدرجات في كل مادة.",
    tasksShort: "مهام",
    percentComplete: "مكتمل",
    addCourse: "إضافة مادة",
    editCourse: "تعديل المادة",
    editTask: "تعديل المهمة",
    editScheduleItem: "تعديل موعد المحاضرة",
    editGoal: "تعديل الهدف الأسبوعي",
    courseName: "اسم المادة",
    courseCode: "كود المادة",
    courseColor: "لون المادة",
    instructorName: "اسم المدرس (اختياري)",
    deleteCourseConfirm: "هل أنت متأكد من حذف هذه المادة؟",
    deleteTaskConfirm: "هل أنت متأكد من حذف هذه المهمة؟",
    deleteScheduleConfirm: "هل أنت متأكد من حذف هذا الموعد؟",
    subtasks: "المهام الفرعية",
    addSubtask: "إضافة مهمة فرعية",
    subtaskPlaceholder: "عنوان المهمة الفرعية...",
    draftSubtasks: "المهام الفرعية المطلوب إنشاؤها",
    attachmentUrl: "رابط المرفق (Google Drive, OneDrive...)",
    openAttachment: "فتح المرفق",
    expectedGrade: "الدرجة المتوقعة",
    actualGrade: "الدرجة الفعلية",
    gradesSummary: "ملخص الدرجات",
    overallAverage: "متوسط الدرجات",
    gradedCount: "المهام المقيمة",
    reminder: "التذكير",
    reminder15Min: "قبل بـ 15 دقيقة",
    reminder30Min: "قبل بنصف ساعة",
    reminder1Hour: "قبل بساعة",
    reminder2Hours: "قبل بساعتين",
    reminder1Day: "قبل بيوم",
    reminder2Days: "قبل بيومين",
    reminderCustom: "وقت وتاريخ مخصص",
    noReminder: "بدون تذكير",
    noCourseOption: "بدون مادة (مهمة عامة)",
    newTaskSubtitle: "أضف واجباً، امتحاناً، أو مهمة دراسية إلى جدولك الأكاديمي.",
    editTaskSubtitle: "تحديث تفاصيل المهمة، الموعد، الحالة، أو المهام الفرعية.",
    dueTimeOptional: "وقت النهاية (اختياري)",
    startDateOptional: "تاريخ البدء (اختياري)",
    taskTitlePlaceholder: "مثال: تسليم تقرير معمل الكيمياء",
    taskDescPlaceholder: "أضف تعليمات التسليم، صفحات المرجع، أو ملاحظاتك...",
    attachmentUrlPlaceholder: "https://drive.google.com/... أو رابط OneDrive",
    attachmentFile: "ملف مرفق (PDF أو صورة)",
    uploadPdfOrImage: "ارفع ملف PDF أو صورة (بحد أقصى 10 ميجا)",
    removeFile: "حذف الملف",
    viewAttachment: "عرض الملف",
    estimatedTime: "الوقت المتوقع للمهمة",
    noEstimate: "بدون تحديد",
    dailyWorkload: "حمل اليوم",
    weeklyWorkload: "حمل الأسبوع",
    planMyDay: "رتّب يومي",
    smartPlanTitle: "خطة المذاكرة الذكية لليوم",
    smartPlanDesc: "ترتيب مهامك المتبقية حسب قرب الموعد، الأولوية، والوقت المتوقع.",
    startFocus: "ابدأ التركيز",
    noTasksToPlan: "عاش! معندكش مهام متبقية لترتيبها دلوقتي.",
    exams: "وضع الامتحانات",
    examMode: "وضع الامتحانات",
    examModeDesc: "تابع امتحاناتك القادمة، نسبة الجاهزية لكل مادة، وخطة المذاكرة المقترحة.",
    readiness: "نسبة الجاهزية",
    suggestedPlan: "خطة المذاكرة المقترحة",
    noExamsYet: "مفيش امتحانات مضافة حالياً. أضف مهمة بتصنيف 'امتحان' لمتابعتها هنا.",
    addExam: "إضافة امتحان",
    achievements: "الإنجازات والاستمرارية",
    studyStreak: "سلسلة المذاكرة",
    daysStreak: "أيام متتالية",
    badgesEarned: "الأوسمة",
    enableNotifications: "تفعيل تنبيهات المتصفح",
    notificationsOn: "تنبيهات المتصفح مفعّلة",
    notificationsBlocked: "التنبيهات محظورة من المتصفح",
    notifyDesc: "استقبل تنبيهات حقيقية لانتهاء بومودورو ومواعيد المهام حتى لو فاتح Tab تانية.",
    deadlineSection: "الموعد والجدول",
    subtasksChecklist: "قائمة الخطوات الفرعية",
    remindersList: "التنبيهات والتذكيرات",
    noReminders: "لا توجد تذكيرات مستحقة حالياً.",
    dueNow: "مستحق الآن",
    overdue: "متأخرة",
    prevWeek: "الأسبوع السابق",
    nextWeek: "الأسبوع التالي",
    currentWeek: "هذا الأسبوع",
    tasksDue: "مهام مستحقة",
    noTasksDue: "لا توجد مهام مستحقة في هذا اليوم.",
    dueTime: "وقت التسليم",
    requiredField: "هذا الحقل مطلوب.",
    invalidEmail: "يرجى كتابة بريد إلكتروني صحيح.",
    passwordMinLength: "كلمة المرور يجب ألا تقل عن 6 أحرف.",
    fillRequiredFields: "يرجى التحقق من الحقول المحددة أعلاه.",
    pomodoroTimer: "مؤقت بومودورو للمذاكرة",
    pomodoroDesc: "ظبط وقت التركيز والاستراحة زي ما تحب — والمؤقت يفضل معاك وأنت بتذاكر.",
    start: "بدء",
    pause: "إيقاف مؤقت",
    reset: "إعادة ضبط",
    skip: "تخطي",
    workTime: "جلسة تركيز ومذاكرة",
    breakTime: "وقت الاستراحة",
    longBreakTime: "استراحة طويلة",
    selectTaskForPomo: "اختر المهمة لربط الجلسة بها:",
    logSession: "تسجيل الجلسة في المهمة",
    noneTask: "بدون مهمة",
    presetClassic: "كلاسيك 25 / 5",
    presetDeep: "تركيز عميق 50 / 10",
    presetSprint: "سريع 15 / 5",
    customTimes: "أوقاتك أنت",
    workMinutes: "التركيز (دقيقة)",
    breakMinutes: "الاستراحة (دقيقة)",
    longBreakMinutes: "استراحة طويلة (دقيقة)",
    applyTimes: "استخدم الأوقات دي",
    pomoSessions: "جلسات التركيز في الدورة دي",
    pomoToastWorkDone: "خلصت جلسة التركيز. وقت الاستراحة.",
    pomoToastBreakDone: "الاستراحة خلصت. جاهز لجلسة تركيز جديدة؟",
    pomoToastLongBreak: "خلصت أربع جلسات. خد استراحة أطول.",
    monthView: "شهري",
    weekView: "أسبوعي",
    dayView: "يومي",
    today: "اليوم",
    allStatuses: "جميع الحالات",
    allCourses: "جميع المواد",
    sortBy: "ترتيب حسب",
    sortDueDate: "تاريخ التسليم",
    sortCreatedAt: "تاريخ الإنشاء",
    sortPriority: "الأولوية",
    sortCourse: "المادة",
    sortStatus: "الحالة",
    filterAll: "الكل",
    filterToday: "اليوم",
    filterWeek: "هذا الأسبوع",
    filterWeekGoal: "هدف الأسبوع",
    filterOverdue: "المتأخرة",
    filterCompleted: "المكتملة",
    filterNoDate: "بدون تاريخ",
    saveTask: "حفظ المهمة",
    cancel: "إلغاء",
    taskTitle: "عنوان المهمة",
    notes: "ملاحظات وتعليمات",
    startDate: "تاريخ البدء",
    dueDate: "الموعد النهائي (تاريخ التسليم)",
    priority: "الأولوية",
    status: "الحالة",
    category: "التصنيف",
    accountSettings: "إعدادات الحساب",
    saveChanges: "حفظ التعديلات",
    changePassword: "تغيير كلمة المرور",
    currentPassword: "كلمة المرور الحالية",
    newPassword: "كلمة المرور الجديدة",
    confirmNewPassword: "تأكيد كلمة المرور الجديدة",
    updatePassword: "تحديث كلمة المرور",
    language: "اللغة",
    arabic: "العربية (Arabic)",
    english: "English",
    theme: "المظهر",
    lightMode: "الوضع الفاتح",
    darkMode: "الوضع الداكن",
    scheduleTitle: "عنوان المحاضرة أو السكشن",
    dayOfWeek: "اليوم",
    startTime: "وقت البداية",
    endTime: "وقت النهاية",
    locationOrLink: "المكان أو رابط المحاضرة الإلكتروني",
    addScheduleItem: "إضافة موعد للمحاضرة",
    noTasksFound: "لم يتم العثور على مهام مطابقة للفلتر.",
    noCoursesFound: "لا توجد مواد مضافة بعد. أضف مادة لبدء تنظيم فصلك الدراسي.",
    noScheduleFound: "لا توجد محاضرات في الجدول الأسبوعي.",
    profileUpdated: "تم تحديث الملف الشخصي بنجاح!",
    passwordUpdated: "تم تحديث كلمة المرور بنجاح!",
    invalidDateRange: "تاريخ البدء لا يمكن أن يكون بعد تاريخ التسليم.",
    invalidTimeRange: "وقت البداية يجب أن يكون قبل وقت النهاية.",
    invalidUrl: "رابط المرفق يجب أن يبدأ بـ http:// أو https://",
    sessionLogged: "تم تسجيل جلسة المذاكرة بنجاح!",
    studentStatus: "طالب أكاديمي نشط",
    enrolledCoursesCount: "مواد مسجلة",
    weeklyLecturesCount: "محاضرات أسبوعية",
    academicGpa: "متوسط الدرجات",
    noGradesYet: "لا توجد درجات مرصودة بعد",
    gradedItemsCount: "مهام مقيمة",
    studyFocusRounds: "جلسات التركيز والمذاكرة",
    pomoPreferencesTitle: "تفضيلات مؤقت المذاكرة (بومودورو)",
    pomoPreferencesDesc: "خصّص مدة جلسات التركيز وفترات الاستراحة بما يناسب جدولك.",
    workDurationLabel: "مدة جلسة التركيز",
    shortBreakLabel: "الاستراحة القصيرة",
    longBreakLabel: "الاستراحة الطويلة",
    minutesAbbr: "دقيقة",
    appearanceAndLanguage: "المظهر واللغة",
    activeCoursesTitle: "المواد الدراسية المسجلة",
    activeCoursesDesc: "مقرراتك الدراسية النشطة في هذا الفصل الدراسي.",
    savedSuccessfully: "تم حفظ الإعدادات بنجاح!",
    studyTimeLogged: "دقيقة مذاكرة مسجلة",
    semesterProgress: "إنجاز مهام الفصل",
    personalInfoTitle: "المعلومات الشخصية",
    personalInfoDesc: "تحديث اسمك وبريدك الإلكتروني الأساسي.",
    securityTitle: "أمان الحساب وكلمة المرور",
    securityDesc: "تغيير وتحديث كلمة المرور الخاصة بحسابك."
  }
};

const daysOfWeekNames = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  ar: ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"]
};

const statusLabels = {
  en: { ToDo: "Pending", InProgress: "In progress", Completed: "Completed" },
  ar: { ToDo: "قيد الانتظار", InProgress: "قيد التنفيذ", Completed: "مكتملة" }
};

const priorityLabels = {
  en: { Low: "Low", Medium: "Medium", High: "High" },
  ar: { Low: "منخفضة", Medium: "متوسطة", High: "عالية" }
};

const categoryLabels = {
  en: { Assignment: "Assignment", Exam: "Exam", Project: "Project", Personal: "Personal" },
  ar: { Assignment: "واجب دراسي", Exam: "امتحان", Project: "مشروع", Personal: "شخصي" }
};

function readPomoPrefs() {
  try {
    const raw = JSON.parse(localStorage.getItem("taskmate.pomo") || "{}");
    const clamp = (value, min, max, fallback) => {
      const n = Number(value);
      return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : fallback;
    };
    return {
      workMinutes: clamp(raw.workMinutes, 1, 180, 25),
      breakMinutes: clamp(raw.breakMinutes, 1, 60, 5),
      longBreakMinutes: clamp(raw.longBreakMinutes, 1, 60, 15)
    };
  } catch {
    return { workMinutes: 25, breakMinutes: 5, longBreakMinutes: 15 };
  }
}

const state = {
  user: null,
  tasks: [],
  courses: [],
  schedule: [],
  reminders: [],
  dashboardData: null,
  view: "dashboard",
  search: "",
  filterStatus: "",
  filterCourse: "",
  filterView: "all",
  sortBy: "dueDate",
  sortOrder: "asc",
  calendarDate: new Date(),
  calendarMode: "month",
  scheduleDate: new Date(),
  lang: localStorage.getItem("taskmate.lang") || "en",
  theme: localStorage.getItem("taskmate.theme") || "light",
  showRemindersMenu: false,
  notificationSoundEnabled: localStorage.getItem("taskmate.reminderSound") !== "off",
  pomodoro: (() => {
    const prefs = readPomoPrefs();
    return {
      ...prefs,
      remaining: prefs.workMinutes * 60,
      isRunning: false,
      mode: "work",
      selectedTaskId: "",
      intervalId: null,
      completedFocus: 0,
      endsAt: null
    };
  })()
};

const t = (key) => i18n[state.lang]?.[key] || i18n.en[key] || key;
const uiLang = () => (state.lang === "ar" ? "ar" : "en");
const getToken = () => sessionStorage.getItem(tokenKey);
const clearToken = () => sessionStorage.removeItem(tokenKey);
const today = () => dateKey(new Date());
const browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
const completionDay = task => task.completedAtUtc ? dateKey(new Date(task.completedAtUtc)) : "";
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const dayIndex = (value) => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const asNum = Number(value);
  if (value !== "" && value != null && Number.isFinite(asNum) && String(value).trim() === String(asNum)) return asNum;
  return DAY_NAMES.findIndex(name => name.toLowerCase() === String(value).toLowerCase());
};
const toDateKey = (value) => {
  if (!value) return "";
  if (typeof value === "string") return value.slice(0, 10);
  return String(value).slice(0, 10);
};
const taskFallsOnDate = (task, date) => {
  const start = toDateKey(task.startDate);
  const due = toDateKey(task.dueDate);
  if (start && due) return date >= start && date <= due;
  return due === date || start === date;
};
const priorityClass = (priority) => String(priority || "medium").toLowerCase();
const esc = (value) => String(value ?? "").replace(/[&<>'\"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
const svgIcon = (path, extra = "") =>
  `<svg class="tm-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${extra ? " " + extra : ""}>${path}</svg>`;

const icon = (name) => {
  const icons = {
    spark: svgIcon('<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/>'),
    dashboard: svgIcon('<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>'),
    tasks: svgIcon('<path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'),
    courses: svgIcon('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/>'),
    calendar: svgIcon('<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>'),
    schedule: svgIcon('<path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><circle cx="16" cy="16" r="6"/><path d="M16 14v2l1 1"/>'),
    pomodoro: svgIcon('<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>'),
    exams: svgIcon('<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'),
    paperclip: svgIcon('<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'),
    flame: svgIcon('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),
    award: svgIcon('<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>'),
    wand: svgIcon('<path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8 19 13"/><path d="M15 9h.01"/><path d="M17.8 6.2 19 5"/><path d="m3 21 9-9"/><path d="M12.2 6.2 11 5"/>'),
    clock: svgIcon('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
    settings: svgIcon('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'),
    profile: svgIcon('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
    logout: svgIcon('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>'),
    moon: svgIcon('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
    sun: svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'),
    plus: svgIcon('<path d="M5 12h14"/><path d="M12 5v14"/>'),
    edit: svgIcon('<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>'),
    trash: svgIcon('<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>'),
    search: svgIcon('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
    bell: svgIcon('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>'),
    check: svgIcon('<polyline points="20 6 9 17 4 12"/>'),
    link: svgIcon('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),
    play: svgIcon('<polygon points="6 3 20 12 6 21 6 3" fill="currentColor"/>'),
    pause: svgIcon('<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>'),
    reset: svgIcon('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>'),
    target: svgIcon('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="2"/>'),
    globe: svgIcon('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'),
    chart: svgIcon('<line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/>'),
    star: svgIcon('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'),
    mapPin: svgIcon('<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'),
    building: svgIcon('<line x1="2" x2="22" y1="22" y2="22"/><line x1="4" x2="4" y1="10" y2="10"/><line x1="20" x2="20" y1="10" y2="10"/><path d="m2 10 10-6 10 6"/><line x1="8" x2="8" y1="10" y2="18"/><line x1="12" x2="12" y1="10" y2="18"/><line x1="16" x2="16" y1="10" y2="18"/>'),
    alert: svgIcon('<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>'),
    arrowUp: svgIcon('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>'),
    arrowDown: svgIcon('<path d="m19 12-7 7-7-7"/><path d="M12 5v14"/>')
  };
  return icons[name] || "";
};

const formatTime = (timeStr) => {
  if (!timeStr) return "";
  const parts = String(timeStr).split(":");
  if (parts.length < 2) return timeStr;
  const h = Number(parts[0]);
  const m = parts[1];
  if (state.lang === "ar") {
    return `${parts[0]}:${m}`;
  }
  const ampm = h >= 12 ? "PM" : "AM";
  const displayH = h % 12 || 12;
  return `${displayH}:${m} ${ampm}`;
};

const dateLabel = (date) => {
  if (!date) return "";
  try {
    return new Intl.DateTimeFormat(state.lang === "ar" ? "ar-EG" : "en-US", { month: "short", day: "numeric" }).format(new Date(`${date}T12:00:00`));
  } catch {
    return date;
  }
};

const taskDates = (task) => {
  const timeSuffix = task.dueTime ? ` (${formatTime(task.dueTime)})` : "";
  if (task.startDate && task.dueDate) return `${dateLabel(task.startDate)} → ${dateLabel(task.dueDate)}${timeSuffix}`;
  if (task.dueDate) return `${t("dueDate")}: ${dateLabel(task.dueDate)}${timeSuffix}`;
  if (task.startDate) return `${t("startDate")}: ${dateLabel(task.startDate)}`;
  return t("filterNoDate");
};

// Form validation helpers
function clearFormErrors(form) {
  if (!form) return;
  form.querySelectorAll(".has-error").forEach(el => el.classList.remove("has-error"));
  form.querySelectorAll(".is-invalid").forEach(el => el.classList.remove("is-invalid"));
  form.querySelectorAll(".tm-field-error").forEach(el => el.remove());
  const banner = form.querySelector(".tm-alert.error") || form.parentElement?.querySelector(".tm-alert.error");
  if (banner) {
    banner.textContent = "";
    banner.hidden = true;
  }
}

function setFieldError(input, message) {
  if (!input) return;
  input.classList.add("is-invalid");
  const group = input.closest(".tm-form-group") || input.parentElement;
  if (group) {
    group.classList.add("has-error");
    let errEl = group.querySelector(".tm-field-error");
    if (!errEl) {
      errEl = document.createElement("span");
      errEl.className = "tm-field-error";
      group.appendChild(errEl);
    }
    errEl.textContent = `⚠ ${message}`;
  }
}

function bindLiveValidation(form) {
  if (!form) return;
  form.querySelectorAll("input, select, textarea").forEach(input => {
    const clear = () => {
      input.classList.remove("is-invalid");
      const group = input.closest(".tm-form-group") || input.parentElement;
      if (group) {
        group.classList.remove("has-error");
        group.querySelector(".tm-field-error")?.remove();
      }
    };
    input.addEventListener("input", clear);
    input.addEventListener("change", clear);
  });
}

function showFormError(form, error, bannerEl) {
  clearFormErrors(form);
  let handledField = false;
  if (error.body?.errors && typeof error.body.errors === "object") {
    for (const [key, msgs] of Object.entries(error.body.errors)) {
      const fieldName = key.charAt(0).toLowerCase() + key.slice(1);
      const input = form.querySelector(`[name="${key}"]`) || form.querySelector(`[name="${fieldName}"]`);
      if (input) {
        setFieldError(input, Array.isArray(msgs) ? msgs.join(" ") : String(msgs));
        handledField = true;
      }
    }
  }
  if (bannerEl) {
    if (!handledField || error.body?.detail || error.body?.title) {
      bannerEl.textContent = error.message;
      bannerEl.hidden = false;
    }
  }
}

async function api(path, options = {}) {
  const { token = getToken(), ...fetchOptions } = options;
  const headers = new Headers(fetchOptions.headers || {});
  headers.set("X-TaskMate-TimeZone", browserZone);
  if (fetchOptions.body !== undefined && !(fetchOptions.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  if (token) headers.set("Authorization", `Bearer ${token}`);
  let response;
  try {
    response = await fetch(path, { ...fetchOptions, headers });
  } catch {
    throw new Error(state.lang === "ar" ? "تعذر الاتصال بـ TaskMate. تأكد من تشغيل السيرفر." : "Can't connect to TaskMate. Make sure the backend is running.");
  }
  if (response.status === 204) return null;
  const body = (response.headers.get("content-type") || "").includes("json") ? await response.json() : null;
  if (!response.ok) {
    const message = Object.values(body?.errors || {}).flat().join(" ") || body?.message || body?.detail || body?.title || (state.lang === "ar" ? "حدث خطأ ما. يرجى المحاولة مرة أخرى." : "Something went wrong. Please try again.");
    const err = new Error(response.status === 429
      ? (state.lang === "ar" ? "طلبات كثيرة. حاول مرة أخرى بعد دقيقة." : "Too many requests. Try again in a minute.")
      : message);
    err.status = response.status;
    err.body = body;
    throw err;
  }
  return body;
}

function showMessage(message, type = "error") {
  const el = document.querySelector("#tm-message");
  if (!el) return;
  el.className = `tm-alert ${type}`;
  el.textContent = message;
  el.hidden = false;
}

function updateThemeAndLang() {
  document.documentElement.dataset.theme = state.theme;
  document.documentElement.setAttribute("dir", state.lang === "ar" ? "rtl" : "ltr");
  document.documentElement.setAttribute("lang", state.lang);
}

// -------------------------------------------------------------
// Browser Notifications, Countdown, Workload & Achievements
// -------------------------------------------------------------
function notificationStatus() {
  if (typeof Notification === "undefined") return "unsupported";
  return Notification.permission;
}

async function requestBrowserNotifications() {
  if (typeof Notification === "undefined") {
    showToast(state.lang === "ar" ? "المتصفح لا يدعم التنبيهات." : "Browser does not support notifications.", "error");
    return false;
  }
  const perm = await Notification.requestPermission();
  if (perm === "granted") {
    sendBrowserNotification("TaskMate", state.lang === "ar" ? "تم تفعيل تنبيهات المتصفح بنجاح!" : "Browser alerts are now active!", "tm-notify-test");
    renderCurrent();
    return true;
  }
  renderCurrent();
  return false;
}

function sendBrowserNotification(title, body, tag = undefined) {
  if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
  try {
    const n = new Notification(title, {
      body,
      tag,
      renotify: true
    });
    n.onclick = () => {
      window.focus();
      n.close();
    };
  } catch {
    // Ignore notification errors in restricted contexts.
  }
}

let reminderWatcherId = null;
function startReminderWatcher() {
  if (reminderWatcherId) return;
  const check = () => {
    if (!state.user || typeof Notification === "undefined" || Notification.permission !== "granted") return;
    const now = Date.now();
    let fired = {};
    try { fired = JSON.parse(localStorage.getItem("taskmate.firedAlerts") || "{}"); } catch { fired = {}; }

    for (const task of state.tasks) {
      if (task.status === "Completed" || !task.dueDate) continue;
      const dueTs = getTaskDueTimestamp(task);
      if (!dueTs) continue;
      const reminder = state.reminders.find(item => item.taskId === task.id);
      if (!reminder) continue;
      const alertAt = Date.parse(reminder.reminderDateTime);
      const key = `${task.id}:${task.dueDate}:${task.dueTime || ""}:${alertAt}`;
      if (now >= alertAt && now <= dueTs + 15 * 60 * 1000 && !fired[key]) {
        fired[key] = now;
        const cd = formatDeadlineCountdown(task);
        sendBrowserNotification(
          state.lang === "ar" ? `تذكير مهمة: ${task.title}` : `Task Reminder: ${task.title}`,
          cd ? cd.text : (state.lang === "ar" ? "اقترب موعد تسليم المهمة" : "Deadline is approaching"),
          `task-${task.id}`
        );
      }
    }
    try { localStorage.setItem("taskmate.firedAlerts", JSON.stringify(fired)); } catch {}
  };
  check();
  reminderWatcherId = setInterval(check, 30000);
}

function getTaskDueTimestamp(task) {
  if (!task?.dueDate) return null;
  const timePart = task.dueTime ? String(task.dueTime).slice(0, 8) : "23:59:59";
  const dt = new Date(`${task.dueDate}T${timePart}`);
  return Number.isNaN(dt.getTime()) ? null : dt.getTime();
}

function isTaskOverdue(task) {
  if (!task?.dueDate || task.status === "Completed") return false;
  const dueTs = getTaskDueTimestamp(task);
  return dueTs !== null ? dueTs < Date.now() : task.dueDate < today();
}

function formatDeadlineCountdown(task) {
  if (!task?.dueDate || task.status === "Completed") return null;
  const dueTs = getTaskDueTimestamp(task);
  if (!dueTs) return null;
  const diffMs = dueTs - Date.now();
  const isAr = state.lang === "ar";
  const absMins = Math.floor(Math.abs(diffMs) / 60000);
  const days = Math.floor(absMins / (60 * 24));
  const hours = Math.floor((absMins % (60 * 24)) / 60);
  const mins = absMins % 60;

  let spanText = "";
  if (days > 0) {
    spanText = isAr ? `${days} يوم${hours > 0 ? ` و${hours} س` : ""}` : `${days}d ${hours > 0 ? `${hours}h` : ""}`.trim();
  } else if (hours > 0) {
    spanText = isAr ? `${hours} س${mins > 0 ? ` و${mins} د` : ""}` : `${hours}h ${mins > 0 ? `${mins}m` : ""}`.trim();
  } else {
    spanText = isAr ? `${Math.max(1, mins)} دقيقة` : `${Math.max(1, mins)}m`;
  }

  if (diffMs < 0) {
    return {
      text: isAr ? `متأخرة ${spanText}` : `Overdue ${spanText}`,
      tier: "overdue",
      diffMs
    };
  }
  const hoursLeft = diffMs / 3600000;
  const tier = hoursLeft <= 12 ? "urgent" : hoursLeft <= 48 ? "soon" : "calm";
  return {
    text: isAr ? `باقي ${spanText}` : `${spanText} left`,
    tier,
    diffMs
  };
}

function formatDurationLabel(minutes) {
  if (!minutes || minutes <= 0) return "";
  const isAr = state.lang === "ar";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0 && m > 0) return isAr ? `${h} س ${m} د` : `${h}h ${m}m`;
  if (h > 0) return isAr ? `${h} ساعة` : `${h}h`;
  return isAr ? `${m} دقيقة` : `${m}m`;
}

function computeWorkloadStats() {
  const todayStr = today();
  const nowDate = new Date(`${todayStr}T00:00:00`);
  const weekEnd = new Date(nowDate);
  weekEnd.setDate(weekEnd.getDate() + 7);
  const weekEndStr = dateKey(weekEnd);

  let todayMinutes = 0;
  let weekMinutes = 0;

  for (const task of state.tasks) {
    if (task.status === "Completed") continue;
    const est = task.EstimatedMinutes ?? task.estimatedMinutes ?? 0;
    if (!est) continue;
    if (!task.dueDate || task.dueDate <= todayStr) {
      todayMinutes += est;
    }
    if (!task.dueDate || task.dueDate <= weekEndStr) {
      weekMinutes += est;
    }
  }
  return { todayMinutes, weekMinutes };
}

function computeAchievements() {
  const completedTasks = state.tasks.filter(t => t.status === "Completed");
  const totalPomoMinutes = state.tasks.reduce((sum, t) => sum + (t.pomodoroMinutesSpent || 0), 0);
  const totalPomoSessions = state.tasks.reduce((sum, t) => sum + (t.pomodoroSessionsCount || 0), 0);

  const activeDays = new Set();
  for (const t of completedTasks) {
    const d = completionDay(t);
    if (d) activeDays.add(d);
  }
  let streakDays = 0;
  const cursor = new Date(`${today()}T00:00:00`);
  if (!activeDays.has(today())) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (activeDays.has(dateKey(cursor))) {
    streakDays += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  const coursesDone = state.courses.filter(c => {
    const cTasks = state.tasks.filter(t => t.courseId === c.id);
    return cTasks.length > 0 && cTasks.every(t => t.status === "Completed");
  }).length;

  const isAr = state.lang === "ar";
  const badges = [
    {
      id: "first-step",
      unlocked: completedTasks.length >= 1,
      title: isAr ? "البداية القوية" : "First Step",
      desc: isAr ? "إكمال أول مهمة" : "Complete 1 task"
    },
    {
      id: "five-done",
      unlocked: completedTasks.length >= 5,
      title: isAr ? "منجز نشيط" : "Task Sprinter",
      desc: isAr ? "إكمال 5 مهام" : "Complete 5 tasks"
    },
    {
      id: "streak-3",
      unlocked: streakDays >= 3,
      title: isAr ? "استمرارية 3 أيام" : "3-Day Streak",
      desc: isAr ? "مذاكرة 3 أيام متتالية" : "3 consecutive active days"
    },
    {
      id: "pomo-pro",
      unlocked: totalPomoSessions >= 4 || totalPomoMinutes >= 60,
      title: isAr ? "تركيز عميق" : "Deep Focus",
      desc: isAr ? "60 دقيقة بومودورو" : "60+ Pomodoro minutes"
    },
    {
      id: "course-master",
      unlocked: coursesDone >= 1,
      title: isAr ? "بطل المادة" : "Course Finisher",
      desc: isAr ? "إنهاء كل مهام مادة" : "Finish all tasks in a course"
    }
  ];

  return { streakDays, completedCount: completedTasks.length, totalPomoMinutes, badges };
}

async function openTaskAttachment(taskId, fileName) {
  try {
    const token = getToken();
    const res = await fetch(`/api/tasks/${taskId}/attachment`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    });
    if (!res.ok) throw new Error(state.lang === "ar" ? "تعذر فتح الملف." : "Could not open file.");
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank", "noopener");
    if (!win) {
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName || "attachment";
      a.click();
    }
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (err) {
    showToast(err.message, "error");
  }
}

// -------------------------------------------------------------
// Authentication Views
// -------------------------------------------------------------
function authView(register = false, initialError = "") {
  updateThemeAndLang();
  root.innerHTML = `
    <div class="tm-auth-container">
      <section class="tm-auth-hero">
        <div class="tm-auth-hero-brand">
          <div class="tm-brand-icon">${icon("spark")}</div>
          <span>taskmate.</span>
        </div>
        <div class="tm-auth-hero-body">
          <div class="tm-auth-hero-pill">${t("tagline")}</div>
          <h1 class="tm-auth-hero-title">${t("heroTitle")}</h1>
          <p class="tm-auth-hero-desc">${t("heroDesc")}</p>
          <div class="tm-auth-hero-features">${t("heroFeatures")}</div>
        </div>
        <div class="tm-auth-hero-footer">© ${new Date().getFullYear()} TaskMate</div>
      </section>
      <section class="tm-auth-form-side">
        <div class="tm-auth-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span class="tm-auth-subtitle">${t("appName")}</span>
            <button id="toggle-lang-auth" class="tm-btn-secondary" style="padding:4px 10px; font-size:0.8rem; display:inline-flex; align-items:center; gap:6px;">
              ${icon("globe")} <span>${state.lang === "ar" ? "English" : "العربية"}</span>
            </button>
          </div>
          <div class="tm-auth-card-header">
            <h2 class="tm-auth-title">${register ? t("createAccount") : t("welcomeBack")}</h2>
            <p class="tm-auth-lead">${register ? t("startPlanning") : t("enterCredentials")}</p>
          </div>
          <div class="tm-auth-switch">
            <button class="tm-auth-switch-btn ${!register ? "active" : ""}" data-auth="login">${t("signIn")}</button>
            <button class="tm-auth-switch-btn ${register ? "active" : ""}" data-auth="register">${t("createAccount")}</button>
          </div>
          <div id="tm-message" class="tm-alert error" hidden></div>
          <button type="button" id="google-auth-btn" class="tm-btn-google">
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            <span>${t("continueWithGoogle")}</span>
          </button>
          <div class="tm-auth-divider"><span>${t("orDivider")}</span></div>
          <form id="auth-form" class="tm-auth-form">
            ${register ? `
              <div class="tm-form-group">
                <label>${t("fullName")}</label>
                <input name="name" required minlength="2" maxlength="80" placeholder="${state.lang === "ar" ? "مثال: سارة أحمد" : "e.g. Sara Ahmed"}">
              </div>` : ""}
            <div class="tm-form-group">
              <label>${t("email")}</label>
              <input name="email" type="email" required value="${esc(localStorage.getItem("taskmate.lastEmail") || "")}" placeholder="you@example.com">
            </div>
            <div class="tm-form-group">
              <label>${t("password")}</label>
              <input name="password" type="password" required minlength="${register ? 6 : 1}" placeholder="${register ? t("passwordMinLength") : "••••••••"}">
            </div>
            ${register ? "" : `<button type="button" id="forgot-password" class="tm-reset-link">${state.lang === "ar" ? "نسيت كلمة المرور؟" : "Forgot password?"}</button>`}
          <button class="tm-btn-primary tm-auth-submit-btn" type="submit">${register ? t("createAccount") : t("signIn") + " →"}</button>
          </form>
        </div>
      </section>
    </div>
  `;

  root.querySelector("#toggle-lang-auth").onclick = () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    localStorage.setItem("taskmate.lang", state.lang);
    authView(register);
  };

  root.querySelectorAll("[data-auth]").forEach(button => button.onclick = () => authView(button.dataset.auth === "register"));

  const msgBox = root.querySelector("#tm-message");
  if (initialError && msgBox) {
    msgBox.textContent = initialError;
    msgBox.hidden = false;
  }

  root.querySelector("#forgot-password")?.addEventListener("click", () =>
    recoveryView(null, root.querySelector('#auth-form [name="email"]').value));
  const googleBtn = root.querySelector("#google-auth-btn");
  if (googleBtn) {
    googleBtn.onclick = () => {
      googleBtn.disabled = true;
      const returnUrl = encodeURIComponent(window.location.pathname || "/");
      window.location.assign(`/api/auth/google-login?returnUrl=${returnUrl}`);
    };
  }

  const authForm = root.querySelector("#auth-form");
  bindLiveValidation(authForm);

  authForm.onsubmit = async event => {
    event.preventDefault();
    clearFormErrors(authForm);
    const button = event.submitter;
    const values = Object.fromEntries(new FormData(event.currentTarget));

    let hasClientErr = false;
    if (register && (!values.name || values.name.trim().length < 2)) {
      setFieldError(authForm.querySelector("[name='name']"), t("requiredField"));
      hasClientErr = true;
    }
    if (!values.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      setFieldError(authForm.querySelector("[name='email']"), t("invalidEmail"));
      hasClientErr = true;
    }
    if (!values.password || (register && values.password.length < 6)) {
      setFieldError(authForm.querySelector("[name='password']"), register ? t("passwordMinLength") : t("requiredField"));
      hasClientErr = true;
    }
    if (hasClientErr) return;

    button.disabled = true;
    try {
      const data = await api(`/api/auth/${register ? "register" : "login"}`, {
        method: "POST",
        body: JSON.stringify(values),
        token: null
      });
      localStorage.setItem("taskmate.lastEmail", values.email);
      if (register && !data.accessToken) return verificationView(data.email || values.email, data.message);
      sessionStorage.setItem(tokenKey, data.accessToken);
      state.user = data.user;
      await loadData();
    } catch (error) {
      showFormError(authForm, error, root.querySelector("#tm-message"));
      button.disabled = false;
    }
  };
}

function verificationView(email, message) {
  updateThemeAndLang();
  root.innerHTML = `
    <div class="tm-auth-container">
      <section class="tm-auth-hero">
        <div class="tm-auth-hero-brand">
          <div class="tm-brand-icon">${icon("spark")}</div>
          <span>taskmate.</span>
        </div>
        <div class="tm-auth-hero-body">
          <div class="tm-auth-hero-pill">${t("verifyEmail")}</div>
          <h1 class="tm-auth-hero-title">${t("verifyEmail")}</h1>
          <p class="tm-auth-hero-desc">${t("verifyDesc")}</p>
        </div>
      </section>
      <section class="tm-auth-form-side">
        <div class="tm-auth-card">
          <div class="tm-auth-card-header">
            <h2 class="tm-auth-title">${t("verifyEmail")}</h2>
            <p class="tm-auth-lead">${esc(state.lang === "ar" ? t("verifyDesc") : message || t("verifyDesc"))}<br><strong>${esc(email)}</strong></p>
          </div>
          <div id="tm-message" class="tm-alert error" hidden></div>
          <form id="verification-form" class="tm-auth-form">
            <div class="tm-form-group">
              <label>${state.lang === "ar" ? "رمز التحقق" : "Verification code"}</label>
              <input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required placeholder="123456">
            </div>
            <button class="tm-btn-primary tm-auth-submit-btn" type="submit">${t("verifyBtn")}</button>
            <button class="tm-btn-secondary" type="button" id="resend-code">${t("resendCode")}</button>
            <button class="tm-btn-secondary" type="button" id="back-to-register">${t("backToRegister")}</button>
          </form>
        </div>
      </section>
    </div>
  `;

  root.querySelector("#back-to-register").onclick = () => authView(true);
  const resendButton = root.querySelector("#resend-code");
  resendButton.onclick = async () => {
    resendButton.disabled = true;
    try {
      const data = await api("/api/auth/resend-verification", { method: "POST", body: JSON.stringify({ email }), token: null });
      if (resendButton.isConnected) showMessage(state.lang === "ar" ? "تم إرسال رمز تحقق جديد." : data.message, "success");
    } catch (error) {
      if (resendButton.isConnected) showMessage(error.message);
    } finally {
      resendButton.disabled = false;
    }
  };

  const vForm = root.querySelector("#verification-form");
  bindLiveValidation(vForm);

  vForm.onsubmit = async event => {
    event.preventDefault();
    clearFormErrors(vForm);
    const button = event.submitter;
    const code = new FormData(event.currentTarget).get("code").trim();
    if (code.length !== 6) {
      setFieldError(vForm.querySelector("[name='code']"), state.lang === "ar" ? "أدخل رمزاً صحيحاً من ٦ أرقام." : "Please enter a valid 6-digit code.");
      return;
    }
    button.disabled = true;
    try {
      const data = await api("/api/auth/verify-email", { method: "POST", body: JSON.stringify({ email, code }), token: null });
      sessionStorage.setItem(tokenKey, data.accessToken);
      state.user = data.user;
      await loadData();
    } catch (error) {
      showMessage(error.message);
      button.disabled = false;
    }
  };
}

// -------------------------------------------------------------
// Password recovery
// -------------------------------------------------------------
function recoveryView(reset = null, email = "") {
  updateThemeAndLang();
  const ar = state.lang === "ar";
  const heading = reset ? (ar ? "تعيين كلمة مرور جديدة" : "Choose a new password")
                        : (ar ? "استعادة كلمة المرور" : "Reset your password");
  root.innerHTML = `
    <div class="tm-auth-container">
      <section class="tm-auth-hero">
        <div class="tm-auth-hero-brand"><div class="tm-brand-icon">${icon("spark")}</div>taskmate.</div>
        <div class="tm-auth-hero-body"><h1 class="tm-auth-hero-title">${heading}</h1></div>
      </section>
      <section class="tm-auth-form-side"><div class="tm-auth-card">
        <h2 class="tm-auth-title">${heading}</h2>
        <p class="tm-auth-lead">${reset
          ? (ar ? "استخدم ٦ أحرف على الأقل." : "Use at least 6 characters.")
          : (ar ? "أدخل بريدك الإلكتروني لاستلام رابط صالح لمدة ٣٠ دقيقة." : "Enter your email for a link valid for 30 minutes.")}</p>
        <div role="status" id="tm-message" class="tm-alert" hidden></div>
        <form id="recovery-form" class="tm-auth-form">
          ${reset ? `<div class="tm-form-group"><label for="new-pass">${ar ? "كلمة المرور الجديدة" : "New password"}</label>
            <input id="new-pass" type="password" name="newPassword" autocomplete="new-password" minlength="6" maxlength="128" required></div>
            <div class="tm-form-group"><label for="confirm-pass">${ar ? "تأكيد كلمة المرور" : "Confirm password"}</label>
            <input id="confirm-pass" type="password" name="confirm" autocomplete="new-password" required></div>`
          : `<div class="tm-form-group"><label for="reset-email">${t("email")}</label>
            <input id="reset-email" name="email" type="email" value="${esc(email)}" autocomplete="email" maxlength="254" required></div>`}
          <button class="tm-btn-primary tm-auth-submit-btn" type="submit">${reset
            ? (ar ? "حفظ كلمة المرور" : "Save password") : (ar ? "إرسال رابط الاستعادة" : "Send reset link")}</button>
        </form>
        <button type="button" id="back-to-login" class="tm-btn-secondary">${ar ? "العودة لتسجيل الدخول" : "Back to sign in"}</button>
      </div></section>
    </div>`;
  root.querySelector("#back-to-login").onclick = () => authView();
  const form = root.querySelector("#recovery-form");
  const submit = form.querySelector("[type=submit]");
  form.onsubmit = async event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    if (reset && values.newPassword !== values.confirm)
      return showMessage(ar ? "كلمتا المرور غير متطابقتين." : "Passwords do not match.");
    submit.disabled = true;
    try {
      const payload = reset ? { ...reset, newPassword: values.newPassword } : { email: values.email.trim() };
      await api(reset ? "/api/auth/reset-password" : "/api/auth/forgot-password",
        { method: "POST", token: null, body: JSON.stringify(payload) });
      if (!form.isConnected) return;
      if (reset) {
        clearToken();
        state.user = null;
        authView();
        showMessage(ar ? "تم تغيير كلمة المرور. سجّل الدخول من جديد." : "Password changed. Please sign in again.", "success");
      } else {
        showMessage(ar ? "إذا كان الحساب مؤهلاً فستصلك رسالة برابط الاستعادة." : "If the account is eligible, a reset link will be sent.", "success");
      }
    } catch (err) {
      if (form.isConnected) showMessage(reset && err.status === 400
        ? (ar ? "الرابط غير صالح أو منتهي الصلاحية. اطلب رابطاً جديداً." : "This link is invalid or expired. Request a new link.") : err.message);
    } finally {
      submit.disabled = false;
    }
  };
}

// Keep the existing local filters, calendars and planner working across API pages.
async function loadAllTasks(token) {
  const first = await api("/api/tasks?pageSize=100", { token });
  const tasks = new Map(first.items.map(item => [item.id, item]));
  for (let page = 2; page <= first.totalPages; page++) {
    if (token !== getToken()) break;
    const next = await api(`/api/tasks?pageSize=100&page=${page}`, { token });
    for (const item of next.items) tasks.set(item.id, item);
  }
  return [...tasks.values()];
}

async function loadEmailPreferences(token) {
  const path = "/api/reminders/email-preferences";
  const pref = await api(path, { token });
  if (pref.timeZoneId === browserZone || token !== getToken()) return pref;
  return api(path, { token, method: "PUT", body: JSON.stringify({
    enabled: pref.enabled, hoursBeforeDue: pref.hoursBeforeDue, timeZoneId: browserZone
  }) });
}

let loadSequence = 0;
async function loadData() {
  const token = getToken();
  if (!token) return authView();
  const sequence = ++loadSequence;
  const loading = document.createElement("div");
  loading.className = "tm-load-status";
  loading.setAttribute("role", "status");
  loading.textContent = state.lang === "ar" ? "جارٍ تحميل البيانات…" : "Loading your workspace…";
  document.body.append(loading);
  try {
    const [user, tasksRes, coursesRes, scheduleRes, remindersRes, dashRes, preferences] = await Promise.all([
      api("/api/auth/me"),
      loadAllTasks(token),
      api("/api/courses"),
      api("/api/schedule"),
      api("/api/reminders"),
      api(`/api/dashboard?today=${today()}`),
      loadEmailPreferences(token).catch(() => null)
    ]);
    if (sequence !== loadSequence || token !== getToken()) return;
    state.emailPreferences = preferences;
    state.user = user;
    state.tasks = tasksRes;
    state.courses = coursesRes || [];
    state.schedule = scheduleRes || [];
    state.reminders = remindersRes || [];
    state.dashboardData = dashRes || null;
    notifyDueReminders(state.reminders);
    appView();
  } catch (err) {
    if (sequence !== loadSequence || token !== getToken()) return;
    if (err?.status === 401 || !getToken()) {
      clearToken();
      state.user = null;
      authView();
      return;
    }
    if (state.user) appView();
    else authView();
    const banner = document.createElement("div");
    banner.className = "tm-load-status tm-load-error";
    banner.setAttribute("role", "alert");
    banner.textContent = state.lang === "ar" ? "تعذر تحديث البيانات. " : "Could not refresh the workspace. ";
    const retry = document.createElement("button");
    retry.type = "button";
    retry.textContent = state.lang === "ar" ? "إعادة المحاولة" : "Retry";
    retry.onclick = () => { banner.remove(); loadData(); };
    banner.append(retry);
    root.prepend(banner);
  } finally {
    loading.remove();
  }
}

// -------------------------------------------------------------
// App Shell & Navigation
// -------------------------------------------------------------
function navButton(view, label, symbol, badge = "") {
  return `
    <button class="tm-nav-item ${state.view === view ? "active" : ""}" data-view="${view}">
      <span>${symbol}</span>
      <span>${label}</span>
      ${badge}
    </button>
  `;
}

function appView() {
  updateThemeAndLang();
  const user = state.user;
  const initial = esc((user.name || "U").trim()[0].toUpperCase());
  const dueRemindersCount = state.reminders.filter(r => r.isDue).length;

  root.innerHTML = `
    <div class="tm-app-shell">
      <aside class="tm-sidebar">
        <div class="tm-brand" data-view="dashboard" style="cursor:pointer;" title="${t("dashboard")}">
          <div class="tm-brand-icon">${icon("spark")}</div>
          <div>taskmate<span>.</span></div>
        </div>
        <nav class="tm-nav">
          <span class="tm-nav-section-title">${t("appName")}</span>
          ${navButton("dashboard", t("dashboard"), icon("dashboard"))}
          ${navButton("tasks", t("myTasks"), icon("tasks"), `<span class="tm-nav-badge">${state.tasks.length}</span>`)}
          ${navButton("courses", t("courses"), icon("courses"), `<span class="tm-nav-badge">${state.courses.length}</span>`)}
          ${navButton("calendar", t("calendar"), icon("calendar"))}
          ${navButton("schedule", t("schedule"), icon("schedule"))}
          ${navButton("exams", t("exams"), icon("exams"), `<span class="tm-nav-badge">${state.tasks.filter(x => x.category === "Exam" && x.status !== "Completed").length}</span>`)}
          ${navButton("pomodoro", t("pomodoro"), icon("pomodoro"))}
          <span class="tm-nav-section-title">${t("settings")}</span>
          ${navButton("settings", t("settings"), icon("settings"))}
        </nav>
        <div class="tm-sidebar-footer">
          <button class="tm-user-card" data-view="settings" title="${t("settings")}">
            <div class="tm-user-avatar-sm">${initial}</div>
            <div class="tm-user-info">
              <div class="tm-user-name">${esc(user.name)}</div>
              <div class="tm-user-email">${esc(user.email)}</div>
            </div>
          </button>
          <button class="tm-btn-logout-icon" data-action="logout" title="${t("signOut")}">
            ${icon("logout")}
          </button>
        </div>
      </aside>

      <main class="tm-main-wrapper">
        <header class="tm-main-header">
          <div class="tm-header-left">
            <div class="tm-header-badge-icon">
              ${icon(state.view)}
            </div>
            <div class="tm-header-title-box">
              <h1>${t(state.view === "tasks" ? "myTasks" : state.view)}</h1>
              <span class="tm-status-indicator"><span class="tm-status-dot"></span>${t("appName")} 2.0</span>
            </div>
          </div>
          <div class="tm-header-actions">
            ${state.view === "dashboard" || state.view === "tasks" ? `
              <label class="tm-search-box">
                ${icon("search")}
                <input id="global-search" value="${esc(state.search)}" placeholder="${t("searchPlaceholder")}">
              </label>
            ` : ""}
            
            <div style="position:relative;">
              <button class="tm-bell-btn" id="bell-toggle" title="${t("remindersList")}">
                ${icon("bell")}
                <span class="tm-bell-badge" ${state.reminders.length ? "" : "hidden"}>${state.reminders.length}</span>
              </button>
              ${state.showRemindersMenu ? renderRemindersDropdown() : ""}
            </div>

            <button class="tm-lang-toggle" data-action="lang" title="${state.lang === 'ar' ? 'Switch to English' : 'التحويل للعربية'}">
              ${icon("globe")}
              <span>${state.lang === "ar" ? "EN" : "عربي"}</span>
            </button>
            <button class="tm-theme-toggle" data-action="theme" title="${state.lang === "ar" ? "تغيير المظهر" : "Switch Theme"}">
              ${icon(state.theme === "dark" ? "sun" : "moon")}
            </button>
            <button type="button" class="tm-btn-primary" data-action="new-task">
              ${icon("plus")}
              <span>${t("addTask")}</span>
            </button>
          </div>
        </header>

        <div class="tm-page-content" id="page-content"></div>
      </main>
      ${pomoFloatHtml()}
      <div id="tm-toast" class="tm-toast" hidden></div>
    </div>
  `;

  if (!window._remindersListenerAttached) {
    window._remindersListenerAttached = true;
    document.addEventListener("click", (e) => {
      if (state.showRemindersMenu && !e.target.closest("#bell-toggle") && !e.target.closest(".tm-reminders-dropdown")) {
        state.showRemindersMenu = false;
        appView();
      }
    });
  }

  // Bind Events
  root.querySelectorAll("[data-view]").forEach(el => el.onclick = () => {
    state.view = el.dataset.view;
    state.showRemindersMenu = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    appView();
  });

  bindShellActions(root);

  const bell = root.querySelector("#bell-toggle");
  if (bell) bell.onclick = (e) => {
    e.stopPropagation();
    state.showRemindersMenu = !state.showRemindersMenu;
    appView();
  };

  const searchInput = root.querySelector("#global-search");
  if (searchInput) searchInput.oninput = (e) => {
    state.search = e.target.value;
    renderCurrent();
  };

  renderCurrent();
  startReminderWatcher();
}

function renderRemindersDropdown() {
  const items = state.reminders;
  return `
    <div class="tm-reminders-dropdown">
      <div class="tm-reminders-dropdown-header">
        <h4>${t("remindersList")}</h4>
        <div style="display:flex; gap:8px; align-items:center;">
          <button type="button" class="tm-btn-secondary" data-action="test-reminder-sound" title="${state.lang === "ar" ? "تجربة صوت التذكير" : "Test reminder sound"}" style="padding:4px 8px; font-size:0.75rem;">🔔</button>
          <button type="button" class="tm-btn-secondary" data-action="toggle-reminder-sound" title="${state.lang === "ar" ? (state.notificationSoundEnabled ? "كتم صوت التذكير" : "تفعيل صوت التذكير") : (state.notificationSoundEnabled ? "Mute reminder sound" : "Enable reminder sound")}" style="padding:4px 8px; font-size:0.75rem;">${state.notificationSoundEnabled ? "🔊" : "🔇"}</button>
          <span class="tm-badge">${items.length}</span>
        </div>
      </div>
      <div style="display:flex; flex-direction:column; gap:8px; max-height:280px; overflow-y:auto; padding-right:2px;">
        ${items.length === 0 ? `<p style="font-size:0.85rem; color:var(--tm-text-muted); padding:10px 0;">${t("noReminders")}</p>` : ""}
        ${items.map(r => `
          <div class="tm-reminder-item ${r.isOverdue ? "overdue" : r.isDue ? "due-now" : ""}" data-open-task="${r.taskId}" style="cursor:pointer;" title="${esc(r.title)}">
            <div class="tm-reminder-item-title">${esc(r.title)}</div>
            <div class="tm-reminder-item-meta" style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
              <span>${r.courseName ? `<span style="font-size:0.75rem; font-weight:600; color:${esc(r.courseColor || "inherit")}">${esc(r.courseName)}</span>` : ""}</span>
              <span>
                ${r.isOverdue ? `<span class="tm-badge-overdue">${t("overdue")}</span>` :
                  r.isDue ? `<b style="color:var(--tm-danger)">${t("dueNow")}</b>` :
                  new Date(r.reminderDateTime).toLocaleDateString(state.lang === "ar" ? "ar-EG" : "en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderCurrent() {
  const page = root.querySelector("#page-content");
  if (!page) return;
  switch (state.view) {
    case "dashboard": dashboardView(page); break;
    case "tasks": tasksView(page); break;
    case "courses": coursesView(page); break;
    case "calendar": calendarView(page); break;
    case "schedule": scheduleView(page); break;
    case "exams": examModeView(page); break;
    case "pomodoro": pomodoroView(page); break;
    case "settings": settingsView(page); break;
    default: dashboardView(page);
  }
}

// -------------------------------------------------------------
// 1. Dashboard View
// -------------------------------------------------------------
function dashboardView(page) {
  const all = state.tasks;
  const d = state.dashboardData || {
    totalTasks: all.length,
    completedTasks: all.filter(t => t.status === "Completed").length,
    overdueTasks: all.filter(isTaskOverdue).length,
    todayTasks: all.filter(t => t.dueDate === today() || t.startDate === today()).length,
    completionPercent: all.length ? Math.round(all.filter(t => t.status === "Completed").length / all.length * 100) : 0,
    coursesStats: [],
    weeklyCompletions: [],
    priorityStats: [],
    gradesSummary: null,
    currentWeeklyGoal: null
  };

  const goal = d.currentWeeklyGoal;
  const grades = d.gradesSummary;
  const workload = computeWorkloadStats();
  const achievements = computeAchievements();

  page.innerHTML = `
    <!-- Smart Study Plan & Workload Banner -->
    <div class="tm-card tm-dash-planner-bar">
      <div class="tm-dash-planner-info">
        <div class="tm-dash-workload-pills">
          <div class="tm-workload-pill">
            ${icon("clock")}
            <span>${t("dailyWorkload")}: <strong>${formatDurationLabel(workload.todayMinutes) || (state.lang === "ar" ? "0 د" : "0m")}</strong></span>
          </div>
          <div class="tm-workload-pill">
            ${icon("calendar")}
            <span>${t("weeklyWorkload")}: <strong>${formatDurationLabel(workload.weekMinutes) || (state.lang === "ar" ? "0 د" : "0m")}</strong></span>
          </div>
          <div class="tm-workload-pill streak">
            ${icon("flame")}
            <span><strong>${achievements.streakDays}</strong> ${t("daysStreak")}</span>
          </div>
        </div>
      </div>
      <div class="tm-dash-planner-actions">
        <button type="button" class="tm-btn-primary tm-plan-day-btn" id="btn-plan-day">
          ${icon("wand")} <span>${t("planMyDay")}</span>
        </button>
      </div>
    </div>

    <!-- Top Stats Grid -->
    <div class="tm-stats-grid">
      <div class="tm-card tm-stat-card clickable" data-stat-filter="all" title="${t("totalTasks")}">
        <div class="tm-stat-header"><span class="tm-stat-label">${t("totalTasks")}</span><div class="tm-stat-icon-wrapper purple">${icon("tasks")}</div></div>
        <strong class="tm-stat-value">${d.totalTasks}</strong>
        <span class="tm-stat-meta">${d.completionPercent}% ${t("overallCompletion")}</span>
      </div>
      <div class="tm-card tm-stat-card clickable" data-stat-filter="completed" title="${t("completedTasks")}">
        <div class="tm-stat-header"><span class="tm-stat-label">${t("completedTasks")}</span><div class="tm-stat-icon-wrapper green">${icon("check")}</div></div>
        <strong class="tm-stat-value">${d.completedTasks}</strong>
        <span class="tm-stat-meta">${t("completedTasks")}</span>
      </div>
      <div class="tm-card tm-stat-card clickable" data-stat-filter="today" title="${t("todayTasks")}">
        <div class="tm-stat-header"><span class="tm-stat-label">${t("todayTasks")}</span><div class="tm-stat-icon-wrapper indigo">${icon("calendar")}</div></div>
        <strong class="tm-stat-value">${d.todayTasks}</strong>
        <span class="tm-stat-meta">${t("today")}</span>
      </div>
      <div class="tm-card tm-stat-card clickable" data-stat-filter="overdue" title="${t("overdueTasks")}">
        <div class="tm-stat-header"><span class="tm-stat-label">${t("overdueTasks")}</span><div class="tm-stat-icon-wrapper rose">${icon("alert")}</div></div>
        <strong class="tm-stat-value">${all.length ? all.filter(isTaskOverdue).length : (d.overdueTasks || 0)}</strong>
        <span class="tm-stat-meta">${t("overdueTasks")}</span>
      </div>
    </div>

    <!-- Weekly Goal Card -->
    <div class="tm-card tm-goal-card" id="weekly-goal-card" ${goal ? `style="cursor:pointer;" title="${t("filterWeekGoal")}"` : ""}>
      <div class="tm-goal-header">
        <div>
          <h3 style="margin:0 0 4px 0; font-size:1.05rem; display:flex; align-items:center; gap:8px;">
            ${icon("target")} ${t("weeklyGoal")}
          </h3>
          <p style="margin:0; font-size:0.85rem; color:var(--tm-text-secondary);">
            ${goal ? `${goal.completedTasksCount} / ${goal.targetTasksCount} ${t("completedTasks")}` : t("setWeeklyGoal")}
          </p>
          <p style="margin:4px 0 0; font-size:0.78rem; color:var(--tm-text-muted);">${t("weeklyGoalDesc")}</p>
        </div>
        <button class="tm-btn-secondary" id="edit-goal-btn" style="padding:4px 12px; font-size:0.8rem;">
          ${goal ? t("editGoal") : t("setWeeklyGoal")}
        </button>
      </div>
      <div class="tm-goal-progress-row">
        <div class="tm-goal-progress-bar">
          <div class="tm-goal-progress-fill" style="width: ${goal ? goal.completionPercent : 0}%"></div>
        </div>
        <strong style="font-size:0.9rem; color:var(--tm-primary);">${goal ? goal.completionPercent : 0}%</strong>
      </div>
    </div>

    <!-- Achievement System & Streak -->
    <section class="tm-card tm-achievements-card">
      <div class="tm-achievements-header">
        <div>
          <h3 style="margin:0 0 4px 0; font-size:1.05rem; display:flex; align-items:center; gap:8px;">
            ${icon("award")} ${t("achievements")}
          </h3>
          <p style="margin:0; font-size:0.83rem; color:var(--tm-text-secondary);">
            ${t("studyStreak")}: <strong>${achievements.streakDays} ${t("daysStreak")}</strong> · ${achievements.badges.filter(b => b.unlocked).length}/${achievements.badges.length} ${t("badgesEarned")}
          </p>
        </div>
      </div>
      <div class="tm-badges-grid">
        ${achievements.badges.map(b => `
          <div class="tm-badge-card ${b.unlocked ? "unlocked" : "locked"}">
            <div class="tm-badge-icon">${b.unlocked ? icon("award") : icon("star")}</div>
            <div class="tm-badge-meta">
              <strong>${esc(b.title)}</strong>
              <span>${esc(b.desc)}</span>
            </div>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- Analytics Grid (Chart & Priorities) -->
    <div class="tm-analytics-grid">
      <!-- Incomplete Tasks by Priority -->
      <div class="tm-card tm-analytics-card">
        <h2>${t("incompleteByPriority")}</h2>
        <p style="color:var(--tm-text-muted); font-size:0.85rem; margin-bottom:14px;">${state.lang === "ar" ? "ابدأ بالمهام ذات الأولوية العالية" : "Focus on high-impact deadlines first"}</p>
        ${["High", "Medium", "Low"].map(level => {
          const count = all.filter(t => t.priority === level && t.status !== "Completed").length;
          const max = Math.max(1, ...["High", "Medium", "Low"].map(p => all.filter(t => t.priority === p && t.status !== "Completed").length));
          return `
            <div class="tm-priority-bar-row">
              <span class="tm-priority-bar-label">${priorityLabels[uiLang()][level] || level}</span>
              <div class="tm-priority-track">
                <div class="tm-priority-fill ${level.toLowerCase()}" style="width:${(count / max) * 100}%"></div>
              </div>
              <span class="tm-priority-count">${count}</span>
            </div>
          `;
        }).join("")}
      </div>

      <!-- Weekly Completed Tasks Chart -->
      <div class="tm-card tm-analytics-card">
        <h2>${t("weeklyActivity")}</h2>
        <p>${t("weeklyActivityDesc")}</p>
        ${(() => {
          const fallbackDays = Array.from({ length: 7 }, (_, idx) => {
            const dt = new Date();
            dt.setDate(dt.getDate() - (6 - idx));
            const key = dateKey(dt);
            const count = all.filter(task => task.status === "Completed" && completionDay(task) === key).length;
            return { date: key, dayName: DAY_NAMES[dt.getDay()].slice(0, 3), completedCount: count };
          });
          const weeklyDays = (d.weeklyCompletions && d.weeklyCompletions.length) ? d.weeklyCompletions : fallbackDays;
          const maxC = Math.max(1, ...weeklyDays.map(x => Number(x.completedCount) || 0));
          const todayStr = today();
          return `
            <div class="tm-weekly-chart" dir="ltr">
              ${weeklyDays.map((day, idx) => {
                const count = Number(day.completedCount) || 0;
                const barPx = count === 0 ? 4 : Math.max(24, Math.round((count / maxC) * 108));
                const isToday = toDateKey(day.date) === todayStr || (!day.date && idx === weeklyDays.length - 1);
                return `
                  <div class="tm-weekly-bar-col${count > 0 ? " has-activity" : ""}${isToday ? " is-today" : ""}" title="${esc(state.lang === "ar" ? new Date(day.date + "T12:00:00").toLocaleDateString("ar-EG", {weekday:"short"}) : day.dayName)}: ${count}">
                    <span class="tm-weekly-bar-count${count === 0 ? " is-zero" : ""}">${count}</span>
                    <div class="tm-weekly-bar-track">
                      <div class="tm-weekly-bar-fill${count === 0 ? " is-zero" : ""}" style="height:${barPx}px"></div>
                    </div>
                    <span class="tm-weekly-bar-label">${esc(state.lang === "ar" ? new Date(day.date + "T12:00:00").toLocaleDateString("ar-EG", {weekday:"short"}) : day.dayName)}</span>
                  </div>
                `;
              }).join("")}
            </div>
          `;
        })()}
      </div>
    </div>

    <!-- Courses & Subjects Quick Stats -->
    <section class="tm-card tm-tasks-section" style="margin-bottom:20px;">
      <div class="tm-tasks-header">
        <div>
          <h2>${t("coursesOverview")}</h2>
          ${(d.coursesStats || []).length ? `<p>${t("coursesOverviewDesc")}</p>` : ""}
        </div>
        <button class="tm-btn-primary" id="dash-add-course">+ ${t("addCourse")}</button>
      </div>
      ${(d.coursesStats || []).length ? `
      <div class="tm-courses-grid">
        ${(d.coursesStats || []).map(c => `
          <div class="tm-card tm-course-card" data-dash-course="${c.id}" style="border-top-color:${esc(c.color || "#6355ee")}; cursor:pointer;" title="${esc(c.name)}">
            <div class="tm-course-card-header">
              <div>
                <span class="tm-course-card-code">${esc(c.code)}</span>
                <h3 class="tm-course-card-title">${esc(c.name)}</h3>
              </div>
              <span class="tm-badge" style="background:${esc(c.color || "#6355ee")}22; color:${esc(c.color || "#6355ee")}">
                ${c.completedTasks}/${c.totalTasks} ${t("tasksShort")}
              </span>
            </div>
            <div>
              <div class="tm-progress-bar-container" style="max-width:100%; height:8px; margin-bottom:8px;">
                <div class="tm-progress-bar-fill" style="width:${c.completionPercent}%; background:${esc(c.color || "#6355ee")}"></div>
              </div>
              <div class="tm-course-card-stats">
                <span style="font-size:0.8rem; font-weight:600;">${c.completionPercent}% ${t("percentComplete")}</span>
                ${c.averageGrade != null ? `<span class="tm-grade-badge">${t("overallAverage")}: ${c.averageGrade}%</span>` : ""}
              </div>
            </div>
          </div>
        `).join("")}
      </div>
      ` : `
      <div class="tm-empty-state">
        ${icon("courses")}
        <p>${t("noCoursesFound")}</p>
      </div>
      `}
    </section>
  `;

  page.querySelector("#btn-plan-day")?.addEventListener("click", () => openSmartStudyPlanModal());

  page.querySelectorAll("[data-stat-filter]").forEach(card => {
    card.onclick = () => {
      state.filterView = card.dataset.statFilter;
      state.view = "tasks";
      appView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  });

  page.querySelectorAll("[data-dash-course]").forEach(card => {
    card.onclick = () => {
      state.filterCourse = card.dataset.dashCourse;
      state.view = "tasks";
      appView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  });

  page.querySelector("#edit-goal-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    goalModal();
  });
  page.querySelector("#weekly-goal-card")?.addEventListener("click", () => {
    if (!goal) {
      goalModal();
      return;
    }
    state.filterView = "weekgoal";
    state.view = "tasks";
    appView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  page.querySelector("#dash-add-course")?.addEventListener("click", () => courseModal());
}

// -------------------------------------------------------------
// 2. Tasks View (Search, Advanced Filter & Sort, Subtasks)
// -------------------------------------------------------------
function tasksView(page) {
  const all = state.tasks;
  const filtered = all.filter(t => {
    if (state.filterStatus && t.status !== state.filterStatus) return false;
    if (state.filterCourse && t.courseId !== state.filterCourse) return false;
    if (state.filterView === "today" && t.dueDate !== today() && t.startDate !== today()) return false;
    if (state.filterView === "week" && (!t.dueDate || t.dueDate < today() || t.dueDate > getWeekEnd())) return false;
    if (state.filterView === "weekgoal" && !isCompletedThisWeek(t)) return false;
    if (state.filterView === "overdue" && !isTaskOverdue(t)) return false;
    if (state.filterView === "completed" && t.status !== "Completed") return false;
    if (state.filterView === "nodate" && (t.dueDate || t.startDate)) return false;

    if (state.search) {
      const q = state.search.toLowerCase();
      const match = `${t.title} ${t.description || ""} ${t.courseName || ""} ${t.category || ""}`.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  // Sorting
  filtered.sort((a, b) => {
    const priority = { High: 3, Medium: 2, Low: 1 };
    const sortKey = item => {
      if (state.sortBy === "priority") return -(priority[item.priority] || 0);
      if (state.sortBy === "course") return item.courseName || "";
      if (state.sortBy === "createdAt") return item.createdAtUtc;
      if (state.sortBy === "status") return item.status;
      return item.dueDate || "9999";
    };
    const x = sortKey(a), y = sortKey(b);
    const res = x === y ? 0 : x < y ? -1 : 1;
    return state.sortOrder === "desc" ? -res : res;
  });

  page.innerHTML = `
    <!-- Filter & Sort Bar -->
    <div class="tm-filter-sort-bar">
      <div class="tm-filter-tabs">
        ${[
          ["all", t("filterAll")],
          ["today", t("filterToday")],
          ["week", t("filterWeek")],
          ["weekgoal", t("filterWeekGoal")],
          ["overdue", t("filterOverdue")],
          ["completed", t("filterCompleted")],
          ["nodate", t("filterNoDate")]
        ].map(([key, label]) => `
          <button class="tm-filter-pill ${state.filterView === key ? "active" : ""}" data-filter-view="${key}">
            ${label}
          </button>
        `).join("")}
      </div>

      <div class="tm-filter-selects">
        <!-- Status Filter -->
        <select id="status-select" class="tm-select">
          <option value="">${t("allStatuses")}</option>
          ${Object.entries(statusLabels[uiLang()]).map(([k, v]) => `
            <option value="${k}" ${state.filterStatus === k ? "selected" : ""}>${v}</option>
          `).join("")}
        </select>

        <!-- Course Filter -->
        <select id="course-select" class="tm-select">
          <option value="">${t("allCourses")}</option>
          ${state.courses.map(c => `
            <option value="${c.id}" ${state.filterCourse === c.id ? "selected" : ""}>${esc(c.code)} - ${esc(c.name)}</option>
          `).join("")}
        </select>

        <!-- Sort Select -->
        <select id="sort-select" class="tm-select">
          <option value="dueDate" ${state.sortBy === "dueDate" ? "selected" : ""}>${t("sortDueDate")}</option>
          <option value="priority" ${state.sortBy === "priority" ? "selected" : ""}>${t("sortPriority")}</option>
          <option value="createdAt" ${state.sortBy === "createdAt" ? "selected" : ""}>${t("sortCreatedAt")}</option>
          <option value="course" ${state.sortBy === "course" ? "selected" : ""}>${t("sortCourse")}</option>
          <option value="status" ${state.sortBy === "status" ? "selected" : ""}>${t("sortStatus")}</option>
        </select>

        <button id="toggle-sort-order" class="tm-btn-secondary" style="padding:6px 10px; display:inline-flex; align-items:center;" title="${state.lang === "ar" ? "عكس الترتيب" : "Toggle Asc/Desc"}">
          ${icon(state.sortOrder === "asc" ? "arrowUp" : "arrowDown")}
        </button>
      </div>
    </div>

    <!-- Task List -->
    <section class="tm-card tm-tasks-section">
      <div class="tm-tasks-header">
        <div>
          <h2>${t("myTasks")} (${filtered.length})</h2>
          <p>${state.lang === "ar" ? "أدر مهامك الدراسية ومواعيد التسليم والأولويات." : "Manage your assignments, deadlines, and priorities."}</p>
        </div>
        <button type="button" class="tm-btn-primary" data-action="new-task">+ ${t("addTask")}</button>
      </div>

      ${filtered.map(tItem => renderTaskRow(tItem)).join("") || `
        <div class="tm-empty-state">
          ${icon("tasks")}
          <p>${t("noTasksFound")}</p>
        </div>
      `}
    </section>
  `;

  // Bind Filters
  page.querySelectorAll("[data-filter-view]").forEach(btn => {
    btn.onclick = () => {
      state.filterView = btn.dataset.filterView;
      renderCurrent();
    };
  });
  page.querySelector("#status-select").onchange = (e) => {
    state.filterStatus = e.target.value;
    renderCurrent();
  };
  page.querySelector("#course-select").onchange = (e) => {
    state.filterCourse = e.target.value;
    renderCurrent();
  };
  page.querySelector("#sort-select").onchange = (e) => {
    state.sortBy = e.target.value;
    renderCurrent();
  };
  page.querySelector("#toggle-sort-order").onclick = () => {
    state.sortOrder = state.sortOrder === "asc" ? "desc" : "asc";
    renderCurrent();
  };

  bindTaskActions(page);
}

function renderTaskRow(tItem) {
  const isDone = tItem.status === "Completed";
  const subCount = tItem.subtasks?.length || 0;
  const subDone = tItem.subtasks?.filter(s => s.isCompleted)?.length || 0;
  const progress = tItem.progressPercent ?? (isDone ? 100 : 0);

  return `
    <div class="tm-task-row">
      <button class="tm-task-check-btn ${isDone ? "done" : ""}" data-toggle="${tItem.id}">${isDone ? icon("check") : ""}</button>

      <div class="tm-task-info">
        <div style="display:flex; align-items:center; gap:8px;">
          <div class="tm-task-title ${isDone ? "done" : ""}">${esc(tItem.title)}</div>
          ${tItem.courseName ? `
            <span class="tm-course-tag" style="background:${esc(tItem.courseColor || "var(--tm-primary)")}">
              ${esc(tItem.courseName)}
            </span>
          ` : ""}
        </div>

        <div class="tm-task-desc">${esc(tItem.description || "")}</div>

        <!-- Subtasks Progress Bar -->
        ${subCount > 0 ? `
          <div class="tm-task-subtasks-preview">
            <div class="tm-progress-bar-container">
              <div class="tm-progress-bar-fill" style="width:${progress}%"></div>
            </div>
            <span class="tm-subtasks-count-label">${subDone}/${subCount} ${t("subtasks")} (${progress}%)</span>
          </div>
        ` : ""}
      </div>

      <div class="tm-task-right">
        <!-- Attachment Buttons -->
        ${tItem.attachmentFileName ? `
          <button type="button" class="tm-attachment-link" data-open-file="${tItem.id}" data-file-name="${esc(tItem.attachmentFileName)}">
            ${icon("paperclip")} <span>${esc(tItem.attachmentFileName)}</span>
          </button>
        ` : ""}
        ${tItem.attachmentUrl ? `
          <a href="${esc(tItem.attachmentUrl)}" target="_blank" rel="noopener noreferrer" class="tm-attachment-link">
            ${icon("link")} ${t("openAttachment")}
          </a>
        ` : ""}

        <!-- Estimated Time Badge -->
        ${tItem.estimatedMinutes ? `
          <span class="tm-est-badge" title="${t("estimatedTime")}">
            ${icon("clock")} <span>${formatDurationLabel(tItem.estimatedMinutes)}</span>
          </span>
        ` : ""}

        <!-- Deadline Countdown -->
        ${(() => {
          const cd = formatDeadlineCountdown(tItem);
          return cd ? `<span class="tm-countdown-pill ${cd.tier}">${esc(cd.text)}</span>` : "";
        })()}

        <!-- Grade Badge -->
        ${tItem.actualGrade != null ? `
          <span class="tm-grade-badge">
            ${tItem.actualGrade}%
          </span>
        ` : ""}

        <!-- Priority Badge -->
        <span class="tm-badge ${priorityClass(tItem.priority)}">
          ${priorityLabels[uiLang()][tItem.priority] || tItem.priority}
        </span>

        <!-- Date with Calendar/Schedule Link -->
        ${(tItem.dueDate || tItem.startDate) ? `
          <button type="button" class="tm-task-date-btn" data-jump-cal="${tItem.dueDate || tItem.startDate}" title="${state.lang === 'ar' ? 'عرض هذا اليوم في التقويم والجدول' : 'View this day in Calendar & Schedule'}">
            ${icon("calendar")} <span>${esc(taskDates(tItem))}</span>
          </button>
        ` : `<span class="tm-task-date">${esc(taskDates(tItem))}</span>`}

        <!-- Status Badge -->
        <span class="tm-badge status-${tItem.status === "InProgress" ? "in-progress" : String(tItem.status || "todo").toLowerCase()}">
          ${statusLabels[uiLang()][tItem.status] || esc(tItem.status)}
        </span>

        <!-- Action Buttons -->
        <div class="tm-task-actions">
          <button class="tm-task-action-btn" data-pomo="${tItem.id}" title="${t("pomodoro")}">${icon("pomodoro")}</button>
          <button class="tm-task-action-btn" data-edit="${tItem.id}" title="${t("editTask")}">${icon("edit")}</button>
          <button class="tm-task-action-btn delete" data-delete="${tItem.id}" title="${state.lang === "ar" ? "حذف" : "Delete"}">${icon("trash")}</button>
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// 3. Courses View
// -------------------------------------------------------------
function coursesView(page) {
  page.innerHTML = `
    <section class="tm-card tm-tasks-section">
      <div class="tm-tasks-header">
        <div>
          <h2>${t("courses")} (${state.courses.length})</h2>
          ${state.courses.length ? `<p>${t("coursesOverviewDesc")}</p>` : ""}
        </div>
        <button class="tm-btn-primary" id="btn-add-course">+ ${t("addCourse")}</button>
      </div>

      ${state.courses.length ? `
      <div class="tm-courses-grid">
        ${state.courses.map(c => `
          <div class="tm-card tm-course-card" style="border-top-color:${esc(c.color)}">
            <div class="tm-course-card-header">
              <div>
                <span class="tm-course-card-code">${esc(c.code)}</span>
                <h3 class="tm-course-card-title">${esc(c.name)}</h3>
                ${c.instructorName ? `<span class="tm-course-card-instructor">${icon("profile")} ${esc(c.instructorName)}</span>` : ""}
              </div>
              <div style="display:flex; gap:4px;">
                <button class="tm-task-action-btn" data-edit-course="${c.id}" title="${t("editCourse")}">${icon("edit")}</button>
                <button class="tm-task-action-btn delete" data-delete-course="${c.id}" title="${state.lang === "ar" ? "حذف" : "Delete"}">${icon("trash")}</button>
              </div>
            </div>

            <div>
              <div class="tm-progress-bar-container" style="max-width:100%; height:8px; margin-bottom:8px;">
                <div class="tm-progress-bar-fill" style="width:${c.completionPercent}%; background:${esc(c.color)}"></div>
              </div>
              <div class="tm-course-card-stats">
                <span style="font-size:0.8rem; font-weight:600;">
                  ${c.completedTasks} / ${c.totalTasks} ${t("tasksShort")} (${c.completionPercent}% ${t("percentComplete")})
                </span>
                ${c.averageGrade != null ? `<span class="tm-grade-badge">${t("overallAverage")}: ${c.averageGrade}%</span>` : ""}
              </div>
            </div>
          </div>
        `).join("")}
      </div>
      ` : `
      <div class="tm-empty-state">
        ${icon("courses")}
        <p>${t("noCoursesFound")}</p>
      </div>
      `}
    </section>
  `;

  page.querySelector("#btn-add-course").onclick = () => courseModal();
  page.querySelectorAll("[data-edit-course]").forEach(btn => {
    btn.onclick = () => courseModal(state.courses.find(c => c.id === btn.dataset.editCourse));
  });
  page.querySelectorAll("[data-delete-course]").forEach(btn => {
    btn.onclick = () => deleteCourse(btn.dataset.deleteCourse);
  });
}

// -------------------------------------------------------------
// 4. Calendar View (Month, Week, Day)
// -------------------------------------------------------------
function calendarView(page) {
  const cursor = new Date(state.calendarDate);
  cursor.setHours(12, 0, 0, 0);
  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  const mode = state.calendarMode;
  const locale = state.lang === "ar" ? "ar-EG" : "en-US";
  const title = mode === "day"
    ? cursor.toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" })
    : mode === "week"
      ? (() => {
          const start = startOfWeek(cursor);
          const end = new Date(start);
          end.setDate(start.getDate() + 6);
          return `${dateLabel(dateKey(start))} – ${dateLabel(dateKey(end))}`;
        })()
      : cursor.toLocaleDateString(locale, { month: "long", year: "numeric" });

  page.innerHTML = `
    <div class="tm-calendar-view">
      <div class="tm-card tm-cal-header">
        <div class="tm-cal-nav-group">
          <button type="button" class="tm-cal-nav-btn" data-cal="prev">‹</button>
          <button type="button" class="tm-btn-secondary" data-cal="today">${t("today")}</button>
          <button type="button" class="tm-cal-nav-btn" data-cal="next">›</button>
          <h2 class="tm-cal-title">${title}</h2>
        </div>

        <div class="tm-cal-views-switch" style="display:flex; align-items:center; gap:8px;">
          <div style="display:flex; gap:2px;">
            <button type="button" class="tm-cal-view-btn ${mode === "month" ? "active" : ""}" data-cal-mode="month">${t("monthView")}</button>
            <button type="button" class="tm-cal-view-btn ${mode === "week" ? "active" : ""}" data-cal-mode="week">${t("weekView")}</button>
            <button type="button" class="tm-cal-view-btn ${mode === "day" ? "active" : ""}" data-cal-mode="day">${t("dayView")}</button>
          </div>
          <button type="button" class="tm-btn-secondary" id="cal-to-sched-btn" style="padding:6px 12px; font-size:0.82rem; display:inline-flex; align-items:center; gap:6px;" title="${t("schedule")}">
            ${icon("schedule")} <span>${t("schedule")}</span>
          </button>
        </div>
      </div>

      ${mode === "month" ? renderMonthCalendar(cursor) : mode === "week" ? renderWeekCalendar(cursor) : renderDayCalendar(cursor)}
    </div>
  `;

  // Bind Navigation
  page.querySelector("#cal-to-sched-btn")?.addEventListener("click", () => {
    state.scheduleDate = new Date(state.calendarDate);
    state.view = "schedule";
    appView();
  });

  page.querySelectorAll("[data-cal]").forEach(b => {
    b.onclick = () => {
      if (b.dataset.cal === "today") state.calendarDate = new Date();
      else if (mode === "month") state.calendarDate = new Date(year, month + (b.dataset.cal === "prev" ? -1 : 1), 1);
      else if (mode === "week") {
        const next = new Date(state.calendarDate);
        next.setDate(next.getDate() + (b.dataset.cal === "prev" ? -7 : 7));
        state.calendarDate = next;
      } else {
        const next = new Date(state.calendarDate);
        next.setDate(next.getDate() + (b.dataset.cal === "prev" ? -1 : 1));
        state.calendarDate = next;
      }
      calendarView(page);
    };
  });

  page.querySelectorAll("[data-cal-mode]").forEach(b => {
    b.onclick = () => {
      state.calendarMode = b.dataset.calMode;
      calendarView(page);
    };
  });

  page.querySelectorAll("[data-jump-day]").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      state.calendarDate = new Date(btn.dataset.jumpDay + "T12:00:00");
      state.calendarMode = "day";
      calendarView(page);
    };
  });

  page.querySelectorAll("[data-add-sched-day]").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      scheduleModal({ dayOfWeek: Number(btn.dataset.addSchedDay) });
    };
  });

  page.querySelectorAll(".tm-cal-day-cell[data-day], .tm-cal-week-day-col[data-day]").forEach(cell => {
    cell.onclick = (e) => {
      if (!e.target.closest("[data-edit]") && !e.target.closest("[data-schedule-item]") && !e.target.closest("[data-jump-day]")) {
        taskModal({ title: "", startDate: cell.dataset.day, dueDate: cell.dataset.day });
      }
    };
  });

  page.querySelectorAll("[data-schedule-item]").forEach(pill => {
    pill.onclick = (e) => {
      e.stopPropagation();
      const item = state.schedule.find(s => s.id === pill.dataset.scheduleItem);
      if (item) scheduleModal(item);
    };
  });

  bindDragAndDrop(page);
  bindTaskActions(page);
}

async function moveTaskToDate(taskId, newDate) {
  const task = state.tasks.find(tItem => String(tItem.id) === String(taskId));
  if (!task || !newDate || task.dueDate === newDate) return;
  const startDate = task.startDate && task.startDate > newDate ? newDate : task.startDate;
  try {
    await api(`/api/tasks/${task.id}`, {
      method: "PUT",
      body: JSON.stringify({
        title: task.title,
        description: task.description,
        startDate: startDate || null,
        dueDate: newDate,
        dueTime: task.dueTime || null,
        priority: task.priority,
        status: task.status,
        category: task.category,
        courseId: task.courseId || null,
        attachmentUrl: task.attachmentUrl || null,
        estimatedMinutes: task.estimatedMinutes || null,
        reminderMinutesBefore: task.reminderMinutesBefore ?? null,
        reminderDateTime: task.reminderDateTime || null,
        expectedGrade: task.expectedGrade ?? null,
        actualGrade: task.actualGrade ?? null
      })
    });
    showToast(state.lang === "ar" ? `تم نقل المهمة إلى ${newDate}` : `Moved task to ${newDate}`);
    await loadData();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function moveScheduleItemToDay(scheduleId, newDayInt) {
  const item = state.schedule.find(s => String(s.id) === String(scheduleId));
  if (!item || Number.isNaN(newDayInt) || dayIndex(item.dayOfWeek) === newDayInt) return;
  try {
    await api(`/api/schedule/${item.id}`, {
      method: "PUT",
      body: JSON.stringify({
        title: item.title,
        courseId: item.courseId || null,
        dayOfWeek: newDayInt,
        startTime: item.startTime,
        endTime: item.endTime,
        locationOrLink: item.locationOrLink || null
      })
    });
    showToast(state.lang === "ar" ? "تم نقل المحاضرة لليوم الجديد" : "Moved class to new day");
    await loadData();
  } catch (err) {
    showToast(err.message, "error");
  }
}

function bindDragAndDrop(scope) {
  scope.querySelectorAll("[data-drag-task]").forEach(el => {
    el.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/tm-task", el.dataset.dragTask);
      e.dataTransfer.effectAllowed = "move";
      el.classList.add("is-dragging");
    });
    el.addEventListener("dragend", () => el.classList.remove("is-dragging"));
  });

  scope.querySelectorAll("[data-drag-sched]").forEach(el => {
    el.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/tm-sched", el.dataset.dragSched);
      e.dataTransfer.effectAllowed = "move";
      el.classList.add("is-dragging");
    });
    el.addEventListener("dragend", () => el.classList.remove("is-dragging"));
  });

  scope.querySelectorAll(".tm-cal-day-cell[data-day], .tm-cal-week-day-col[data-day], .tm-schedule-day-column[data-sched-date]").forEach(zone => {
    zone.addEventListener("dragover", e => {
      e.preventDefault();
      zone.classList.add("is-drag-over");
    });
    zone.addEventListener("dragleave", () => zone.classList.remove("is-drag-over"));
    zone.addEventListener("drop", e => {
      e.preventDefault();
      zone.classList.remove("is-drag-over");
      const taskId = e.dataTransfer.getData("text/tm-task");
      const schedId = e.dataTransfer.getData("text/tm-sched");
      if (taskId) {
        const targetDate = zone.dataset.day || zone.dataset.schedDate;
        if (targetDate) moveTaskToDate(taskId, targetDate);
      } else if (schedId && zone.dataset.schedDayInt !== undefined) {
        moveScheduleItemToDay(schedId, Number(zone.dataset.schedDayInt));
      }
    });
  });
}

function renderMonthCalendar(cursor) {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const first = new Date(year, month, 1);
  const start = new Date(year, month, 1 - first.getDay());
  const days = Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });

  const weekdays = daysOfWeekNames[uiLang()];

  return `
    <div class="tm-card tm-cal-month-card">
      <div class="tm-cal-month-grid-header">
        ${weekdays.map(d => `<div class="tm-cal-weekday-col">${esc(d)}</div>`).join("")}
      </div>
      <div class="tm-cal-month-grid">
        ${days.map(d => {
          const date = dateKey(d);
          const list = state.tasks.filter(task => taskFallsOnDate(task, date));
          const dayOfWeekInt = d.getDay();
          const daySchedules = state.schedule.filter(s => dayIndex(s.dayOfWeek) === dayOfWeekInt);

          return `
            <div class="tm-cal-day-cell ${d.getMonth() !== month ? "other-month" : ""} ${date === today() ? "today" : ""}" data-day="${date}">
              <div class="tm-cal-day-header">
                <button type="button" class="tm-cal-day-number" data-jump-day="${date}" style="cursor:pointer; background:none; border:none; font:inherit; font-weight:700; color:inherit; padding:0;" title="${state.lang === 'ar' ? 'عرض تفاصيل اليوم' : 'View day details'}">${d.getDate()}</button>
              </div>
              <div class="tm-cal-task-pills">
                ${daySchedules.slice(0, 2).map(s => `
                  <div class="tm-cal-schedule-pill" data-schedule-item="${s.id}" style="${s.courseColor ? `border-inline-start: 3px solid ${esc(s.courseColor)};` : ""}" title="${esc(s.title)} (${esc(s.startTime)}-${esc(s.endTime)})">
                    ${icon("building")} ${esc(s.title)}
                  </div>
                `).join("")}
                ${list.slice(0, 3).map(taskItem => {
                  const isDone = taskItem.status === "Completed";
                  return `
                    <button type="button" draggable="true" data-drag-task="${taskItem.id}" class="tm-cal-task-pill priority-${priorityClass(taskItem.priority)} ${isDone ? "completed" : ""}" data-edit="${taskItem.id}" style="${taskItem.courseColor && !isDone ? `border-inline-start: 3px solid ${esc(taskItem.courseColor)};` : ""}" title="${esc(taskItem.title)} ${isDone ? `(${state.lang === 'ar' ? 'مكتملة' : 'Completed'})` : ''}">
                      ${isDone ? `<span class="tm-cal-check-badge">✓</span>` : ""}${taskItem.dueTime ? `<span style="font-size:0.7em; opacity:0.8; margin-inline-end:2px;">${formatTime(taskItem.dueTime)}</span> ` : ""}<span class="tm-cal-pill-title">${esc(taskItem.title)}</span>
                    </button>
                  `;
                }).join("")}
                ${list.length > 3 ? `<button type="button" class="tm-cal-more-pill" data-jump-day="${date}" style="cursor:pointer; border:none; background:none; font:inherit; text-align:start;">+${list.length - 3} more</button>` : ""}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function startOfWeek(cursor) {
  const start = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate());
  start.setDate(start.getDate() - start.getDay());
  return start;
}

function renderWeekCalendar(cursor) {
  const start = startOfWeek(cursor);
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });

  return `
    <div class="tm-card tm-cal-month-card">
      <div class="tm-cal-week-grid">
        ${weekDays.map(d => {
          const date = dateKey(d);
          const list = state.tasks.filter(task => taskFallsOnDate(task, date));
          const dayOfWeekInt = d.getDay();
          const daySchedules = state.schedule.filter(s => dayIndex(s.dayOfWeek) === dayOfWeekInt);

          return `
            <div class="tm-cal-week-day-col ${date === today() ? "today" : ""}" data-day="${date}">
              <div style="font-weight:700; border-bottom:1px solid var(--tm-border-light); padding-bottom:6px; margin-bottom:6px; display:flex; justify-content:space-between; align-items:center;">
                <span>${daysOfWeekNames[uiLang()][dayOfWeekInt]}</span>
                <button type="button" class="tm-cal-day-number" data-jump-day="${date}" style="cursor:pointer; background:none; border:none; font:inherit; color:var(--tm-primary); font-weight:700; padding:0;" title="${state.lang === 'ar' ? 'عرض تفاصيل اليوم' : 'View day details'}">${d.getDate()}</button>
              </div>
              <div style="display:flex; flex-direction:column; gap:6px;">
                ${daySchedules.map(s => `
                  <div class="tm-cal-schedule-pill" data-schedule-item="${s.id}" style="${s.courseColor ? `border-inline-start: 3px solid ${esc(s.courseColor)};` : ""}" title="${esc(s.title)}">
                    ${icon("building")} <b>${esc(s.title)}</b><br><small>${esc(s.startTime)} - ${esc(s.endTime)}</small>
                  </div>
                `).join("")}
                ${list.map(taskItem => {
                  const isDone = taskItem.status === "Completed";
                  return `
                    <button type="button" draggable="true" data-drag-task="${taskItem.id}" class="tm-cal-task-pill priority-${priorityClass(taskItem.priority)} ${isDone ? "completed" : ""}" data-edit="${taskItem.id}" style="width:100%; text-align:start; ${taskItem.courseColor && !isDone ? `border-inline-start: 3px solid ${esc(taskItem.courseColor)};` : ""}" title="${esc(taskItem.title)} ${isDone ? `(${state.lang === 'ar' ? 'مكتملة' : 'Completed'})` : ''}">
                      ${isDone ? `<span class="tm-cal-check-badge">✓</span>` : ""}${taskItem.dueTime ? `<span style="font-size:0.75em; opacity:0.8; margin-inline-end:3px;">${formatTime(taskItem.dueTime)}</span> ` : ""}<span class="tm-cal-pill-title">${esc(taskItem.title)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function renderDayCalendar(cursor) {
  const d = new Date(cursor);
  const key = dateKey(d);
  const list = state.tasks.filter(task => taskFallsOnDate(task, key));
  const dayOfWeekInt = d.getDay();
  const daySchedules = state.schedule.filter(s => dayIndex(s.dayOfWeek) === dayOfWeekInt);

  return `
    <div class="tm-card tm-cal-day-single-view">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <h3>${daysOfWeekNames[uiLang()][dayOfWeekInt]}, ${dateLabel(key)}</h3>
        <div style="display:flex; gap:8px; align-items:center;">
          <button type="button" class="tm-btn-primary" data-action="new-task" data-day="${key}">+ ${t("addTask")}</button>
          <button type="button" class="tm-btn-secondary" data-add-sched-day="${dayOfWeekInt}">+ ${t("addScheduleItem")}</button>
        </div>
      </div>

      <!-- Schedule Classes for the day -->
      ${daySchedules.length > 0 ? `
        <div style="margin-top:12px;">
          <h4 style="margin:0 0 8px 0; color:var(--tm-primary);">${t("schedule")}</h4>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(240px, 1fr)); gap:10px;">
            ${daySchedules.map(s => `
              <div class="tm-schedule-card" data-schedule-item="${s.id}" style="cursor:pointer;" title="${t("editScheduleItem")}">
                <span class="tm-schedule-card-time">${esc(s.startTime)} - ${esc(s.endTime)}</span>
                <span class="tm-schedule-card-title">${esc(s.title)}</span>
                ${s.locationOrLink ? `<span class="tm-schedule-card-loc">${icon("mapPin")} ${esc(s.locationOrLink)}</span>` : ""}
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}

      <!-- Tasks for the day -->
      <div style="margin-top:16px;">
        <h4 style="margin:0 0 8px 0; color:var(--tm-text-primary);">${t("myTasks")} (${list.length})</h4>
        ${list.map(tItem => renderTaskRow(tItem)).join("") || `<p style="color:var(--tm-text-muted);">${t("noTasksFound")}</p>`}
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// 5. Weekly Schedule View
// -------------------------------------------------------------
function scheduleView(page) {
  const curr = new Date(state.scheduleDate || new Date());
  const day = curr.getDay();
  const diff = curr.getDate() - day; // Start week on Sunday
  const startOfWeek = new Date(curr);
  startOfWeek.setDate(diff);
  startOfWeek.setHours(0, 0, 0, 0);

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    return d;
  });

  const endOfWeek = new Date(weekDays[6]);
  const dateToKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const startKey = dateToKey(startOfWeek);
  const endKey = dateToKey(endOfWeek);
  const weekTitle = `${dateLabel(startKey)} – ${dateLabel(endKey)}, ${endOfWeek.getFullYear()}`;

  page.innerHTML = `
    <section class="tm-card tm-tasks-section">
      <div class="tm-tasks-header">
        <div>
          <h2>${t("schedule")}</h2>
          <p>${state.lang === "ar" ? "محاضراتك الأسبوعية والمهام المستحقة لكل يوم." : "Your weekly classes, study blocks, and due tasks."}</p>
        </div>
        <button class="tm-btn-primary" id="btn-add-schedule">+ ${t("addScheduleItem")}</button>
      </div>

      <!-- Week Navigation Bar -->
      <div class="tm-schedule-nav-bar">
        <div class="tm-schedule-nav-controls">
          <button class="tm-cal-nav-btn" id="sched-prev-week" title="${t("prevWeek")}">‹</button>
          <button class="tm-btn-secondary" id="sched-current-week">${t("currentWeek")}</button>
          <button class="tm-cal-nav-btn" id="sched-next-week" title="${t("nextWeek")}">›</button>
          <strong class="tm-schedule-week-title">${weekTitle}</strong>
        </div>
        <button type="button" class="tm-btn-secondary tm-schedule-cal-btn" id="sched-to-cal-btn" title="${t("calendar")}">
          ${icon("calendar")} <span>${t("calendar")}</span>
        </button>
      </div>

      <div class="tm-week-grid">
        ${weekDays.map(dayDate => {
          const dayInt = dayDate.getDay();
          const dateKey = dateToKey(dayDate);
          const isToday = dateKey === today();
          const dayClasses = state.schedule.filter(s => dayIndex(s.dayOfWeek) === dayInt);
          const dayTasks = state.tasks.filter(task => taskFallsOnDate(task, dateKey));

          return `
            <div class="tm-schedule-day-column ${isToday ? "today" : ""}" data-sched-day-int="${dayInt}" data-sched-date="${dateKey}">
              <div class="tm-schedule-day-title">
                <div class="tm-schedule-day-name-row">
                  <span>${daysOfWeekNames[uiLang()][dayInt]}</span>
                  ${isToday ? `<span class="tm-schedule-today-pill">${t("today")}</span>` : ""}
                </div>
                <button type="button" class="tm-btn-subtle tm-schedule-day-jump" data-sched-jump-day="${dateKey}" title="${state.lang === 'ar' ? 'عرض هذا اليوم في التقويم' : 'View this day in Calendar'}">
                  ${dateLabel(dateKey)} ↗
                </button>
              </div>

              <!-- Classes -->
              <div class="tm-schedule-classes-list">
                ${dayClasses.map(item => {
                  const cTasks = item.courseId ? state.tasks.filter(t => t.courseId === item.courseId && t.status !== "Completed") : [];
                  const accent = esc(item.courseColor || "var(--tm-primary)");
                  return `
                  <div class="tm-schedule-card" draggable="true" data-drag-sched="${item.id}" style="border-inline-start: 3px solid ${accent}">
                    <div class="tm-schedule-card-top">
                      <span class="tm-schedule-card-time">${esc(item.startTime)} - ${esc(item.endTime)}</span>
                      <div class="tm-schedule-card-actions">
                        <button class="tm-task-action-btn" data-edit-schedule="${item.id}" title="${t("editScheduleItem")}">${icon("edit")}</button>
                        <button class="tm-task-action-btn delete" data-delete-schedule="${item.id}" title="${state.lang === "ar" ? "حذف" : "Delete"}">${icon("trash")}</button>
                      </div>
                    </div>
                    <span class="tm-schedule-card-title">${esc(item.title)}</span>
                    ${item.courseName ? `<span class="tm-schedule-card-course" style="color:${accent}; background:${item.courseColor ? `${esc(item.courseColor)}18` : "var(--tm-primary-light)"}">${esc(item.courseName)}</span>` : ""}
                    ${item.locationOrLink ? `<span class="tm-schedule-card-loc">${icon("mapPin")} ${esc(item.locationOrLink)}</span>` : ""}
                    ${cTasks.length > 0 ? `
                      <button type="button" class="tm-btn-subtle tm-schedule-course-tasks-btn" data-filter-course="${item.courseId}" title="${state.lang === 'ar' ? 'عرض مهام المادة' : 'View course tasks'}">
                        ${cTasks.length} ${state.lang === 'ar' ? 'مهام نشطة' : 'active tasks'} ↗
                      </button>
                    ` : ""}
                  </div>
                `;
                }).join("") || `<div class="tm-schedule-empty">${t("noScheduleFound")}</div>`}
              </div>

              <!-- Tasks Due on this Day -->
              <div class="tm-schedule-tasks-section">
                <div class="tm-schedule-tasks-header">
                  <span class="tm-schedule-tasks-label">
                    ${t("tasksDue")} <span class="tm-schedule-tasks-count">${dayTasks.length}</span>
                  </span>
                  <button type="button" class="tm-btn-subtle tm-schedule-tasks-add" data-add-task-day="${dateKey}" title="${t("addTask")}">
                    + ${t("addTask")}
                  </button>
                </div>
                <div class="tm-schedule-tasks-list">
                  ${dayTasks.map(tItem => {
                    const isDone = tItem.status === "Completed";
                    return `
                    <div class="tm-schedule-task-item ${isDone ? "completed" : ""}" draggable="true" data-drag-task="${tItem.id}" data-edit="${tItem.id}" title="${esc(tItem.title)}">
                      <div class="tm-schedule-task-main">
                        <button class="tm-task-check-btn ${isDone ? "done" : ""}" data-toggle="${tItem.id}" style="width:16px; height:16px;">${isDone ? icon("check") : ""}</button>
                        <span class="tm-schedule-task-title">${esc(tItem.title)}</span>
                      </div>
                      <div class="tm-schedule-task-meta">
                        ${tItem.courseName ? `<span class="tm-course-tag-mini" style="background:${esc(tItem.courseColor || "var(--tm-primary)")}22; color:${esc(tItem.courseColor || "var(--tm-primary)")};">${esc(tItem.courseName)}</span>` : ""}
                        ${tItem.dueTime ? `<span class="tm-schedule-task-time">${formatTime(tItem.dueTime)}</span>` : ""}
                      </div>
                    </div>
                  `;
                  }).join("") || `<span class="tm-schedule-tasks-empty">${state.lang === "ar" ? "لا توجد مهام" : "No tasks"}</span>`}
                </div>
              </div>

              <div class="tm-schedule-col-actions">
                <button class="tm-btn-secondary tm-schedule-col-btn" data-add-sched-day="${dayInt}" title="${t("addScheduleItem")}">
                  + ${state.lang === "ar" ? "محاضرة" : "Class"}
                </button>
                <button class="tm-btn-secondary tm-schedule-col-btn" data-add-task-day="${dateKey}" title="${t("addTask")}">
                  + ${state.lang === "ar" ? "مهمة" : "Task"}
                </button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </section>
  `;

  page.querySelector("#sched-to-cal-btn")?.addEventListener("click", () => {
    state.calendarDate = new Date(state.scheduleDate || new Date());
    state.calendarMode = "week";
    state.view = "calendar";
    appView();
  });

  page.querySelectorAll("[data-sched-jump-day]").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      state.calendarDate = new Date(btn.dataset.schedJumpDay + "T12:00:00");
      state.calendarMode = "day";
      state.view = "calendar";
      appView();
    };
  });

  page.querySelectorAll("[data-add-task-day]").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      taskModal({ title: "", startDate: btn.dataset.addTaskDay, dueDate: btn.dataset.addTaskDay });
    };
  });

  page.querySelector("#sched-prev-week").onclick = () => {
    const d = new Date(state.scheduleDate || new Date());
    d.setDate(d.getDate() - 7);
    state.scheduleDate = d;
    renderCurrent();
  };
  page.querySelector("#sched-current-week").onclick = () => {
    state.scheduleDate = new Date();
    renderCurrent();
  };
  page.querySelector("#sched-next-week").onclick = () => {
    const d = new Date(state.scheduleDate || new Date());
    d.setDate(d.getDate() + 7);
    state.scheduleDate = d;
    renderCurrent();
  };

  page.querySelector("#btn-add-schedule").onclick = () => scheduleModal();
  page.querySelectorAll("[data-add-sched-day]").forEach(btn => {
    btn.onclick = () => scheduleModal({ dayOfWeek: Number(btn.dataset.addSchedDay) });
  });
  page.querySelectorAll("[data-edit-schedule]").forEach(btn => {
    btn.onclick = () => scheduleModal(state.schedule.find(s => s.id === btn.dataset.editSchedule));
  });
  page.querySelectorAll("[data-delete-schedule]").forEach(btn => {
    btn.onclick = () => deleteSchedule(btn.dataset.deleteSchedule);
  });

  bindDragAndDrop(page);
  bindTaskActions(page);
}

// -------------------------------------------------------------
// 5b. Smart Study Plan & Exam Mode
// -------------------------------------------------------------
function buildSmartStudyPlan() {
  const priorityScore = { High: 30, Medium: 15, Low: 5 };
  const todayStr = today();
  const pending = state.tasks.filter(x => x.status !== "Completed");

  const scored = pending.map(item => {
    let urgency = 0;
    if (item.dueDate) {
      if (item.dueDate < todayStr) urgency = 60;
      else if (item.dueDate === todayStr) urgency = 45;
      else {
        const diffDays = Math.ceil((new Date(`${item.dueDate}T00:00:00`) - new Date(`${todayStr}T00:00:00`)) / 86400000);
        urgency = Math.max(0, 35 - diffDays * 3);
      }
    }
    const est = item.estimatedMinutes || 45;
    const score = urgency + (priorityScore[item.priority] || 10) + (item.category === "Exam" ? 12 : 0);
    return { task: item, score, est };
  });

  scored.sort((a, b) => b.score - a.score || a.est - b.est);

  const now = new Date();
  let cursorMins = now.getHours() * 60 + Math.ceil(now.getMinutes() / 15) * 15;
  const fmtClock = (mins) => {
    const m = ((mins % 1440) + 1440) % 1440;
    return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  };

  return scored.slice(0, 8).map(entry => {
    const startStr = fmtClock(cursorMins);
    const endStr = fmtClock(cursorMins + entry.est);
    cursorMins += entry.est + 10; // 10 min break between sessions
    return { ...entry, startStr, endStr };
  });
}

function openSmartStudyPlanModal() {
  const plan = buildSmartStudyPlan();
  const totalMins = plan.reduce((s, p) => s + p.est, 0);
  const modal = document.createElement("div");
  modal.className = "tm-modal-backdrop";
  modal.innerHTML = `
    <div class="tm-modal-card tm-smart-plan-modal">
      <div class="tm-modal-header">
        <div>
          <h2 class="tm-modal-title">${icon("wand")} <span>${t("smartPlanTitle")}</span></h2>
          <p class="tm-modal-subtitle">${t("smartPlanDesc")}</p>
        </div>
        <button type="button" class="tm-modal-close-btn" aria-label="Close">×</button>
      </div>
      <div class="tm-smart-plan-summary">
        <span>${state.lang === "ar" ? "إجمالي المهام المجدولة:" : "Scheduled Tasks:"} <strong>${plan.length}</strong></span>
        <span>${state.lang === "ar" ? "الوقت الإجمالي:" : "Total Study Time:"} <strong>${formatDurationLabel(totalMins) || "0m"}</strong></span>
      </div>
      <div class="tm-smart-plan-list">
        ${plan.length ? plan.map((slot, idx) => {
          const cd = formatDeadlineCountdown(slot.task);
          return `
            <div class="tm-smart-plan-item">
              <div class="tm-smart-plan-time">
                <span class="tm-smart-plan-step">#${idx + 1}</span>
                <strong>${slot.startStr} – ${slot.endStr}</strong>
                <small>${formatDurationLabel(slot.est)}</small>
              </div>
              <div class="tm-smart-plan-body">
                <div class="tm-smart-plan-title-row">
                  <strong>${esc(slot.task.title)}</strong>
                  ${slot.task.courseName ? `<span class="tm-course-tag" style="background:${esc(slot.task.courseColor || "var(--tm-primary)")}">${esc(slot.task.courseName)}</span>` : ""}
                </div>
                <div class="tm-smart-plan-meta">
                  <span class="tm-badge ${priorityClass(slot.task.priority)}">${priorityLabels[uiLang()][slot.task.priority] || slot.task.priority}</span>
                  ${cd ? `<span class="tm-countdown-pill ${cd.tier}">${esc(cd.text)}</span>` : ""}
                </div>
              </div>
              <button type="button" class="tm-btn-primary tm-smart-focus-btn" data-plan-pomo="${slot.task.id}">
                ${icon("pomodoro")} <span>${t("startFocus")}</span>
              </button>
            </div>
          `;
        }).join("") : `
          <div class="tm-empty-state">
            ${icon("check")}
            <p>${t("noTasksToPlan")}</p>
          </div>
        `}
      </div>
    </div>
  `;
  document.body.append(modal);
  const close = () => modal.remove();
  modal.onclick = e => { if (e.target === modal) close(); };
  modal.querySelector(".tm-modal-close-btn").onclick = close;
  modal.querySelectorAll("[data-plan-pomo]").forEach(btn => {
    btn.onclick = () => {
      state.pomodoro.selectedTaskId = btn.dataset.planPomo;
      state.view = "pomodoro";
      close();
      appView();
    };
  });
}

function examModeView(page) {
  const exams = state.tasks
    .filter(x => x.category === "Exam")
    .sort((a, b) => (a.dueDate || "9999-12-31").localeCompare(b.dueDate || "9999-12-31"));

  const isAr = state.lang === "ar";
  const todayStr = today();

  page.innerHTML = `
    <section class="tm-card tm-tasks-section">
      <div class="tm-tasks-header">
        <div>
          <h2>${t("examMode")}</h2>
          <p>${t("examModeDesc")}</p>
        </div>
        <button type="button" class="tm-btn-primary" id="btn-add-exam">+ ${t("addExam")}</button>
      </div>

      ${exams.length ? `
        <div class="tm-exams-grid">
          ${exams.map(exam => {
            const subs = exam.subtasks || [];
            const subDone = subs.filter(s => s.isCompleted).length;
            const courseTasks = exam.courseId ? state.tasks.filter(tItem => tItem.courseId === exam.courseId && tItem.id !== exam.id) : [];
            const courseDone = courseTasks.filter(tItem => tItem.status === "Completed").length;
            const readiness = exam.status === "Completed"
              ? 100
              : subs.length > 0
                ? Math.round((subDone / subs.length) * 100)
                : courseTasks.length > 0
                  ? Math.round((courseDone / courseTasks.length) * 100)
                  : (exam.status === "InProgress" ? 50 : 15);

            const cd = formatDeadlineCountdown(exam);
            const estTotal = exam.estimatedMinutes || 120;
            const daysLeft = exam.dueDate
              ? Math.max(1, Math.ceil((new Date(`${exam.dueDate}T00:00:00`) - new Date(`${todayStr}T00:00:00`)) / 86400000))
              : 3;
            const dailyTarget = Math.max(15, Math.ceil(estTotal / daysLeft));
            const nextSub = subs.find(s => !s.isCompleted);

            return `
              <article class="tm-card tm-exam-card" style="border-top: 4px solid ${esc(exam.courseColor || "var(--tm-primary)")};">
                <div class="tm-exam-card-top">
                  <div>
                    ${exam.courseName ? `<span class="tm-course-tag" style="background:${esc(exam.courseColor || "var(--tm-primary)")}">${esc(exam.courseName)}</span>` : ""}
                    <h3 class="tm-exam-title">${esc(exam.title)}</h3>
                  </div>
                  ${cd ? `<span class="tm-countdown-pill ${cd.tier}">${esc(cd.text)}</span>` : ""}
                </div>

                <div class="tm-exam-readiness">
                  <div class="tm-exam-readiness-row">
                    <span>${t("readiness")}</span>
                    <strong>${readiness}%</strong>
                  </div>
                  <div class="tm-progress-bar-container" style="max-width:100%; height:8px;">
                    <div class="tm-progress-bar-fill" style="width:${readiness}%; background:${esc(exam.courseColor || "var(--tm-primary)")};"></div>
                  </div>
                </div>

                <div class="tm-exam-plan-box">
                  <div class="tm-exam-plan-title">${t("suggestedPlan")}</div>
                  <p class="tm-exam-plan-text">
                    ${isAr
                      ? `ذاكر حوالي <strong>${formatDurationLabel(dailyTarget)}</strong> يومياً على مدار <strong>${daysLeft} يوم</strong>${nextSub ? ` — ابدأ بـ: "${esc(nextSub.title)}"` : ""}.`
                      : `Study ~<strong>${formatDurationLabel(dailyTarget)}</strong>/day over <strong>${daysLeft} day(s)</strong>${nextSub ? ` — Next: "${esc(nextSub.title)}"` : ""}.`}
                  </p>
                </div>

                <div class="tm-exam-card-actions">
                  <button type="button" class="tm-btn-primary" data-pomo="${exam.id}">${icon("pomodoro")} <span>${t("startFocus")}</span></button>
                  <button type="button" class="tm-btn-secondary" data-edit="${exam.id}">${icon("edit")} <span>${t("editTask")}</span></button>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      ` : `
        <div class="tm-empty-state">
          ${icon("exams")}
          <p>${t("noExamsYet")}</p>
        </div>
      `}
    </section>
  `;

  page.querySelector("#btn-add-exam")?.addEventListener("click", () => taskModal({ category: "Exam" }));
  bindTaskActions(page);
}

// -------------------------------------------------------------
// 6. Pomodoro Timer View
// -------------------------------------------------------------
const POMO_RING = 2 * Math.PI * 96;

function pomoPhaseSeconds(mode = state.pomodoro.mode) {
  const p = state.pomodoro;
  if (mode === "longBreak") return p.longBreakMinutes * 60;
  if (mode === "break") return p.breakMinutes * 60;
  return p.workMinutes * 60;
}

function pomoDisplaySeconds() {
  const p = state.pomodoro;
  if (p.isRunning && p.endsAt) return Math.max(0, Math.ceil((p.endsAt - Date.now()) / 1000));
  return Math.max(0, p.remaining);
}

function formatPomoClock(total) {
  const safe = Math.max(0, total);
  const mm = String(Math.floor(safe / 60)).padStart(2, "0");
  const ss = String(safe % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function pomoStatusLabel() {
  const mode = state.pomodoro.mode;
  if (mode === "longBreak") return t("longBreakTime");
  if (mode === "break") return t("breakTime");
  return t("workTime");
}

function pomoRingOffset() {
  const total = Math.max(1, pomoPhaseSeconds());
  const left = pomoDisplaySeconds();
  return POMO_RING * (1 - Math.min(1, left / total));
}

function savePomoPrefs() {
  const p = state.pomodoro;
  localStorage.setItem("taskmate.pomo", JSON.stringify({
    workMinutes: p.workMinutes,
    breakMinutes: p.breakMinutes,
    longBreakMinutes: p.longBreakMinutes
  }));
}

function showToast(message, type = "success") {
  const el = document.querySelector("#tm-toast");
  if (!el) return;
  el.className = `tm-toast ${type}`;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => { el.hidden = true; }, 4200);
}

function pomoChime() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch {
    // Audio is optional.
  }
}

function playReminderChime() {
  if (!state.notificationSoundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
    gain.connect(ctx.destination);
    [740, 988].forEach((frequency, index) => {
      const oscillator = ctx.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + index * 0.2);
      oscillator.connect(gain);
      oscillator.start(ctx.currentTime + index * 0.2);
      oscillator.stop(ctx.currentTime + 0.18 + index * 0.2);
    });
    setTimeout(() => ctx.close(), 1000);
  } catch {
    // Browser audio is optional and can be blocked until the user interacts with the page.
  }
}

function notifyDueReminders(reminders) {
  const due = reminders.filter(reminder => reminder.isDue);
  if (!due.length) return;
  const storageKey = "taskmate.playedReminderIds";
  let played;
  try { played = new Set(JSON.parse(sessionStorage.getItem(storageKey) || "[]")); }
  catch { played = new Set(); }
  const reminderKey = item => `${item.taskId}:${item.reminderDateTime}`;
  const newItems = due.filter(reminder => !played.has(reminderKey(reminder)));
  if (!newItems.length) return;
  newItems.forEach(reminder => played.add(reminderKey(reminder)));
  sessionStorage.setItem(storageKey, JSON.stringify([...played]));
  playReminderChime();
  const names = newItems.slice(0, 2).map(reminder => reminder.title).join(", ");
  showToast(state.lang === "ar" ? `لديك تذكير مستحق: ${names}` : `Reminder due: ${names}`, "warning");
}

async function refreshReminderNotifications() {
  if (!getToken()) return;
  try {
    const token = getToken();
    const reminders = await api("/api/reminders", { token });
    if (token !== getToken()) return;
    state.reminders = reminders || [];
    const badge = root.querySelector("#bell-toggle .tm-bell-badge");
    if (badge) {
      badge.textContent = state.reminders.length;
      badge.hidden = state.reminders.length === 0;
    }
    notifyDueReminders(state.reminders);
  } catch {
    // The next regular data load will retry.
  }
}

function pomoFloatHtml() {
  const p = state.pomodoro;
  const midSession = p.remaining < pomoPhaseSeconds() && p.remaining > 0;
  const show = state.view !== "pomodoro" && (p.isRunning || midSession);
  if (!show) return "";
  const isBreak = p.mode !== "work";
  const clock = formatPomoClock(pomoDisplaySeconds());
  return `
    <aside class="tm-pomo-side-dock ${isBreak ? "break" : "work"} ${p.isRunning ? "running" : ""}" id="tm-pomo-side-dock" aria-label="${t("pomodoro")}">
      <button type="button" class="tm-pomo-side-main" data-action="open-pomodoro" title="${t("pomodoroTimer")}">
        <span class="tm-pomo-side-pulse"></span>
        <span class="tm-pomo-side-icon">${icon("pomodoro")}</span>
        <div class="tm-pomo-side-meta">
          <span class="tm-pomo-side-status">${pomoStatusLabel()}</span>
          <strong class="tm-pomo-side-time" id="float-pomo-time">${clock}</strong>
        </div>
      </button>
      <div class="tm-pomo-side-controls">
        <button type="button" class="tm-pomo-side-btn play-pause ${p.isRunning ? "running" : ""}" data-action="pomo-toggle" title="${p.isRunning ? t("pause") : t("start")}">
          ${p.isRunning ? icon("pause") : icon("play")}
        </button>
        <button type="button" class="tm-pomo-side-btn" data-action="pomo-reset" title="${t("reset")}">
          ${icon("reset")}
        </button>
      </div>
    </aside>
  `;
}

function updatePomodoroUI() {
  const clock = formatPomoClock(pomoDisplaySeconds());
  const statusText = pomoStatusLabel();
  const isRunning = state.pomodoro.isRunning;
  const isBreak = state.pomodoro.mode !== "work";

  const digits = document.querySelector("#pomo-digits");
  const status = document.querySelector("#pomo-status");
  const ring = document.querySelector("#pomo-ring-progress");
  if (digits) digits.textContent = clock;
  if (status) status.textContent = statusText;
  if (ring) ring.setAttribute("stroke-dashoffset", String(pomoRingOffset()));

  const floatTime = document.querySelector("#float-pomo-time");
  const floatStatus = document.querySelector(".tm-pomo-side-status");
  const floatToggle = document.querySelector(".tm-pomo-side-btn.play-pause");
  const sideDock = document.querySelector("#tm-pomo-side-dock");
  if (floatTime) floatTime.textContent = clock;
  if (floatStatus) floatStatus.textContent = statusText;
  if (floatToggle) {
    floatToggle.innerHTML = isRunning ? icon("pause") : icon("play");
    floatToggle.title = isRunning ? t("pause") : t("start");
    floatToggle.classList.toggle("running", isRunning);
  }
  if (sideDock) {
    sideDock.classList.toggle("running", isRunning);
    sideDock.classList.toggle("work", !isBreak);
    sideDock.classList.toggle("break", isBreak);
  }

  if (isRunning) {
    document.title = `${clock} · ${statusText} · TaskMate`;
  } else if (document.title.includes("· TaskMate")) {
    document.title = "TaskMate";
  }
}

function pomodoroView(page) {
  const p = state.pomodoro;
  const clock = formatPomoClock(pomoDisplaySeconds());
  const cycle = p.completedFocus % 4;
  const isBreak = p.mode !== "work";
  const isPreset = (w, b, l) => p.workMinutes === w && p.breakMinutes === b && p.longBreakMinutes === l;
  const roundText = state.lang === "ar"
    ? `الجولة ${cycle + 1} من 4`
    : `Round ${cycle + 1} of 4`;

  page.innerHTML = `
    <div class="tm-pomo-layout">
      <div class="tm-card tm-pomodoro-panel ${isBreak ? "is-break" : "is-work"}">
        <div class="tm-pomo-header">
          <div>
            <h2 class="tm-pomo-title">${t("pomodoroTimer")}</h2>
            <p class="tm-pomo-subtitle">${t("pomodoroDesc")}</p>
          </div>
        </div>

        <div class="tm-pomo-mode-tabs" role="tablist" aria-label="Timer mode">
          <button type="button" class="tm-pomo-mode-tab ${p.mode === "work" ? "active" : ""}" data-pomo-mode="work">${t("workTime")}</button>
          <button type="button" class="tm-pomo-mode-tab ${p.mode === "break" ? "active" : ""}" data-pomo-mode="break">${t("breakTime")}</button>
          <button type="button" class="tm-pomo-mode-tab ${p.mode === "longBreak" ? "active" : ""}" data-pomo-mode="longBreak">${t("longBreakTime")}</button>
        </div>

        <div class="tm-pomo-ring-wrap ${isBreak ? "break-mode" : ""} ${p.isRunning ? "is-running" : ""}">
          <svg class="tm-pomo-ring" viewBox="0 0 220 220" aria-hidden="true">
            <circle class="tm-pomo-ring-track" cx="110" cy="110" r="96"></circle>
            <circle id="pomo-ring-progress" class="tm-pomo-ring-progress" cx="110" cy="110" r="96"
              stroke-dasharray="${POMO_RING}" stroke-dashoffset="${pomoRingOffset()}"></circle>
          </svg>
          <div class="tm-pomo-ring-center">
            <span class="tm-pomodoro-status" id="pomo-status">${pomoStatusLabel()}</span>
            <div class="tm-pomodoro-digits" id="pomo-digits">${clock}</div>
          </div>
        </div>

        <div class="tm-pomo-cycle-row" title="${t("pomoSessions")}">
          <div class="tm-pomo-dots">
            ${[0, 1, 2, 3].map(i => `<span class="tm-pomo-dot ${i < cycle ? "done" : ""}"></span>`).join("")}
          </div>
          <span class="tm-pomo-cycle-label">${roundText}</span>
        </div>

        <div class="tm-pomodoro-controls">
          <button class="tm-btn-primary tm-pomo-play-btn" id="pomo-toggle">
            ${p.isRunning ? icon("pause") : icon("play")} <span>${p.isRunning ? t("pause") : t("start")}</span>
          </button>
          <button class="tm-btn-secondary tm-pomo-sec-btn" id="pomo-reset">
            ${icon("reset")} <span>${t("reset")}</span>
          </button>
          <button class="tm-btn-secondary tm-pomo-sec-btn" id="pomo-skip">
            <span>${t("skip")}</span>
          </button>
        </div>
      </div>

      <div class="tm-card tm-pomo-side">
        <div class="tm-pomo-side-section">
          <h3 class="tm-pomo-side-heading">${t("customTimes")}</h3>
          <div class="tm-pomo-presets">
            <button type="button" class="tm-pomo-preset ${isPreset(25, 5, 15) ? "active" : ""}" data-work="25" data-break="5" data-long="15">${t("presetClassic")}</button>
            <button type="button" class="tm-pomo-preset ${isPreset(50, 10, 20) ? "active" : ""}" data-work="50" data-break="10" data-long="20">${t("presetDeep")}</button>
            <button type="button" class="tm-pomo-preset ${isPreset(15, 5, 10) ? "active" : ""}" data-work="15" data-break="5" data-long="10">${t("presetSprint")}</button>
          </div>
          <div class="tm-pomo-times">
            <label>${t("workMinutes")}
              <input id="pomo-work-min" class="tm-modal-input" type="number" min="1" max="180" value="${p.workMinutes}">
            </label>
            <label>${t("breakMinutes")}
              <input id="pomo-break-min" class="tm-modal-input" type="number" min="1" max="60" value="${p.breakMinutes}">
            </label>
            <label>${t("longBreakMinutes")}
              <input id="pomo-long-min" class="tm-modal-input" type="number" min="1" max="60" value="${p.longBreakMinutes}">
            </label>
          </div>
          <button class="tm-btn-secondary tm-pomo-apply-btn" id="pomo-apply-times">${t("applyTimes")}</button>
        </div>

        <div class="tm-pomo-side-section tm-pomodoro-task-picker">
          <label class="tm-pomo-task-label" for="pomo-task-select">
            ${t("selectTaskForPomo")}
          </label>
          <select id="pomo-task-select" class="tm-select" style="width:100%;">
            <option value="">${t("noneTask")}</option>
            ${state.tasks.filter(item => item.status !== "Completed").map(item => `
              <option value="${item.id}" ${p.selectedTaskId === item.id ? "selected" : ""}>${esc(item.title)}</option>
            `).join("")}
          </select>
          ${p.selectedTaskId ? `
            <button class="tm-btn-primary tm-pomo-log-btn" id="pomo-log-btn">
              + ${t("logSession")} (${p.workMinutes} ${state.lang === "ar" ? "دقيقة" : "min"})
            </button>
          ` : ""}
        </div>
      </div>
    </div>
  `;

  page.querySelectorAll("[data-pomo-mode]").forEach(btn => {
    btn.onclick = () => {
      const nextMode = btn.dataset.pomoMode;
      if (state.pomodoro.mode === nextMode) return;
      if (state.pomodoro.timerId) {
        clearInterval(state.pomodoro.timerId);
        state.pomodoro.timerId = null;
      }
      state.pomodoro.isRunning = false;
      state.pomodoro.endsAt = null;
      state.pomodoro.mode = nextMode;
      state.pomodoro.remaining = pomoPhaseSeconds(nextMode);
      renderCurrent();
      updatePomodoroUI();
    };
  });

  page.querySelector("#pomo-toggle").onclick = togglePomodoro;
  page.querySelector("#pomo-reset").onclick = resetPomodoro;
  page.querySelector("#pomo-skip").onclick = () => finishPomodoroPhase(true);
  page.querySelector("#pomo-task-select").onchange = (e) => {
    state.pomodoro.selectedTaskId = e.target.value;
    pomodoroView(page);
  };
  page.querySelector("#pomo-log-btn")?.addEventListener("click", () => logCurrentPomodoro());
  page.querySelectorAll(".tm-pomo-preset").forEach(btn => {
    btn.onclick = () => applyPomoTimes(Number(btn.dataset.work), Number(btn.dataset.break), Number(btn.dataset.long));
  });
  page.querySelector("#pomo-apply-times").onclick = () => {
    applyPomoTimes(
      Number(page.querySelector("#pomo-work-min").value),
      Number(page.querySelector("#pomo-break-min").value),
      Number(page.querySelector("#pomo-long-min").value)
    );
  };
}

function applyPomoTimes(work, shortBreak, longBreak) {
  const p = state.pomodoro;
  const clamp = (value, min, max, fallback) => {
    const n = Number(value);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : fallback;
  };
  p.workMinutes = clamp(work, 1, 180, p.workMinutes);
  p.breakMinutes = clamp(shortBreak, 1, 60, p.breakMinutes);
  p.longBreakMinutes = clamp(longBreak, 1, 60, p.longBreakMinutes);
  savePomoPrefs();
  if (!p.isRunning) {
    p.remaining = pomoPhaseSeconds();
    p.endsAt = null;
  }
  renderCurrent();
  updatePomodoroUI();
}

function togglePomodoro() {
  const p = state.pomodoro;
  if (p.isRunning) {
    p.remaining = pomoDisplaySeconds();
    clearInterval(p.intervalId);
    p.intervalId = null;
    p.isRunning = false;
    p.endsAt = null;
  } else {
    p.isRunning = true;
    p.endsAt = Date.now() + pomoDisplaySeconds() * 1000;
    clearInterval(p.intervalId);
    p.intervalId = setInterval(tickPomodoro, 250);
  }
  if (state.view === "pomodoro") renderCurrent();
  else appView();
  updatePomodoroUI();
}

function resetPomodoro() {
  const p = state.pomodoro;
  clearInterval(p.intervalId);
  p.intervalId = null;
  p.isRunning = false;
  p.mode = "work";
  p.remaining = p.workMinutes * 60;
  p.endsAt = null;
  p.completedFocus = 0;
  document.title = "TaskMate";
  if (state.view === "pomodoro") renderCurrent();
  else appView();
  updatePomodoroUI();
}

function tickPomodoro() {
  const p = state.pomodoro;
  if (!p.isRunning) return;
  const left = pomoDisplaySeconds();
  p.remaining = left;
  if (left <= 0) {
    finishPomodoroPhase(false);
    return;
  }
  updatePomodoroUI();
}

function finishPomodoroPhase(skipped) {
  const p = state.pomodoro;
  clearInterval(p.intervalId);
  p.intervalId = null;
  p.isRunning = false;
  p.endsAt = null;
  let toast = "";

  if (p.mode === "work") {
    if (!skipped) {
      p.completedFocus += 1;
      pomoChime();
      if (p.selectedTaskId) logCurrentPomodoro(false);
      const longBreak = p.completedFocus % 4 === 0;
      toast = longBreak ? t("pomoToastLongBreak") : t("pomoToastWorkDone");
      p.mode = longBreak ? "longBreak" : "break";
    } else {
      p.mode = "break";
    }
  } else {
    if (!skipped) {
      pomoChime();
      toast = t("pomoToastBreakDone");
    }
    p.mode = "work";
  }

  p.remaining = pomoPhaseSeconds();
  if (state.view === "pomodoro") renderCurrent();
  else appView();
  updatePomodoroUI();
  if (toast) {
    showToast(toast);
    sendBrowserNotification("TaskMate Pomodoro", toast, "tm-pomo-phase");
  }
}

async function logCurrentPomodoro(notify = true) {
  const taskId = state.pomodoro.selectedTaskId;
  if (!taskId) return;
  try {
    await api(`/api/tasks/${taskId}/pomodoro`, {
      method: "POST",
      body: JSON.stringify({ minutes: state.pomodoro.workMinutes })
    });
    if (notify) {
      await loadData();
      showToast(t("sessionLogged"));
    }
  } catch (err) {
    showToast(err.message, "error");
  }
}

// -------------------------------------------------------------
// 7. Settings View (Profile, Language, Theme, Password)
// -------------------------------------------------------------
function settingsView(page) {
  const u = state.user;
  const initials = (u.name || "U")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() || "")
    .join("") || "U";

  page.innerHTML = `
    <div class="tm-profile-page">
      <!-- 1. Profile Header -->
      <section class="tm-profile-hero">
        <div class="tm-profile-user-left">
          <div class="tm-profile-avatar-lg">${esc(initials)}</div>
          <div class="tm-profile-identity">
            <div class="tm-profile-name-row">
              <h1 class="tm-profile-name">${esc(u.name)}</h1>
              <span class="tm-profile-role-pill">${t("tagline")}</span>
            </div>
            <p class="tm-profile-email">${icon("profile")} <span>${esc(u.email)}</span></p>
          </div>
        </div>

        <div class="tm-profile-hero-actions">
          <button type="button" class="tm-btn-secondary tm-profile-signout-btn" data-action="logout">
            ${icon("logout")} <span>${t("signOut")}</span>
          </button>
        </div>
      </section>

      <!-- 2. Account Information & Password Security Grid -->
      <div class="tm-settings-grid">
        <!-- Personal Info -->
        <section class="tm-profile-card">
          <div class="tm-profile-card-header">
            <div class="tm-profile-card-icon">${icon("profile")}</div>
            <div>
              <h2 class="tm-profile-card-title">${t("personalInfoTitle")}</h2>
              <p class="tm-profile-card-desc">${t("personalInfoDesc")}</p>
            </div>
          </div>
          <div id="profile-message" hidden></div>
          <form id="profile-form" class="tm-form tm-settings-form">
            <div class="tm-settings-fields">
              <div class="tm-form-group">
                <label>${t("fullName")}</label>
                <input name="name" required minlength="2" maxlength="80" value="${esc(u.name)}">
              </div>
              <div class="tm-form-group">
                <label>${t("email")}</label>
                <input name="email" type="email" required value="${esc(u.email)}">
              </div>
            </div>
            <div class="tm-settings-form-footer">
              <button class="tm-btn-primary" type="submit">${t("saveChanges")}</button>
            </div>
          </form>
        </section>

        <!-- Security & Password -->
        <section class="tm-profile-card">
          <div class="tm-profile-card-header">
            <div class="tm-profile-card-icon">${icon("spark")}</div>
            <div>
              <h2 class="tm-profile-card-title">${t("securityTitle")}</h2>
              <p class="tm-profile-card-desc">${state.user?.hasPassword === false
                ? (state.lang === "ar"
                  ? "سجّلت الدخول عبر Google. يمكنك تعيين كلمة مرور إذا أردت تسجيل الدخول بالبريد وكلمة المرور أيضاً."
                  : "You signed in with Google. Set a password if you also want to sign in with email and password.")
                : t("securityDesc")}</p>
            </div>
          </div>
          <div id="password-message" hidden></div>
          <form id="password-form" class="tm-form tm-settings-form">
            <div class="tm-settings-fields">
              ${state.user?.hasPassword === false ? "" : `
              <div class="tm-form-group">
                <label>${t("currentPassword")}</label>
                <input name="currentPassword" type="password" required placeholder="••••••••">
              </div>`}
              <div class="tm-form-group">
                <label>${t("newPassword")}</label>
                <input name="newPassword" type="password" minlength="6" required placeholder="••••••••">
              </div>
              <div class="tm-form-group">
                <label>${t("confirmNewPassword")}</label>
                <input name="confirmPassword" type="password" minlength="6" required placeholder="••••••••">
              </div>
            </div>
            <div class="tm-settings-form-footer">
              <button class="tm-btn-primary" type="submit">${state.user?.hasPassword === false
                ? (state.lang === "ar" ? "تعيين كلمة مرور" : "Set Password")
                : t("updatePassword")}</button>
            </div>
          </form>
        </section>
      </div>

      <!-- 3. Preferences (Theme & Language) -->
      <section class="tm-profile-card">
        <div class="tm-profile-card-header">
          <div class="tm-profile-card-icon">${icon("globe")}</div>
          <div>
            <h2 class="tm-profile-card-title">${t("appearanceAndLanguage")}</h2>
            <p class="tm-profile-card-desc">${state.lang === "ar" ? "اختر المظهر ولغة الواجهة المفضلة لديك." : "Choose your preferred theme and interface language."}</p>
          </div>
        </div>

        <div class="tm-prefs-grid">
          <div class="tm-form-group">
            <label>${t("theme")}</label>
            <div class="tm-choice-grid">
              <button type="button" class="tm-choice-card ${state.theme === 'light' ? 'active' : ''}" data-theme-choice="light">
                ${icon("sun")} <span>${t("lightMode")}</span>
              </button>
              <button type="button" class="tm-choice-card ${state.theme === 'dark' ? 'active' : ''}" data-theme-choice="dark">
                ${icon("moon")} <span>${t("darkMode")}</span>
              </button>
            </div>
          </div>

          <div class="tm-form-group">
            <label>${t("language")}</label>
            <div class="tm-choice-grid">
              <button type="button" class="tm-choice-card ${state.lang === 'ar' ? 'active' : ''}" data-lang-choice="ar">
                <span>العربية</span>
              </button>
              <button type="button" class="tm-choice-card ${state.lang === 'en' ? 'active' : ''}" data-lang-choice="en">
                <span>English</span>
              </button>
            </div>
          </div>
        </div>

        <div class="tm-notify-list">
          <div class="tm-notify-bar">
            <div class="tm-notify-left">
              <div class="tm-notify-icon">${icon("bell")}</div>
              <div class="tm-notify-info">
                <div class="tm-notify-title">${t("enableNotifications")}</div>
                <div class="tm-notify-desc">${t("notifyDesc")}</div>
              </div>
            </div>
            <div class="tm-notify-action">
              ${(() => {
                const perm = notificationStatus();
                if (perm === "granted") {
                  return `<span class="tm-badge status-completed">${t("notificationsOn")}</span>`;
                }
                if (perm === "denied") {
                  return `<span class="tm-badge high">${t("notificationsBlocked")}</span>`;
                }
                return `<button type="button" class="tm-btn-primary" id="btn-enable-notify">${icon("bell")} <span>${t("enableNotifications")}</span></button>`;
              })()}
            </div>
          </div>

          <div class="tm-notify-bar">
            <div class="tm-notify-left">
              <div class="tm-notify-icon">${icon("clock")}</div>
              <div class="tm-notify-info">
                <div class="tm-notify-title">${t("emailReminders")}</div>
                <div class="tm-notify-desc">${t("emailRemindersDesc")}</div>
                <div id="email-rem-status" class="tm-notify-status" hidden></div>
              </div>
            </div>
            <div class="tm-notify-action">
              <label class="tm-switch" title="${t("emailReminders")}">
                <input type="checkbox" id="email-rem-enabled" checked>
                <span class="tm-switch-track"></span>
                <span class="tm-switch-label">${state.lang === "ar" ? "مفعّل" : "Enabled"}</span>
              </label>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  page.querySelector("#btn-enable-notify")?.addEventListener("click", () => requestBrowserNotifications());

  const remEnabledEl = page.querySelector("#email-rem-enabled");
  const remStatusEl = page.querySelector("#email-rem-status");

  const showRemStatus = (msg, isError = false) => {
    if (!remStatusEl) return;
    remStatusEl.hidden = false;
    remStatusEl.style.color = isError ? "#dc2626" : "var(--tm-text-secondary)";
    remStatusEl.textContent = msg;
  };

  remEnabledEl.disabled = true;
  loadEmailPreferences(getToken()).then(pref => {
    if (!remEnabledEl.isConnected) return;
    state.emailPreferences = pref;
    remEnabledEl.disabled = false;
    if (!pref) return;
    if (remEnabledEl) remEnabledEl.checked = !!pref.enabled;
    if (!pref.smtpConfigured) showRemStatus(t("smtpNotConfiguredNote"));
  }).catch(error => showRemStatus(error.message, true));

  remEnabledEl?.addEventListener("change", async () => {
    remEnabledEl.disabled = true;
    try {
      const updated = await api("/api/reminders/email-preferences", {
        method: "PUT",
        body: JSON.stringify({
          enabled: !!remEnabledEl.checked,
          hoursBeforeDue: state.emailPreferences.hoursBeforeDue,
          timeZoneId: browserZone
        })
      });
      state.emailPreferences = updated;
      showRemStatus(updated?.smtpConfigured === false ? `${t("emailRemindersSaved")} (${t("smtpNotConfiguredNote")})` : t("emailRemindersSaved"));
    } catch (err) {
      remEnabledEl.checked = !remEnabledEl.checked;
      showRemStatus(err.message, true);
    } finally {
      remEnabledEl.disabled = false;
    }
  });

  // Bind Events in settingsView
  page.querySelectorAll("[data-theme-choice]").forEach(btn => {
    btn.onclick = () => {
      state.theme = btn.dataset.themeChoice;
      localStorage.setItem("taskmate.theme", state.theme);
      appView();
    };
  });

  page.querySelectorAll("[data-lang-choice]").forEach(btn => {
    btn.onclick = () => {
      state.lang = btn.dataset.langChoice;
      localStorage.setItem("taskmate.lang", state.lang);
      appView();
    };
  });

  const profileForm = page.querySelector("#profile-form");
  const passwordForm = page.querySelector("#password-form");
  if (profileForm) {
    bindLiveValidation(profileForm);
    profileForm.onsubmit = updateProfile;
  }
  if (passwordForm) {
    bindLiveValidation(passwordForm);
    passwordForm.onsubmit = changePassword;
  }
}

// -------------------------------------------------------------
// Modals: Task Modal (with Subtasks, Reminder, Course, Attachment, Grades)
// -------------------------------------------------------------
function taskModal(task = {}) {
  const isEdit = Boolean(task.id);
  const modal = document.createElement("div");
  modal.className = "tm-modal-backdrop";
  const draftSubtasks = [];

  const currentPriority = task.priority || "Medium";
  const currentStatus = task.status || "ToDo";
  const currentCategory = task.category || "Assignment";

  const hasExtras = Boolean(task.description || task.attachmentUrl || task.attachmentFileName);

  modal.innerHTML = `
    <div class="tm-modal-card tm-task-modal-card">
      <form id="task-modal-form">
        <div class="tm-modal-header">
          <div>
            <h2>${isEdit ? t("editTask") : t("addTask")}</h2>
            <div class="tm-modal-subtitle">
              ${isEdit 
                ? (state.lang === "ar" ? "تعديل تفاصيل ومواعيد المهمة" : "Update task details, schedule, or subtasks.") 
                : (state.lang === "ar" ? "أضف مهمة دراسية وحدد موعدها النهائي بسهولة" : "Add an assignment, exam, or study item.")}
            </div>
          </div>
          <button type="button" class="tm-modal-close-btn" title="${t("cancel")}">✕</button>
        </div>

        <div id="task-error" class="tm-alert error" hidden></div>

        <!-- Title -->
        <div class="tm-form-group">
          <label>${t("taskTitle")} *</label>
          <input class="tm-modal-input" name="title" required value="${esc(task.title || "")}" placeholder="${state.lang === 'ar' ? 'مثال: حل شيت الرياضيات رقم 3' : 'e.g. Complete Chemistry Lab Report'}" autofocus>
        </div>

        <!-- Course & Category -->
        <div class="tm-modal-grid-2">
          <div class="tm-form-group">
            <label>${t("courses")}</label>
            <select class="tm-modal-select" name="courseId" id="task-course-select">
              <option value="">-- ${t("noCourseOption")} --</option>
              ${state.courses.map(c => `
                <option value="${c.id}" ${task.courseId === c.id ? "selected" : ""}>
                  ${esc(c.code)} - ${esc(c.name)}
                </option>
              `).join("")}
            </select>
            <div id="task-course-sched-hint" style="margin-top:6px; display:none;"></div>
          </div>

          <div class="tm-form-group">
            <label>${t("category")}</label>
            <select class="tm-modal-select" name="category" id="task-category-select">
              ${Object.entries(categoryLabels[uiLang()]).map(([k, v]) => `
                <option value="${k}" ${currentCategory === k ? "selected" : ""}>${v}</option>
              `).join("")}
            </select>
          </div>
        </div>

        <!-- Priority & Status (Sleek Segmented Controls) -->
        <div class="tm-modal-grid-2">
          <div class="tm-form-group">
            <label>${t("priority")}</label>
            <div class="tm-segmented-control" id="task-priority-segments">
              <button type="button" class="tm-segment-btn ${currentPriority === 'Low' ? 'active' : ''}" data-priority="Low">
                <span class="tm-chip-dot low"></span> ${priorityLabels[uiLang()].Low}
              </button>
              <button type="button" class="tm-segment-btn ${currentPriority === 'Medium' ? 'active' : ''}" data-priority="Medium">
                <span class="tm-chip-dot medium"></span> ${priorityLabels[uiLang()].Medium}
              </button>
              <button type="button" class="tm-segment-btn ${currentPriority === 'High' ? 'active' : ''}" data-priority="High">
                <span class="tm-chip-dot high"></span> ${priorityLabels[uiLang()].High}
              </button>
            </div>
            <input type="hidden" name="priority" id="task-priority-val" value="${currentPriority}">
          </div>

          <div class="tm-form-group">
            <label>${t("status")}</label>
            <div class="tm-segmented-control" id="task-status-segments">
              <button type="button" class="tm-segment-btn ${currentStatus === 'ToDo' ? 'active' : ''}" data-status="ToDo">
                ${statusLabels[uiLang()].ToDo}
              </button>
              <button type="button" class="tm-segment-btn ${currentStatus === 'InProgress' ? 'active' : ''}" data-status="InProgress">
                ${statusLabels[uiLang()].InProgress}
              </button>
              ${isEdit ? `
                <button type="button" class="tm-segment-btn ${currentStatus === 'Completed' ? 'active' : ''}" data-status="Completed">
                  ${statusLabels[uiLang()].Completed}
                </button>
              ` : ""}
            </div>
            <input type="hidden" name="status" id="task-status-val" value="${currentStatus}">
          </div>
        </div>

        <!-- Deadline & Schedule Box -->
        <div class="tm-modal-section-box">
          <div class="tm-modal-section-head">
            <span class="tm-modal-section-title">${icon("calendar")} ${state.lang === "ar" ? "الموعد النهائي والتذكير" : "Deadline & Reminder"}</span>
            <div class="tm-est-chips" id="task-deadline-chips">
              <button type="button" class="tm-est-chip" data-due-offset="0">${state.lang === "ar" ? "اليوم" : "Today"}</button>
              <button type="button" class="tm-est-chip" data-due-offset="1">${state.lang === "ar" ? "غداً" : "Tomorrow"}</button>
              <button type="button" class="tm-est-chip" data-due-offset="3">${state.lang === "ar" ? "+3 أيام" : "+3 Days"}</button>
              <button type="button" class="tm-est-chip" data-due-offset="7">${state.lang === "ar" ? "+أسبوع" : "+1 Week"}</button>
            </div>
          </div>

          <div class="tm-modal-grid-2">
            <div class="tm-form-group">
              <label>${t("dueDate")}</label>
              <input class="tm-modal-input" name="dueDate" id="task-due-date-input" type="date" value="${esc(task.dueDate || "")}">
            </div>
            <div class="tm-form-group">
              <label>${t("dueTimeOptional")}</label>
              <input class="tm-modal-input" name="dueTime" id="task-due-time-input" type="time" value="${esc(task.dueTime ? String(task.dueTime).slice(0, 5) : "")}">
            </div>
          </div>

          <div class="tm-modal-grid-2" style="margin-top:10px;">
            <div class="tm-form-group">
              <label>${t("startDateOptional")}</label>
              <input class="tm-modal-input" name="startDate" type="date" value="${esc(task.startDate || "")}">
            </div>
            <div class="tm-form-group">
              <label>${t("reminder")}</label>
              <select class="tm-modal-select" name="reminderMinutesBefore">
                <option value="">${t("noReminder")}</option>
                <option value="15" ${task.reminderMinutesBefore === 15 ? "selected" : ""}>${t("reminder15Min")}</option>
                <option value="30" ${task.reminderMinutesBefore === 30 ? "selected" : ""}>${t("reminder30Min")}</option>
                <option value="60" ${task.reminderMinutesBefore === 60 ? "selected" : ""}>${t("reminder1Hour")}</option>
                <option value="120" ${task.reminderMinutesBefore === 120 ? "selected" : ""}>${t("reminder2Hours")}</option>
                <option value="1440" ${task.reminderMinutesBefore === 1440 ? "selected" : ""}>${t("reminder1Day")}</option>
                <option value="2880" ${task.reminderMinutesBefore === 2880 ? "selected" : ""}>${t("reminder2Days")}</option>
              </select>
            </div>
          </div>
        </div>

        <div class="tm-modal-grid-2">
          <div class="tm-form-group">
            <label for="expected-grade">${t("expectedGrade")} (%)</label>
            <input class="tm-modal-input" name="expectedGrade" id="expected-grade" type="number" min="0" max="100" step="0.01" value="${esc(task.expectedGrade ?? "")}">
          </div>
          <div class="tm-form-group">
            <label for="actual-grade">${t("actualGrade")} (%)</label>
            <input class="tm-modal-input" name="actualGrade" id="actual-grade" type="number" min="0" max="100" step="0.01" value="${esc(task.actualGrade ?? "")}">
          </div>
        </div>

        <!-- Estimated Time -->
        <div class="tm-form-group">
          <label>${t("estimatedTime")}</label>
          <div class="tm-est-chips" id="task-est-chips">
            <button type="button" class="tm-est-chip ${!task.estimatedMinutes ? "active" : ""}" data-est="">${t("noEstimate")}</button>
            <button type="button" class="tm-est-chip ${task.estimatedMinutes === 30 ? "active" : ""}" data-est="30">${formatDurationLabel(30)}</button>
            <button type="button" class="tm-est-chip ${task.estimatedMinutes === 60 ? "active" : ""}" data-est="60">${formatDurationLabel(60)}</button>
            <button type="button" class="tm-est-chip ${task.estimatedMinutes === 120 ? "active" : ""}" data-est="120">${formatDurationLabel(120)}</button>
            <button type="button" class="tm-est-chip ${task.estimatedMinutes === 180 ? "active" : ""}" data-est="180">${formatDurationLabel(180)}</button>
            <input type="number" min="5" max="1440" step="5" class="tm-modal-input tm-est-custom" id="task-est-custom" placeholder="${state.lang === "ar" ? "دقيقة" : "min"}" value="${task.estimatedMinutes && ![30, 60, 120, 180].includes(task.estimatedMinutes) ? task.estimatedMinutes : ""}">
          </div>
          <input type="hidden" name="estimatedMinutes" id="task-est-val" value="${task.estimatedMinutes || ""}">
        </div>

        <!-- Subtasks Checklist -->
        <div class="tm-form-group">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2px;">
            <label style="margin:0;">${t("subtasks")}</label>
            <span style="font-size:0.75rem; color:var(--tm-text-muted);" id="subtasks-count-badge">
              ${isEdit ? (task.subtasks?.length || 0) : 0} ${t("tasksShort")}
            </span>
          </div>

          <div style="display:flex; gap:8px;">
            <input id="new-subtask-title" maxlength="200" class="tm-modal-input" placeholder="${t("subtaskPlaceholder")}">
            <button type="button" id="btn-add-sub" class="tm-btn-secondary" style="white-space:nowrap; padding:8px 14px;">+ ${t("addSubtask")}</button>
          </div>

          <div class="tm-subtasks-list-modal" id="subtasks-container" style="margin-top:6px;">
            ${isEdit ? (task.subtasks || []).map(s => `
              <div class="tm-subtask-modal-item ${s.isCompleted ? "completed" : ""}">
                <div class="tm-subtask-left">
                  <input type="checkbox" data-sub-toggle="${s.id}" ${s.isCompleted ? "checked" : ""}>
                  <span>${esc(s.title)}</span>
                </div>
                <button type="button" class="tm-subtask-del-btn" data-sub-del="${s.id}" title="${state.lang === 'ar' ? 'حذف' : 'Delete'}">✕</button>
              </div>
            `).join("") : ""}
          </div>
        </div>

        <!-- Collapsible Notes & Attachments -->
        <details class="tm-modal-more" ${hasExtras ? "open" : ""}>
          <summary>${state.lang === "ar" ? "ملاحظات ومرفقات إضافية (اختياري)" : "Notes & Attachments (Optional)"}</summary>
          <div class="tm-modal-more-body">
            <div class="tm-form-group">
              <label>${t("notes")}</label>
              <textarea class="tm-modal-textarea" name="description" rows="2" placeholder="${t("taskDescPlaceholder")}">${esc(task.description || "")}</textarea>
            </div>

            <div class="tm-modal-grid-2">
              <div class="tm-form-group">
                <label>${t("attachmentUrl")}</label>
                <input class="tm-modal-input" name="attachmentUrl" type="url" placeholder="${t("attachmentUrlPlaceholder")}" value="${esc(task.attachmentUrl || "")}">
              </div>
              <div class="tm-form-group">
                <label>${t("attachmentFile")}</label>
                <div class="tm-file-upload-box">
                  <input type="file" id="task-attachment-file" accept=".pdf,image/png,image/jpeg,image/webp" class="tm-file-input">
                  ${isEdit && task.attachmentFileName ? `
                    <div class="tm-file-current" id="task-current-file">
                      <button type="button" class="tm-attachment-link" data-open-file-modal="${task.id}">${icon("paperclip")} <span>${esc(task.attachmentFileName)}</span></button>
                      <button type="button" class="tm-subtask-del-btn" id="btn-remove-attachment" title="${t("removeFile")}">×</button>
                    </div>
                  ` : `<div class="tm-file-hint">${t("uploadPdfOrImage")}</div>`}
                </div>
              </div>
            </div>
          </div>
        </details>

        <!-- Footer -->
        <div class="tm-modal-footer">
          <button type="button" class="tm-btn-secondary" id="modal-cancel">${t("cancel")}</button>
          <button class="tm-btn-primary" type="submit">${isEdit ? t("saveChanges") : t("saveTask")}</button>
        </div>
      </form>
    </div>
  `;

  document.body.append(modal);
  let checklistChanged = false;
  let busy = false;
  let needsRefresh = false;
  const close = () => {
    if (busy) return;
    modal.remove();
    // Existing checklist changes are saved immediately, even when the edit is cancelled.
    if (checklistChanged) loadData();
  };
  modal.onclick = (e) => { if (e.target === modal) close(); };
  modal.querySelector(".tm-modal-close-btn").onclick = close;
  modal.querySelector("#modal-cancel").onclick = close;

  const form = modal.querySelector("#task-modal-form");
  bindLiveValidation(form);

  // Retain valid offsets saved by API clients even when they are not one of the presets.
  const reminder = form.elements.namedItem("reminderMinutesBefore");
  if (task.reminderMinutesBefore != null && reminder.value === "") {
    const minutes = String(task.reminderMinutesBefore);
    reminder.add(new Option(minutes + (state.lang === "ar" ? " دقيقة" : " min"), minutes, true, true));
  }

  if (task.reminderDateTime) {
    const label = new Date(task.reminderDateTime).toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US");
    reminder.add(new Option(label, "absolute", true, true));
  }
  const defaultMinutes = (state.emailPreferences?.hoursBeforeDue || 24) * 60;
  if (![...reminder.options].some(option => option.value === String(defaultMinutes))) {
    reminder.add(new Option(defaultMinutes + (state.lang === "ar" ? " دقيقة" : " min"), String(defaultMinutes)));
  }

  // Estimated time chips
  const estValInput = modal.querySelector("#task-est-val");
  const estCustomInput = modal.querySelector("#task-est-custom");
  modal.querySelectorAll("#task-est-chips .tm-est-chip").forEach(btn => {
    btn.onclick = () => {
      modal.querySelectorAll("#task-est-chips .tm-est-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      estValInput.value = btn.dataset.est;
      if (estCustomInput) estCustomInput.value = "";
    };
  });
  if (estCustomInput) {
    estCustomInput.oninput = () => {
      modal.querySelectorAll("#task-est-chips .tm-est-chip").forEach(b => b.classList.remove("active"));
      estValInput.value = estCustomInput.value.trim();
    };
  }

  // Existing file attachment handlers
  const openFileModalBtn = modal.querySelector("[data-open-file-modal]");
  if (openFileModalBtn) {
    openFileModalBtn.onclick = () => openTaskAttachment(task.id, task.attachmentFileName);
  }
  const removeFileBtn = modal.querySelector("#btn-remove-attachment");
  if (removeFileBtn) {
    removeFileBtn.onclick = async () => {
      removeFileBtn.disabled = true;
      try {
        await api(`/api/tasks/${task.id}/attachment`, { method: "DELETE" });
        modal.querySelector("#task-current-file")?.remove();
        await loadData();
      } catch (err) {
        showToast(err.message, "error");
        removeFileBtn.disabled = false;
      }
    };
  }

  // Quick deadline offset chips
  const dueDateInput = modal.querySelector("#task-due-date-input");
  modal.querySelectorAll("#task-deadline-chips [data-due-offset]").forEach(btn => {
    btn.onclick = () => {
      const offset = Number(btn.dataset.dueOffset) || 0;
      const dt = new Date();
      dt.setDate(dt.getDate() + offset);
      if (dueDateInput) dueDateInput.value = dateKey(dt);
      modal.querySelectorAll("#task-deadline-chips [data-due-offset]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    };
  });

  // Priority segment selector
  modal.querySelectorAll("#task-priority-segments .tm-segment-btn").forEach(btn => {
    btn.onclick = () => {
      modal.querySelectorAll("#task-priority-segments .tm-segment-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      modal.querySelector("#task-priority-val").value = btn.dataset.priority;
    };
  });

  const setStatus = status => {
    modal.querySelector("#task-status-val").value = status;
    modal.querySelectorAll("#task-status-segments [data-status]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.status === status);
    });
  };
  modal.querySelectorAll("#task-status-segments [data-status]").forEach(btn => {
    btn.onclick = () => setStatus(btn.dataset.status);
  });

  // Serialize parent and child writes. Never submit a stale parent during a refresh.
  const setBusy = value => {
    busy = value;
    form.querySelectorAll("[type=submit], #btn-add-sub, #new-subtask-title, [data-sub-toggle], [data-sub-del], [data-status], #modal-cancel, .tm-modal-close-btn")
      .forEach(control => { control.disabled = value; });
  };
  async function refreshChecklist() {
    const updated = await api(`/api/tasks/${task.id}`);
    // Keep an unsaved manual selection unless the server changed the parent status.
    if (updated.status !== task.status) setStatus(updated.status);
    Object.assign(task, updated);
    renderSubtasksInModal(modal, task);
    needsRefresh = false;
  }
  async function changeChecklist(suffix, options) {
    if (busy) return;
    setBusy(true);
    try {
      await api(`/api/tasks/${task.id}/subtasks${suffix}`, options);
      checklistChanged = true;
      needsRefresh = true;
      if (options.method === "POST") subInput.value = "";
      await refreshChecklist();
    } catch (err) {
      renderSubtasksInModal(modal, task);
      showFormError(form, err, modal.querySelector("#task-error"));
    } finally {
      setBusy(false);
    }
  }

  // Subtask handlers
  const addSubBtn = modal.querySelector("#btn-add-sub");
  const subInput = modal.querySelector("#new-subtask-title");

  const updateSubBadge = (count) => {
    const badge = modal.querySelector("#subtasks-count-badge");
    if (badge) badge.textContent = count;
  };

  const renderDraftSubtasks = () => {
    const container = modal.querySelector("#subtasks-container");
    updateSubBadge(draftSubtasks.length);
    if (!draftSubtasks.length) {
      container.innerHTML = "";
      return;
    }
    container.innerHTML = draftSubtasks.map((s, idx) => `
      <div class="tm-draft-subtask-item">
        <div class="tm-subtask-left">
          <span class="tm-subtask-bullet">○</span>
          <span>${esc(s.title)}</span>
        </div>
        <button type="button" class="tm-subtask-del-btn" data-draft-del="${idx}" title="${state.lang === 'ar' ? 'حذف' : 'Delete'}">×</button>
      </div>
    `).join("");
    container.querySelectorAll("[data-draft-del]").forEach(btn => {
      btn.onclick = () => {
        draftSubtasks.splice(Number(btn.dataset.draftDel), 1);
        renderDraftSubtasks();
      };
    });
  };

  const handleAddSub = async () => {
    const title = subInput.value.trim();
    if (!title) return;
    if (isEdit) {
      await changeChecklist("", { method: "POST", body: JSON.stringify({ title }) });
    } else {
      draftSubtasks.push({ title });
      subInput.value = "";
      renderDraftSubtasks();
    }
  };

  addSubBtn.onclick = handleAddSub;
  subInput.onkeydown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSub();
    }
  };

  if (isEdit) {
    const list = modal.querySelector("#subtasks-container");
    list.onchange = event => {
      const checkbox = event.target.closest("[data-sub-toggle]");
      if (!checkbox) return;
      const item = task.subtasks.find(s => s.id === checkbox.dataset.subToggle);
      if (item) changeChecklist(`/${item.id}`, {
        method: "PUT",
        body: JSON.stringify({ title: item.title, isCompleted: checkbox.checked })
      });
    };
    list.onclick = event => {
      const button = event.target.closest("[data-sub-del]");
      if (button) changeChecklist(`/${button.dataset.subDel}`, { method: "DELETE" });
    };
  }

  const updateCourseSchedHint = (cId) => {
    const hint = modal.querySelector("#task-course-sched-hint");
    if (!hint) return;
    if (!cId) {
      hint.style.display = "none";
      hint.innerHTML = "";
      return;
    }
    const cSchedules = state.schedule.filter(s => s.courseId === cId);
    if (!cSchedules.length) {
      hint.style.display = "none";
      hint.innerHTML = "";
      return;
    }
    const schedPills = cSchedules.map(s => {
      const dName = daysOfWeekNames[uiLang()][dayIndex(s.dayOfWeek)] || s.dayOfWeek;
      return `<span style="display:inline-flex; align-items:center; gap:4px; font-weight:600;">${dName} (${formatTime(s.startTime)} - ${formatTime(s.endTime)})</span>`;
    }).join("<span style='color:var(--tm-border); margin:0 4px;'>•</span>");

    hint.style.display = "block";
    hint.innerHTML = `
      <div style="font-size:0.78rem; padding:6px 10px; border-radius:6px; background:var(--tm-primary-light); color:var(--tm-primary); border:1px solid var(--tm-primary-border); display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
        <span style="font-weight:700;">${state.lang === 'ar' ? 'مواعيد المحاضرات في الجدول:' : 'Class Schedule:'}</span>
        <span>${schedPills}</span>
      </div>
    `;
  };

  const courseSelect = modal.querySelector("#task-course-select");
  if (courseSelect) {
    courseSelect.onchange = (e) => updateCourseSchedHint(e.target.value);
    if (task.courseId) updateCourseSchedHint(task.courseId);
  }

  // Form submit
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (needsRefresh) {
      // A previous child write succeeded but its follow-up GET failed.
      setBusy(true);
      try {
        await refreshChecklist();
      } catch (err) {
        showFormError(form, err, modal.querySelector("#task-error"));
        return;
      } finally {
        setBusy(false);
      }
    }
    clearFormErrors(form);

    const values = Object.fromEntries(new FormData(form));
    let hasErr = false;

    if (!values.title || !values.title.trim()) {
      setFieldError(form.querySelector("[name='title']"), t("requiredField"));
      hasErr = true;
    }

    if (values.startDate && values.dueDate && values.startDate > values.dueDate) {
      setFieldError(form.querySelector("[name='startDate']"), t("invalidDateRange"));
      hasErr = true;
    }

    if (values.attachmentUrl && values.attachmentUrl.trim()) {
      const url = values.attachmentUrl.trim();
      if (!url.startsWith("http://") && !url.startsWith("https://")) {
        setFieldError(form.querySelector("[name='attachmentUrl']"), t("invalidUrl"));
        hasErr = true;
      }
    }

    if (hasErr) return;

    const payload = {
      title: values.title.trim(),
      description: values.description?.trim() || null,
      startDate: values.startDate || null,
      dueDate: values.dueDate || null,
      dueTime: values.dueTime ? values.dueTime + (values.dueTime.length === 5 ? ":00" : "") : null,
      priority: values.priority,
      status: values.status,
      category: values.category,
      courseId: values.courseId || null,
      attachmentUrl: values.attachmentUrl?.trim() || null,
      estimatedMinutes: values.estimatedMinutes ? Number(values.estimatedMinutes) : null,
      reminderMinutesBefore: values.reminderMinutesBefore === "absolute" ? task.reminderMinutesBefore ?? null :
        (values.reminderMinutesBefore ? Number(values.reminderMinutesBefore) : null),
      expectedGrade: values.expectedGrade === "" ? null : Number(values.expectedGrade),
      actualGrade: values.actualGrade === "" ? null : Number(values.actualGrade),
      reminderDateTime: values.reminderMinutesBefore === "absolute" ? task.reminderDateTime : null
    };

    const fileInput = modal.querySelector("#task-attachment-file");
    const selectedFile = fileInput?.files?.[0] || null;

    setBusy(true);
    try {
      const incomplete = [];
      let savedId = task.id;
      if (isEdit) {
        await api(`/api/tasks/${task.id}`, {
          method: "PUT",
          body: JSON.stringify(payload)
        });
      } else {
        const created = await api("/api/tasks", {
          method: "POST",
          body: JSON.stringify(payload)
        });
        savedId = created?.id;
        if (created?.id && draftSubtasks.length > 0) {
          for (const s of draftSubtasks) {
            try {
              await api(`/api/tasks/${created.id}/subtasks`, {
                method: "POST",
                body: JSON.stringify({ title: s.title })
              });
            } catch {
              if (!incomplete.length) incomplete.push(state.lang === "ar" ? "المهام الفرعية" : "subtasks");
            }
          }
        }
      }

      if (savedId && selectedFile) {
        const fd = new FormData();
        fd.append("file", selectedFile);
        try {
          await api(`/api/tasks/${savedId}/attachment`, { method: "POST", body: fd });
        } catch {
          incomplete.push(state.lang === "ar" ? "المرفق" : "attachment");
        }
      }

      modal.remove();
      await loadData();
      if (incomplete.length) {
        showToast(state.lang === "ar"
          ? `تم حفظ المهمة. افتحها وراجع ${incomplete.join(" و")} لأن الحفظ لم يتأكد.`
          : `Task saved. Reopen it to check the ${incomplete.join(" and ")}. Saving these could not be confirmed.`, "warning");
      }
    } catch (err) {
      showFormError(form, err, modal.querySelector("#task-error"));
      setBusy(false);
    }
  };
}

function renderSubtasksInModal(modal, task) {
  const container = modal.querySelector("#subtasks-container");
  if (!container) return;
  const badge = modal.querySelector("#subtasks-count-badge");
  if (badge) badge.textContent = task.subtasks?.length || 0;
  container.innerHTML = (task.subtasks || []).map(s => `
    <div class="tm-subtask-modal-item ${s.isCompleted ? "completed" : ""}">
      <div class="tm-subtask-left">
        <input type="checkbox" data-sub-toggle="${s.id}" ${s.isCompleted ? "checked" : ""}>
        <span>${esc(s.title)}</span>
      </div>
      <button type="button" class="tm-subtask-del-btn" data-sub-del="${s.id}" title="${state.lang === 'ar' ? 'حذف' : 'Delete'}">×</button>
    </div>
  `).join("");
}

// -------------------------------------------------------------
// Course Modal
// -------------------------------------------------------------
function courseModal(course = {}) {
  const isEdit = Boolean(course.id);
  const modal = document.createElement("div");
  modal.className = "tm-modal-backdrop";

  const palette = [
    "#4f46e5", "#2563eb", "#0d9488", "#16a34a",
    "#d97706", "#dc2626", "#9333ea", "#475569"
  ];
  let selectedColor = course.color || palette[0];

  modal.innerHTML = `
    <div class="tm-modal-card" style="max-width:480px;">
      <form id="course-form">
        <div class="tm-modal-header">
          <div>
            <h2>${isEdit ? t("editCourse") : t("addCourse")}</h2>
            <div class="tm-modal-subtitle">
              ${isEdit 
                ? (state.lang === "ar" ? "تعديل تفاصيل المادة ولونها" : "Update course info and badge color.") 
                : (state.lang === "ar" ? "أدخل بيانات المادة لتنظيم مهامك ومحاضراتك" : "Add a course to organize tasks, grades, and lectures.")}
            </div>
          </div>
          <button type="button" class="tm-modal-close-btn" title="${t("cancel")}">✕</button>
        </div>

        <div id="course-error" class="tm-alert error" hidden></div>

        <div class="tm-modal-grid-2">
          <div class="tm-form-group">
            <label>${t("courseName")} *</label>
            <input class="tm-modal-input" name="name" required value="${esc(course.name || "")}" placeholder="${state.lang === 'ar' ? 'مثال: هياكل البيانات' : 'e.g. Data Structures'}" autofocus>
          </div>
          <div class="tm-form-group">
            <label>${t("courseCode")} *</label>
            <input class="tm-modal-input" name="code" required value="${esc(course.code || "")}" placeholder="${state.lang === 'ar' ? 'مثال: CS201' : 'e.g. CS201'}">
          </div>
        </div>

        <div class="tm-form-group">
          <label>${t("instructorName")}</label>
          <input class="tm-modal-input" name="instructorName" value="${esc(course.instructorName || "")}" placeholder="${state.lang === 'ar' ? 'مثال: د. أحمد خالد (اختياري)' : 'e.g. Dr. Turing (Optional)'}">
        </div>

        <div class="tm-form-group">
          <label>${t("courseColor")}</label>
          <div class="tm-color-palette" id="course-color-palette">
            ${palette.map(c => `
              <div class="tm-color-swatch ${c.toLowerCase() === selectedColor.toLowerCase() ? "active" : ""}" data-color="${c}" style="background:${c};" title="${c}"></div>
            `).join("")}
            <div class="tm-color-picker-custom" title="${state.lang === 'ar' ? 'اختر لون مخصص' : 'Custom color'}" style="background:${selectedColor};">
              <input type="color" id="course-custom-color" value="${selectedColor}">
            </div>
          </div>
          <input type="hidden" name="color" id="course-color-val" value="${selectedColor}">
        </div>

        <div class="tm-modal-footer">
          <button type="button" class="tm-btn-secondary" id="course-cancel">${t("cancel")}</button>
          <button class="tm-btn-primary" type="submit">${isEdit ? t("saveChanges") : t("addCourse")}</button>
        </div>
      </form>
    </div>
  `;

  document.body.append(modal);
  const close = () => modal.remove();
  modal.onclick = (e) => { if (e.target === modal) close(); };
  modal.querySelector(".tm-modal-close-btn").onclick = close;
  modal.querySelector("#course-cancel").onclick = close;

  const colorInput = modal.querySelector("#course-color-val");
  const customColorInput = modal.querySelector("#course-custom-color");
  const customSwatch = modal.querySelector(".tm-color-picker-custom");

  modal.querySelectorAll(".tm-color-swatch").forEach(swatch => {
    swatch.onclick = () => {
      modal.querySelectorAll(".tm-color-swatch").forEach(s => s.classList.remove("active"));
      swatch.classList.add("active");
      colorInput.value = swatch.dataset.color;
      customSwatch.style.background = swatch.dataset.color;
    };
  });

  if (customColorInput) {
    customColorInput.oninput = (e) => {
      modal.querySelectorAll(".tm-color-swatch").forEach(s => s.classList.remove("active"));
      colorInput.value = e.target.value;
      customSwatch.style.background = e.target.value;
    };
  }

  const form = modal.querySelector("#course-form");
  bindLiveValidation(form);

  form.onsubmit = async (e) => {
    e.preventDefault();
    clearFormErrors(form);
    const errorBox = modal.querySelector("#course-error");
    errorBox.hidden = true;

    const nameInput = form.querySelector("input[name='name']");
    const codeInput = form.querySelector("input[name='code']");
    let hasErr = false;
    if (!nameInput.value.trim()) {
      setFieldError(nameInput, t("requiredField"));
      hasErr = true;
    }
    if (!codeInput.value.trim()) {
      setFieldError(codeInput, t("requiredField"));
      hasErr = true;
    }
    if (hasErr) return;

    const values = Object.fromEntries(new FormData(form));
    try {
      await api(isEdit ? `/api/courses/${course.id}` : "/api/courses", {
        method: isEdit ? "PUT" : "POST",
        body: JSON.stringify(values)
      });
      close();
      await loadData();
    } catch (err) {
      showFormError(form, err, errorBox);
    }
  };
}

// -------------------------------------------------------------
// Schedule Modal
// -------------------------------------------------------------
function scheduleModal(item = {}) {
  const isEdit = Boolean(item.id);
  const modal = document.createElement("div");
  modal.className = "tm-modal-backdrop";

  modal.innerHTML = `
    <div class="tm-modal-card" style="max-width:480px;">
      <form id="schedule-form">
        <div class="tm-modal-header">
          <div>
            <span class="tm-stat-meta">${isEdit ? (state.lang === "ar" ? "تعديل المحاضرة" : "UPDATE CLASS") : (state.lang === "ar" ? "إضافة محاضرة" : "NEW CLASS")}</span>
            <h2>${isEdit ? t("editScheduleItem") : t("addScheduleItem")}</h2>
          </div>
          <button type="button" class="tm-modal-close-btn">×</button>
        </div>

        <div id="schedule-error" class="tm-alert error" hidden></div>

        <div class="tm-form-group">
          <label>${t("scheduleTitle")}</label>
          <input class="tm-modal-input" name="title" required value="${esc(item.title || "")}" placeholder="${state.lang === "ar" ? "مثال: محاضرة فيزياء" : "e.g. Physics Lecture"}">
        </div>

        <div class="tm-form-group">
          <label>${t("courses")}</label>
          <select class="tm-modal-select" name="courseId">
            <option value="">-- None --</option>
            ${state.courses.map(c => `
              <option value="${c.id}" ${item.courseId === c.id ? "selected" : ""}>
                ${esc(c.code)} - ${esc(c.name)}
              </option>
            `).join("")}
          </select>
        </div>

        <div class="tm-form-group">
          <label>${t("dayOfWeek")}</label>
          <select class="tm-modal-select" name="dayOfWeek">
            ${daysOfWeekNames[uiLang()].map((day, idx) => `
              <option value="${idx}" ${dayIndex(item.dayOfWeek) === idx ? "selected" : ""}>${day}</option>
            `).join("")}
          </select>
        </div>

        <div class="tm-modal-grid-2">
          <div class="tm-form-group">
            <label>${t("startTime")}</label>
            <input class="tm-modal-input" name="startTime" type="time" required value="${esc(item.startTime || "09:00")}">
          </div>
          <div class="tm-form-group">
            <label>${t("endTime")}</label>
            <input class="tm-modal-input" name="endTime" type="time" required value="${esc(item.endTime || "11:00")}">
          </div>
        </div>

        <div class="tm-form-group">
          <label>${t("locationOrLink")}</label>
          <input class="tm-modal-input" name="locationOrLink" value="${esc(item.locationOrLink || "")}" placeholder="${state.lang === "ar" ? "مثال: قاعة ٣٠٢ أو رابط الاجتماع" : "e.g. Hall 302 or Zoom link"}">
        </div>

        <div class="tm-modal-footer">
          <button type="button" class="tm-btn-secondary" id="schedule-cancel">${t("cancel")}</button>
          <button class="tm-btn-primary" type="submit">${t("saveChanges")}</button>
        </div>
      </form>
    </div>
  `;

  document.body.append(modal);
  const close = () => modal.remove();
  modal.onclick = (e) => { if (e.target === modal) close(); };
  modal.querySelector(".tm-modal-close-btn").onclick = close;
  modal.querySelector("#schedule-cancel").onclick = close;

  const form = modal.querySelector("#schedule-form");
  bindLiveValidation(form);

  form.onsubmit = async (e) => {
    e.preventDefault();
    clearFormErrors(form);
    const errorBox = modal.querySelector("#schedule-error");
    errorBox.hidden = true;

    const values = Object.fromEntries(new FormData(form));
    const titleInput = form.querySelector("input[name='title']");
    const startInput = form.querySelector("input[name='startTime']");
    const endInput = form.querySelector("input[name='endTime']");
    let hasErr = false;

    if (!values.title?.trim()) {
      setFieldError(titleInput, t("requiredField"));
      hasErr = true;
    }
    if (!values.startTime) {
      setFieldError(startInput, t("requiredField"));
      hasErr = true;
    }
    if (!values.endTime) {
      setFieldError(endInput, t("requiredField"));
      hasErr = true;
    }
    if (values.startTime && values.endTime && values.startTime >= values.endTime) {
      setFieldError(endInput, t("invalidTimeRange"));
      hasErr = true;
    }
    if (hasErr) return;

    const payload = {
      title: values.title.trim(),
      courseId: values.courseId || null,
      dayOfWeek: Number(values.dayOfWeek),
      startTime: values.startTime + (values.startTime.length === 5 ? ":00" : ""),
      endTime: values.endTime + (values.endTime.length === 5 ? ":00" : ""),
      locationOrLink: values.locationOrLink ? values.locationOrLink.trim() : null
    };

    try {
      await api(isEdit ? `/api/schedule/${item.id}` : "/api/schedule", {
        method: isEdit ? "PUT" : "POST",
        body: JSON.stringify(payload)
      });
      close();
      await loadData();
    } catch (err) {
      showFormError(form, err, errorBox);
    }
  };
}

// -------------------------------------------------------------
// Weekly Goal Modal
// -------------------------------------------------------------
function goalModal() {
  const current = state.dashboardData?.currentWeeklyGoal;
  const modal = document.createElement("div");
  modal.className = "tm-modal-backdrop";

  modal.innerHTML = `
    <div class="tm-modal-card" style="max-width:400px;">
      <form id="goal-form">
        <div class="tm-modal-header">
          <div>
            <span class="tm-stat-meta">${t("weeklyGoal")}</span>
            <h2>${current ? t("editGoal") : t("setWeeklyGoal")}</h2>
          </div>
          <button type="button" class="tm-modal-close-btn">×</button>
        </div>

        <div id="goal-error" class="tm-alert error" hidden></div>

        <div class="tm-form-group">
          <label>${t("targetTasks")}</label>
          <input class="tm-modal-input" name="targetTasksCount" type="number" min="1" max="100" required value="${current?.targetTasksCount || 10}">
        </div>

        <div class="tm-modal-footer">
          <button type="button" class="tm-btn-secondary" id="goal-cancel">${t("cancel")}</button>
          <button class="tm-btn-primary" type="submit">${t("saveGoal")}</button>
        </div>
      </form>
    </div>
  `;

  document.body.append(modal);
  const close = () => modal.remove();
  modal.onclick = (e) => { if (e.target === modal) close(); };
  modal.querySelector(".tm-modal-close-btn").onclick = close;
  modal.querySelector("#goal-cancel").onclick = close;

  const form = modal.querySelector("#goal-form");
  bindLiveValidation(form);

  form.onsubmit = async (e) => {
    e.preventDefault();
    clearFormErrors(form);
    const errorBox = modal.querySelector("#goal-error");
    errorBox.hidden = true;

    const countInput = form.querySelector("input[name='targetTasksCount']");
    const count = Number(countInput.value);
    if (!count || count < 1 || count > 100) {
      setFieldError(countInput, state.lang === "ar" ? "الرجاء إدخال رقم بين 1 و 100" : "Please enter a target between 1 and 100.");
      return;
    }

    try {
      await api("/api/goals/weekly", {
        method: "POST",
        body: JSON.stringify({ targetTasksCount: count })
      });
      close();
      await loadData();
    } catch (err) {
      showFormError(form, err, errorBox);
    }
  };
}

// -------------------------------------------------------------
// Helper Actions (Toggle, Delete, Profile, etc.)
// -------------------------------------------------------------
function openNewTaskModal(presetDate = "") {
  const day = presetDate || (state.view === "calendar" ? dateKey(new Date(state.calendarDate)) : "");
  if (day) taskModal({ title: "", startDate: day, dueDate: day });
  else taskModal();
}

function handleShellAction(action, el) {
  if (action === "logout") logout();
  else if (action === "theme") {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("taskmate.theme", state.theme);
    appView();
  } else if (action === "lang") {
    state.lang = state.lang === "ar" ? "en" : "ar";
    localStorage.setItem("taskmate.lang", state.lang);
    appView();
  } else if (action === "toggle-reminder-sound") {
    state.notificationSoundEnabled = !state.notificationSoundEnabled;
    localStorage.setItem("taskmate.reminderSound", state.notificationSoundEnabled ? "on" : "off");
    if (state.notificationSoundEnabled) playReminderChime();
    appView();
  } else if (action === "test-reminder-sound") {
    state.notificationSoundEnabled = true;
    localStorage.setItem("taskmate.reminderSound", "on");
    playReminderChime();
    showToast(state.lang === "ar" ? "تم تشغيل صوت تجريبي للتنبيه." : "Reminder test sound played.", "success");
  } else if (action === "new-task") {
    openNewTaskModal(el?.dataset.day || "");
  } else if (action === "open-pomodoro") {
    state.view = "pomodoro";
    state.showRemindersMenu = false;
    appView();
  } else if (action === "pomo-toggle") {
    togglePomodoro();
  } else if (action === "pomo-reset") {
    resetPomodoro();
  } else if (action === "pomo-skip") {
    finishPomodoroPhase(true);
  }
}

function bindShellActions() {
  if (window._tmShellActions) return;
  window._tmShellActions = true;
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-action]");
    if (!el || !root.contains(el)) return;
    handleShellAction(el.dataset.action, el);
  });
}

function bindTaskActions(scope) {
  scope.querySelectorAll("[data-edit]").forEach(b => {
    b.onclick = () => taskModal(state.tasks.find(t => String(t.id) === b.dataset.edit));
  });
  scope.querySelectorAll("[data-delete]").forEach(b => {
    b.onclick = () => deleteTask(b.dataset.delete);
  });
  scope.querySelectorAll("[data-toggle]").forEach(b => {
    b.onclick = (event) => {
      event.stopPropagation();
      toggleTask(b.dataset.toggle);
    };
  });
  scope.querySelectorAll("[data-pomo]").forEach(b => {
    b.onclick = () => {
      state.pomodoro.selectedTaskId = b.dataset.pomo;
      state.view = "pomodoro";
      appView();
    };
  });
  scope.querySelectorAll("[data-open-task]").forEach(b => {
    b.onclick = () => {
      state.showRemindersMenu = false;
      const target = state.tasks.find(t => String(t.id) === b.dataset.openTask);
      if (target) taskModal(target);
    };
  });
  scope.querySelectorAll("[data-jump-cal]").forEach(b => {
    b.onclick = (e) => {
      e.stopPropagation();
      const dt = b.dataset.jumpCal;
      if (dt) {
        state.calendarDate = new Date(dt + "T12:00:00");
        state.scheduleDate = new Date(dt + "T12:00:00");
        state.calendarMode = "day";
        state.view = "calendar";
        appView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
  });
  scope.querySelectorAll("[data-filter-course]").forEach(b => {
    b.onclick = (e) => {
      e.stopPropagation();
      state.filterCourse = b.dataset.filterCourse;
      state.view = "tasks";
      appView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  });
  scope.querySelectorAll("[data-open-file]").forEach(b => {
    b.onclick = (e) => {
      e.stopPropagation();
      openTaskAttachment(b.dataset.openFile, b.dataset.fileName);
    };
  });
}

async function toggleTask(id) {
  const task = state.tasks.find(t => String(t.id) === String(id));
  if (!task) return;
  const newStatus = task.status === "Completed" ? "ToDo" : "Completed";
  await api(`/api/tasks/${task.id}`, {
    method: "PUT",
    body: JSON.stringify({ ...task, status: newStatus })
  });
  await loadData();
}

async function deleteTask(id) {
  if (!confirm(t("deleteTaskConfirm"))) return;
  await api(`/api/tasks/${id}`, { method: "DELETE" });
  await loadData();
}

async function deleteCourse(id) {
  if (!confirm(t("deleteCourseConfirm"))) return;
  await api(`/api/courses/${id}`, { method: "DELETE" });
  await loadData();
}

async function deleteSchedule(id) {
  if (!confirm(t("deleteScheduleConfirm"))) return;
  await api(`/api/schedule/${id}`, { method: "DELETE" });
  await loadData();
}

function localMessage(id, message, type) {
  const el = document.querySelector(id);
  if (!el) return;
  el.className = `tm-alert ${type}`;
  el.textContent = message;
  el.hidden = false;
}

async function updateProfile(event) {
  event.preventDefault();
  const form = event.currentTarget;
  clearFormErrors(form);
  const msgEl = document.querySelector("#profile-message");
  if (msgEl) msgEl.hidden = true;

  const nameInput = form.querySelector("input[name='name']");
  const emailInput = form.querySelector("input[name='email']");
  let hasErr = false;
  if (!nameInput.value.trim()) {
    setFieldError(nameInput, t("requiredField"));
    hasErr = true;
  }
  if (!emailInput.value.trim() || !emailInput.value.includes("@")) {
    setFieldError(emailInput, t("invalidEmail"));
    hasErr = true;
  }
  if (hasErr) return;

  try {
    const u = await api("/api/auth/me", {
      method: "PUT",
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    state.user = u;
    localMessage("#profile-message", t("profileUpdated"), "success");
    const overviewName = document.querySelector(".tm-overview-name");
    if (overviewName) overviewName.textContent = u.name;
    const overviewEmail = document.querySelector(".tm-overview-email");
    if (overviewEmail) overviewEmail.textContent = u.email;
    const avatar = document.querySelector(".tm-avatar");
    if (avatar && u.name) avatar.textContent = u.name[0].toUpperCase();
  } catch (e) {
    showFormError(form, e, msgEl);
  }
}

async function changePassword(event) {
  event.preventDefault();
  const form = event.currentTarget;
  clearFormErrors(form);
  const msgEl = document.querySelector("#password-message");
  if (msgEl) msgEl.hidden = true;

  const hasPassword = state.user?.hasPassword !== false;
  const curPass = form.querySelector("input[name='currentPassword']");
  const newPass = form.querySelector("input[name='newPassword']");
  const confPass = form.querySelector("input[name='confirmPassword']");
  let hasErr = false;

  if (hasPassword && curPass && !curPass.value) {
    setFieldError(curPass, t("requiredField"));
    hasErr = true;
  }
  if (!newPass.value || newPass.value.length < 6) {
    setFieldError(newPass, t("passwordMinLength"));
    hasErr = true;
  }
  if (newPass.value !== confPass.value) {
    setFieldError(confPass, state.lang === "ar" ? "كلمة المرور وتأكيدها غير متطابقين." : "New password and confirmation do not match.");
    hasErr = true;
  }
  if (hasErr) return;

  try {
    if (hasPassword) {
      await api("/api/auth/change-password", {
        method: "POST",
        body: JSON.stringify({ currentPassword: curPass.value, newPassword: newPass.value })
      });
    } else {
      await api("/api/auth/set-password", {
        method: "POST",
        body: JSON.stringify({ newPassword: newPass.value })
      });
      state.user.hasPassword = true;
      appView();
    }
    form.reset();
    localMessage("#password-message", t("passwordUpdated"), "success");
  } catch (e) {
    showFormError(form, e, msgEl);
  }
}

function getWeekStart(dateStr = today()) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const local = new Date(year, month - 1, day);
  local.setDate(local.getDate() - local.getDay());
  return dateKey(local);
}

function getWeekEnd() {
  const [year, month, day] = today().split("-").map(Number);
  const local = new Date(year, month - 1, day);
  local.setDate(local.getDate() + 7);
  return dateKey(local);
}

function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function addDaysKey(dateStr, days) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const local = new Date(year, month - 1, day);
  local.setDate(local.getDate() + days);
  return dateKey(local);
}

function isCompletedThisWeek(task) {
  if (task.status !== "Completed") return false;
  const stamp = completionDay(task);
  if (!stamp) return false;
  const start = getWeekStart();
  return stamp >= start && stamp < addDaysKey(start, 7);
}

function logout() {
  clearToken();
  state.user = null;
  authView();
}

function getGoogleErrorMessage(code) {
  switch (code) {
    case "google_email_unverified": return t("googleEmailUnverified");
    case "google_not_configured": return t("googleNotConfigured");
    default: return t("googleAuthFailed");
  }
}

async function initAuthAndLoad() {
  const fragment = new URLSearchParams(window.location.hash.slice(1));
  if (fragment.has("reset")) {
    window.history.replaceState({}, document.title, window.location.pathname);
    return recoveryView({ userId: fragment.get("reset"), code: fragment.get("code") || "" });
  }
  const params = new URLSearchParams(window.location.search);
  const googleCode = params.get("googleCode");
  const authError = params.get("authError");
  if (googleCode || authError) {
    window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
  }

  if (googleCode) {
    try {
      const data = await api("/api/auth/google-exchange", {
        method: "POST",
        body: JSON.stringify({ code: googleCode }),
        token: null
      });
      sessionStorage.setItem(tokenKey, data.accessToken);
      state.user = data.user;
      await loadData();
      return;
    } catch (error) {
      authView(false, error?.message || t("googleAuthFailed"));
      return;
    }
  }

  if (authError) {
    authView(false, getGoogleErrorMessage(authError));
    return;
  }

  await loadData();
}

// Initial bootstrap
updateThemeAndLang();
initAuthAndLoad();
// Following a recovery link in the same tab may change only the fragment.
window.addEventListener("hashchange", () => {
  if (window.location.hash.startsWith("#reset=")) initAuthAndLoad();
});
window.setInterval(refreshReminderNotifications, 60_000);
