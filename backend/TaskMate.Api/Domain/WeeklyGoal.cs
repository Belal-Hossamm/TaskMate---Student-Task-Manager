namespace TaskMate.Api.Domain;

public sealed class WeeklyGoal
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public User? User { get; set; }
    public DateOnly WeekStartDate { get; set; }
    public int TargetTasksCount { get; set; } = 5;
    public DateTime CreatedAtUtc { get; set; }
}
