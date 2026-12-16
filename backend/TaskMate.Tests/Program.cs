using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using TaskMate.Api.Contracts;
using TaskMate.Api.Controllers;
using TaskMate.Api.Data;
using TaskMate.Api.Domain;
using TaskMate.Api.Repositories;
using TaskMate.Api.Services;

// Tests must only use the isolated in-memory database below.
Console.WriteLine("========================================");
Console.WriteLine("  TaskMate Automated Test Suite Runner  ");
Console.WriteLine("========================================");

var passed = 0;
var failed = 0;

void Assert(bool condition, string testName)
{
    if (condition)
    {
        Console.WriteLine($"[PASS] {testName}");
        passed++;
    }
    else
    {
        Console.ForegroundColor = ConsoleColor.Red;
        Console.WriteLine($"[FAIL] {testName}");
        Console.ResetColor();
        failed++;
    }
}

// Setup in-memory SQLite database
using var connection = new SqliteConnection("Data Source=:memory:");
connection.Open();

var options = new DbContextOptionsBuilder<TaskMateDbContext>()
    .UseSqlite(connection)
    .Options;

using (var db = new TaskMateDbContext(options))
{
    db.Database.EnsureCreated();
}

// Dependencies
var services = new ServiceCollection();
services.AddLogging();
services.AddDataProtection();
services.AddSingleton(TimeProvider.System);
services.AddDbContext<TaskMateDbContext>(opt => opt.UseSqlite(connection));
services.AddSingleton<IPasswordHasher<User>, LegacyCompatiblePasswordHasher>();
services
    .AddIdentityCore<User>(opt =>
    {
        opt.User.RequireUniqueEmail = true;
        opt.SignIn.RequireConfirmedEmail = false;
        opt.Password.RequiredLength = 6;
        opt.Password.RequireDigit = false;
        opt.Password.RequireLowercase = false;
        opt.Password.RequireUppercase = false;
        opt.Password.RequireNonAlphanumeric = false;
    })
    .AddRoles<IdentityRole<Guid>>()
    .AddEntityFrameworkStores<TaskMateDbContext>()
    .AddDefaultTokenProviders();

using var serviceProvider = services.BuildServiceProvider();
var dbContext = serviceProvider.GetRequiredService<TaskMateDbContext>();
var userManager = serviceProvider.GetRequiredService<UserManager<User>>();
var passwordHasher = serviceProvider.GetRequiredService<IPasswordHasher<User>>();
var timeProvider = TimeProvider.System;
var jwtOptions = new JwtOptions
{
    SigningKey = Convert.ToBase64String(System.Security.Cryptography.RandomNumberGenerator.GetBytes(48)),
    Issuer = "TaskMateTest",
    Audience = "TaskMateUsers",
    AccessTokenMinutes = 60
};
var tokenService = new JwtTokenService(jwtOptions);
var userRepo = new UserRepository(dbContext);
var pendingRepo = new PendingRegistrationRepository(dbContext);
var weeklyGoalRepo = new WeeklyGoalRepository(dbContext);
var taskRepo = new TaskRepository(dbContext, weeklyGoalRepo);
var courseRepo = new CourseRepository(dbContext);
var scheduleRepo = new WeeklyScheduleRepository(dbContext);
var taskService = new TaskService(taskRepo, timeProvider);
var emailSender = new MockEmailSender();
var authService = new AuthService(userManager, pendingRepo, passwordHasher, emailSender, tokenService, timeProvider);

