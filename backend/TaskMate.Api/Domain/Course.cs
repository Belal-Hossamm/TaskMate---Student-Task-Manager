namespace TaskMate.Api.Domain;

public sealed class Course
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public User? User { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
    public string Color { get; set; } = "#6355ee";
    public string? InstructorName { get; set; }
    public DateTime CreatedAtUtc { get; set; }
    public ICollection<TaskItem> Tasks { get; set; } = new List<TaskItem>();
}
