using Microsoft.AspNetCore.Identity;

namespace TaskMate.Api.Domain;

public sealed class User : IdentityUser<Guid>
{
    public User()
    {
        Id = Guid.NewGuid();
    }

    public string Name { get; set; } = string.Empty;
    public DateTime? PasswordResetAtUtc { get; set; }
    public DateTime CreatedAtUtc { get; set; }
    public ICollection<TaskItem> Tasks { get; set; } = new List<TaskItem>();
    public ICollection<Course> Courses { get; set; } = new List<Course>();
    public ICollection<WeeklyScheduleItem> WeeklySchedules { get; set; } = new List<WeeklyScheduleItem>();
    public ICollection<WeeklyGoal> WeeklyGoals { get; set; } = new List<WeeklyGoal>();
}