try
{
    // Test 1: User Registration & Login
    Console.WriteLine("\n--- 1. Authentication & JWT Tests ---");
    var regResult = await authService.RegisterAsync(new RegisterRequest("Student One", "student1@example.com", "Password123!"), CancellationToken.None);
    Assert(regResult.FailureReason == null && !string.IsNullOrEmpty(emailSender.LastCode), "User registration succeeds with pending 6-digit verification code");

    var pending = await pendingRepo.FindByNormalizedEmailAsync("student1@example.com".ToUpperInvariant(), CancellationToken.None);
    Assert(pending != null, "Pending registration saved in DB");

    var verifyResult = await authService.VerifyEmailAsync(new VerifyEmailRequest("student1@example.com", emailSender.LastCode!), CancellationToken.None);
    Assert(verifyResult != null && !string.IsNullOrEmpty(verifyResult.AccessToken), "Email verification issues JWT access token");

    var user1 = await userRepo.FindByNormalizedEmailAsync("student1@example.com".ToUpperInvariant(), CancellationToken.None);
    Assert(user1 != null, "Registered user created in Users table");

    var dupResult = await authService.RegisterAsync(new RegisterRequest("Student One", "student1@example.com", "Password123!"), CancellationToken.None);
    Assert(dupResult.FailureReason == RegistrationFailureReason.EmailTaken, "Duplicate email registration is rejected");

    var loginResult = await authService.LoginAsync(new LoginRequest("student1@example.com", "Password123!"), CancellationToken.None);
    Assert(loginResult.Response != null && !string.IsNullOrEmpty(loginResult.Response.AccessToken), "Valid login returns JWT token");

    var badLogin = await authService.LoginAsync(new LoginRequest("student1@example.com", "WrongPassword!"), CancellationToken.None);
    Assert(badLogin.Response == null, "Login rejected for invalid password");

    var unverifiedGoogle = await authService.SignInWithExternalAsync(
        new ExternalLoginRequest("Google", "google-sub-unverified", "unverified@example.com", false, "Unverified"),
        CancellationToken.None);
    Assert(unverifiedGoogle.Response == null && unverifiedGoogle.ErrorCode == "google_email_unverified", "Unverified Google email is rejected");

    var newGoogle = await authService.SignInWithExternalAsync(
        new ExternalLoginRequest("Google", "google-sub-new-1", "googleuser@example.com", true, "Google Student"),
        CancellationToken.None);
    Assert(newGoogle.Response != null && !string.IsNullOrEmpty(newGoogle.Response.AccessToken), "New Google user created and issued JWT");

    var googlePasswordLogin = await authService.LoginAsync(new LoginRequest("googleuser@example.com", "AnyPassword123!"), CancellationToken.None);
    Assert(googlePasswordLogin.Response == null && googlePasswordLogin.FailureReason == LoginFailureReason.ExternalLoginOnly, "Google-only user gets ExternalLoginOnly on password login");

    var setPassOk = await authService.SetPasswordAsync(newGoogle.Response!.User.Id, new SetPasswordRequest("GooglePass123!"), CancellationToken.None);
    Assert(setPassOk, "Google-only user can set a password");

    var googleAfterSetPass = await authService.LoginAsync(new LoginRequest("googleuser@example.com", "GooglePass123!"), CancellationToken.None);
    Assert(googleAfterSetPass.Response != null && googleAfterSetPass.Response.User.HasPassword, "Google user can now sign in with email and password");

    var linkedGoogle = await authService.SignInWithExternalAsync(
        new ExternalLoginRequest("Google", "google-sub-linked-1", "student1@example.com", true, "Student One"),
        CancellationToken.None);
    Assert(linkedGoogle.Response != null && linkedGoogle.Response.User.Id == user1!.Id, "Google login links to existing user by email without duplicating");

    var repeatGoogle = await authService.SignInWithExternalAsync(
        new ExternalLoginRequest("Google", "google-sub-linked-1", "student1@example.com", true, "Student One"),
        CancellationToken.None);
    Assert(repeatGoogle.Response != null && repeatGoogle.Response.User.Id == user1!.Id, "Linked Google login signs in existing user");

    // Create User 2 for Isolation tests
    var regResult2 = await authService.RegisterAsync(new RegisterRequest("Student Two", "student2@example.com", "Password123!"), CancellationToken.None);
    await authService.VerifyEmailAsync(new VerifyEmailRequest("student2@example.com", emailSender.LastCode!), CancellationToken.None);
    var user2 = (await userRepo.FindByNormalizedEmailAsync("student2@example.com".ToUpperInvariant(), CancellationToken.None))!;

    // Test 2: Courses CRUD & Stats
    Console.WriteLine("\n--- 2. Courses & Subjects Tests ---");
    var courseController = new CoursesController(courseRepo, timeProvider);
    SetUserContext(courseController, user1!.Id);

    var createCourseResult = await courseController.CreateCourse(new CreateCourseRequest("Computer Science 101", "CS101", "#4f46e5", "Dr. Alan Turing"), CancellationToken.None);
    var createdCourseObj = (createCourseResult.Result as CreatedAtActionResult)?.Value as CourseResponse;
    Assert(createdCourseObj != null && createdCourseObj.Code == "CS101", "Course created successfully");

    var courseId = createdCourseObj!.Id;

    var coursesList = GetValue(await courseController.GetCourses(CancellationToken.None));
    Assert(coursesList.Count == 1 && coursesList[0].Name == "Computer Science 101", "Courses listing returns user courses");

    // Test 3: Tasks with Course, Dates & Subtasks
    Console.WriteLine("\n--- 3. Tasks & Date Validation Tests ---");
    var tasksController = new TasksController(taskService, courseRepository: courseRepo);
    SetUserContext(tasksController, user1.Id);

    // Invalid date range (StartDate > DueDate)
    var invalidDateTask = await tasksController.CreateTask(new CreateTaskRequest(
        Title: "Bad Task",
        StartDate: new DateOnly(2026, 12, 10),
        DueDate: new DateOnly(2026, 12, 1)), CancellationToken.None);
    Assert(invalidDateTask.Result is BadRequestObjectResult, "Start date after due date is rejected (400 Bad Request)");

    // Invalid attachment URL
    var invalidUrlTask = await tasksController.CreateTask(new CreateTaskRequest(
        Title: "Bad URL Task",
        AttachmentUrl: "not-a-valid-url"), CancellationToken.None);
    Assert(invalidUrlTask.Result is BadRequestObjectResult, "Invalid URL format is rejected (400 Bad Request)");

    // Valid task creation with Course and Attachment
    var validTaskResult = await tasksController.CreateTask(new CreateTaskRequest(
        Title: "Assignment 1",
        Description: "Complete chapter 1 exercises",
        StartDate: new DateOnly(2026, 11, 20),
        DueDate: new DateOnly(2026, 11, 25),
        Priority: TaskPriority.High,
        Status: TaskState.ToDo,
        Category: TaskCategory.Assignment,
        CourseId: courseId,
        AttachmentUrl: "https://drive.google.com/sample-file"), CancellationToken.None);

    var createdTask = (validTaskResult.Result as CreatedAtActionResult)?.Value as TaskResponse;
    Assert(createdTask != null && createdTask.CourseId == courseId, "Task created and linked to Course successfully");
    Assert(createdTask?.AttachmentUrl == "https://drive.google.com/sample-file", "Attachment URL validated and saved");

    var taskId = createdTask!.Id;

    // Test 4: Subtasks CRUD & Auto-completion
    Console.WriteLine("\n--- 4. Subtasks & Progress Tests ---");
    var sub1 = GetValue(await tasksController.AddSubtask(taskId, new CreateSubtaskRequest("Read lecture slides"), CancellationToken.None));
    var sub2 = GetValue(await tasksController.AddSubtask(taskId, new CreateSubtaskRequest("Implement code"), CancellationToken.None));
    Assert(sub1 != null && sub2 != null, "Subtasks created for task");
    if (sub1 is null || sub2 is null)
        throw new InvalidOperationException("Missing checklist item. Cannot verify task progress.");

    var taskAfterSubs = GetValue(await tasksController.GetTask(taskId, CancellationToken.None));
    Assert(taskAfterSubs.Subtasks.Count == 2 && taskAfterSubs.ProgressPercent == 0, "Task reports 0% progress initially");

    // Complete first subtask
    await tasksController.UpdateSubtask(taskId, sub1.Id, new UpdateSubtaskRequest("Read lecture slides", true), CancellationToken.None);
    var taskHalfDone = GetValue(await tasksController.GetTask(taskId, CancellationToken.None));
    Assert(taskHalfDone.ProgressPercent == 50, "Task progress auto-calculated to 50%");

    // Complete second subtask -> should auto-complete task
    await tasksController.UpdateSubtask(taskId, sub2.Id, new UpdateSubtaskRequest("Implement code", true), CancellationToken.None);
    var taskAllDone = GetValue(await tasksController.GetTask(taskId, CancellationToken.None));
    Assert(taskAllDone.ProgressPercent == 100 && taskAllDone.Status == TaskState.Completed, "Task auto-completes to 100% and Completed status when all subtasks are done");

    // Test 5: User Isolation (Security & Multi-tenant check)
    Console.WriteLine("\n--- 5. User Isolation & Security Tests ---");
    SetUserContext(tasksController, user2.Id);
    SetUserContext(courseController, user2.Id);

    // User 2 tries to access User 1's task
    var user2GetTask = await tasksController.GetTask(taskId, CancellationToken.None);
    Assert(user2GetTask.Result is NotFoundResult, "User 2 cannot view User 1's task (404 NotFound)");

    var user2DeleteTask = await tasksController.DeleteTask(taskId, CancellationToken.None);
    Assert(user2DeleteTask is NotFoundResult, "User 2 cannot delete User 1's task");

    var user2GetCourse = await courseController.GetCourse(courseId, CancellationToken.None);
    Assert(user2GetCourse.Result is NotFoundResult, "User 2 cannot view User 1's course");

    var user2Courses = GetValue(await courseController.GetCourses(CancellationToken.None));
    Assert(user2Courses.Count == 0, "User 2 does not see User 1's courses in course list");

    var user2LinkCourseTask = await tasksController.CreateTask(new CreateTaskRequest("Steal Course", CourseId: courseId), CancellationToken.None);
    Assert(user2LinkCourseTask.Result is BadRequestObjectResult, "User 2 cannot link User 1's course to a new task (400 Bad Request)");

    var scheduleController = new WeeklyScheduleController(scheduleRepo, timeProvider, courseRepo);
    SetUserContext(scheduleController, user2.Id);
    var user2LinkCourseSchedule = await scheduleController.CreateItem(new CreateWeeklyScheduleRequest(
        "Steal Sched", DayOfWeek.Monday, new TimeOnly(9, 0), new TimeOnly(10, 0), CourseId: courseId), CancellationToken.None);
    Assert(user2LinkCourseSchedule.Result is BadRequestObjectResult, "User 2 cannot link User 1's course to a schedule item (400 Bad Request)");

    // Test 6: Pomodoro Sessions Logging
    Console.WriteLine("\n--- 6. Pomodoro Timer Tests ---");
    SetUserContext(tasksController, user1.Id);
    var pomoResult = GetValue(await tasksController.LogPomodoro(taskId, new LogPomodoroSessionRequest(25), CancellationToken.None));
    Assert(pomoResult.PomodoroSessionsCount == 1 && pomoResult.PomodoroMinutesSpent == 25, "Pomodoro session logged correctly (1 session, 25 minutes)");

    // Test 7: Weekly Schedule & Goals
    Console.WriteLine("\n--- 7. Weekly Schedule & Goals Tests ---");
    SetUserContext(scheduleController, user1.Id);

    var scheduleItem = GetValue(await scheduleController.CreateItem(new CreateWeeklyScheduleRequest(
        Title: "CS101 Lecture",
        DayOfWeek: DayOfWeek.Monday,
        StartTime: new TimeOnly(10, 0),
        EndTime: new TimeOnly(12, 0),
        CourseId: courseId,
        LocationOrLink: "Hall A"), CancellationToken.None));
    Assert(scheduleItem != null && scheduleItem.CourseName == "Computer Science 101", "Weekly schedule item created and course details resolved");

    var goalsController = new WeeklyGoalsController(weeklyGoalRepo, timeProvider);
    SetUserContext(goalsController, user1.Id);
    var goal = GetValue(await goalsController.SetWeeklyGoal(new SetWeeklyGoalRequest(5), CancellationToken.None));
    Assert(goal.TargetTasksCount == 5, "Weekly goal successfully created/updated");
    Assert(goal.CompletedTasksCount == 1, "Weekly goal counts tasks completed this week");

    // Test 8: Dashboard Analytics & Course Stats
    Console.WriteLine("\n--- 8. Dashboard & Analytics Tests ---");
    var dashboardController = new DashboardController(taskService, timeProvider);
    SetUserContext(dashboardController, user1.Id);
    var dash = GetValue(await dashboardController.GetDashboard("2026-11-22", CancellationToken.None));
    Assert(dash.TotalTasks == 1 && dash.CompletedTasks == 1 && dash.CoursesStats.Count == 1, "Dashboard aggregates overall and course statistics");
    Assert(dash.CoursesStats[0].CompletionPercent == 100, "Course completion rate is 100%");
}
catch (Exception ex)
{
    Console.ForegroundColor = ConsoleColor.Red;
    Console.WriteLine($"\n[EXCEPTION] {ex}");
    Console.ResetColor();
    failed++;
}

