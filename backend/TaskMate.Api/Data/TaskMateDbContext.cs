using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Data;

public sealed class TaskMateDbContext(DbContextOptions<TaskMateDbContext> options)
    : IdentityDbContext<User, IdentityRole<Guid>, Guid>(options)
{
    public DbSet<TaskItem> Tasks => Set<TaskItem>();
    public DbSet<PendingRegistration> PendingRegistrations => Set<PendingRegistration>();
    public DbSet<Course> Courses => Set<Course>();
    public DbSet<Subtask> Subtasks => Set<Subtask>();
    public DbSet<WeeklyScheduleItem> WeeklySchedules => Set<WeeklyScheduleItem>();
    public DbSet<WeeklyGoal> WeeklyGoals => Set<WeeklyGoal>();

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        base.OnConfiguring(optionsBuilder);
        optionsBuilder.ConfigureWarnings(w => w.Ignore(RelationalEventId.PendingModelChangesWarning));
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>(entity =>
        {
            entity.ToTable("Users");
            entity.Property(user => user.Name).HasMaxLength(80).IsRequired();
            entity.Property(user => user.Email).HasMaxLength(256).IsRequired();
            entity.Property(user => user.NormalizedEmail).HasMaxLength(256).IsRequired();
            entity.HasIndex(user => user.NormalizedEmail).IsUnique();
            entity.HasMany(user => user.Tasks)
                .WithOne(task => task.User)
                .HasForeignKey(task => task.UserId)
                .OnDelete(DeleteBehavior.Cascade);
            entity.HasMany(user => user.Courses)
                .WithOne(course => course.User)
                .HasForeignKey(course => course.UserId)
                .OnDelete(DeleteBehavior.Cascade);
            entity.HasMany(user => user.WeeklySchedules)
                .WithOne(item => item.User)
                .HasForeignKey(item => item.UserId)
                .OnDelete(DeleteBehavior.Cascade);
            entity.HasMany(user => user.WeeklyGoals)
                .WithOne(goal => goal.User)
                .HasForeignKey(goal => goal.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Course>(entity =>
        {
            entity.HasKey(course => course.Id);
            entity.Property(course => course.Name).HasMaxLength(100).IsRequired();
            entity.Property(course => course.Code).HasMaxLength(30).IsRequired();
            entity.Property(course => course.Color).HasMaxLength(20).IsRequired();
            entity.Property(course => course.InstructorName).HasMaxLength(100);
            entity.HasIndex(course => new { course.UserId, course.Code });
            entity.HasMany(course => course.Tasks)
                .WithOne(task => task.Course)
                .HasForeignKey(task => task.CourseId)
                .OnDelete(DeleteBehavior.NoAction);
        });

        modelBuilder.Entity<TaskItem>(entity =>
        {
            entity.HasKey(task => task.Id);
            entity.Property(task => task.Title).HasMaxLength(120).IsRequired();
            entity.Property(task => task.Description).HasMaxLength(5000);
            entity.Property(task => task.Priority).HasConversion<string>().HasMaxLength(16);
            entity.Property(task => task.Status).HasConversion<string>().HasMaxLength(16);
            entity.Property(task => task.Category).HasConversion<string>().HasMaxLength(16);
            entity.Property(task => task.AttachmentUrl).HasMaxLength(1000);
            entity.Property(task => task.AttachmentFileName).HasMaxLength(260);
            entity.Property(task => task.AttachmentContentType).HasMaxLength(120);
            entity.Property(task => task.AttachmentStoredName).HasMaxLength(120);
            entity.Property(task => task.ExpectedGrade).HasPrecision(5, 2);
            entity.Property(task => task.ActualGrade).HasPrecision(5, 2);
            entity.HasIndex(task => new { task.UserId, task.DueDate });
            entity.HasIndex(task => new { task.UserId, task.Status });
            entity.HasIndex(task => new { task.UserId, task.CourseId });
            entity.HasMany(task => task.Subtasks)
                .WithOne(subtask => subtask.Task)
                .HasForeignKey(subtask => subtask.TaskId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Subtask>(entity =>
        {
            entity.HasKey(subtask => subtask.Id);
            entity.Property(subtask => subtask.Title).HasMaxLength(200).IsRequired();
            entity.HasIndex(subtask => subtask.TaskId);
        });

        modelBuilder.Entity<WeeklyScheduleItem>(entity =>
        {
            entity.HasKey(item => item.Id);
            entity.Property(item => item.Title).HasMaxLength(100).IsRequired();
            entity.Property(item => item.LocationOrLink).HasMaxLength(200);
            entity.HasIndex(item => new { item.UserId, item.DayOfWeek });
            entity.HasOne(item => item.Course)
                .WithMany()
                .HasForeignKey(item => item.CourseId)
                .OnDelete(DeleteBehavior.NoAction);
        });

        modelBuilder.Entity<WeeklyGoal>(entity =>
        {
            entity.HasKey(goal => goal.Id);
            entity.HasIndex(goal => new { goal.UserId, goal.WeekStartDate }).IsUnique();
        });

        modelBuilder.Entity<PendingRegistration>(entity =>
        {
            entity.HasKey(registration => registration.Id);
            entity.Property(registration => registration.Name).HasMaxLength(80).IsRequired();
            entity.Property(registration => registration.Email).HasMaxLength(254).IsRequired();
            entity.Property(registration => registration.NormalizedEmail).HasMaxLength(254).IsRequired();
            entity.Property(registration => registration.PasswordHash).HasMaxLength(256).IsRequired();
            entity.Property(registration => registration.VerificationTokenHash).HasMaxLength(64).IsRequired();
            entity.HasIndex(registration => registration.NormalizedEmail).IsUnique();
            entity.HasIndex(registration => registration.VerificationTokenHash).IsUnique();
        });
    }
}
