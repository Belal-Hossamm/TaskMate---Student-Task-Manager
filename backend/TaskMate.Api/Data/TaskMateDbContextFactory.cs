using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;

namespace TaskMate.Api.Data;

public sealed class TaskMateDbContextFactory : IDesignTimeDbContextFactory<TaskMateDbContext>
{
    public TaskMateDbContext CreateDbContext(string[] args)
    {
        var environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT");
        var configuration = new ConfigurationBuilder()
            .SetBasePath(Directory.GetCurrentDirectory())
            .AddJsonFile("appsettings.json", optional: false)
            .AddJsonFile($"appsettings.{environment}.json", optional: true)
            .AddEnvironmentVariables()
            .Build();
        var connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("ConnectionStrings:DefaultConnection is missing.");
        var options = new DbContextOptionsBuilder<TaskMateDbContext>()
            .UseSqlServer(connectionString)
            .Options;
        return new TaskMateDbContext(options);
    }
}