Console.WriteLine("\n========================================");
Console.WriteLine($"Total Tests: {passed + failed} | Passed: {passed} | Failed: {failed}");
Console.WriteLine("========================================");

Environment.Exit(failed == 0 ? 0 : 1);

static T GetValue<T>(ActionResult<T> actionResult)
{
    if (actionResult.Value is not null) return actionResult.Value;
    if (actionResult.Result is ObjectResult obj && obj.Value is T val) return val;
    throw new InvalidOperationException($"Could not extract {typeof(T).Name} from {actionResult.Result}");
}

static void SetUserContext(ControllerBase controller, Guid userId)
{
    var httpContext = new DefaultHttpContext();
    var claims = new System.Security.Claims.ClaimsPrincipal(new System.Security.Claims.ClaimsIdentity([
        new System.Security.Claims.Claim("sub", userId.ToString())
    ], "TestAuth"));
    httpContext.User = claims;
    controller.ControllerContext = new ControllerContext { HttpContext = httpContext };
}

sealed class MockEmailSender : IEmailSender
{
    public Task SendPasswordResetAsync(string email, string link, CancellationToken cancellationToken) => Task.CompletedTask;
    public string? LastCode { get; private set; }
    public Task SendVerificationEmailAsync(string recipientEmail, string recipientName, string verificationCode, CancellationToken cancellationToken)
    {
        LastCode = verificationCode;
        return Task.CompletedTask;
    }
    public Task SendTaskReminderEmailAsync(string recipientEmail, string recipientName, IReadOnlyList<TaskReminderEmailItem> items, CancellationToken cancellationToken) =>
        Task.CompletedTask;
}
