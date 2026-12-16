using System;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using TaskMate.Api.Data;

#nullable disable

namespace TaskMate.Api.Data.Migrations;

[DbContext(typeof(TaskMateDbContext))]
[Migration("20261122140000_AddAcademicFeatures")]
public partial class AddAcademicFeatures : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropIndex(
            name: "IX_Courses_UserId_Name",
            table: "Courses");

        migrationBuilder.AddColumn<string>(
            name: "Code",
            table: "Courses",
            type: "TEXT",
            maxLength: 30,
            nullable: false,
            defaultValue: "");

        migrationBuilder.AddColumn<string>(
            name: "InstructorName",
            table: "Courses",
            type: "TEXT",
            maxLength: 100,
            nullable: true);

        migrationBuilder.AddColumn<Guid>(
            name: "CourseId",
            table: "Tasks",
            type: "TEXT",
            nullable: true);

        migrationBuilder.AddColumn<string>(
            name: "AttachmentUrl",
            table: "Tasks",
            type: "TEXT",
            maxLength: 1000,
            nullable: true);

        migrationBuilder.AddColumn<int>(
            name: "ReminderMinutesBefore",
            table: "Tasks",
            type: "INTEGER",
            nullable: true);

        migrationBuilder.AddColumn<DateTime>(
            name: "ReminderDateTime",
            table: "Tasks",
            type: "TEXT",
            nullable: true);

        migrationBuilder.AddColumn<TimeOnly>(
            name: "DueTime",
            table: "Tasks",
            type: "TEXT",
            nullable: true);

        migrationBuilder.AddColumn<decimal>(
            name: "ExpectedGrade",
            table: "Tasks",
            type: "TEXT",
            precision: 5,
            scale: 2,
            nullable: true);

        migrationBuilder.AddColumn<decimal>(
            name: "ActualGrade",
            table: "Tasks",
            type: "TEXT",
            precision: 5,
            scale: 2,
            nullable: true);

        migrationBuilder.AddColumn<int>(
            name: "PomodoroSessionsCount",
            table: "Tasks",
            type: "INTEGER",
            nullable: false,
            defaultValue: 0);

        migrationBuilder.AddColumn<int>(
            name: "PomodoroMinutesSpent",
            table: "Tasks",
            type: "INTEGER",
            nullable: false,
            defaultValue: 0);

        migrationBuilder.CreateTable(
            name: "Subtasks",
            columns: table => new
            {
                Id = table.Column<Guid>(type: "TEXT", nullable: false),
                TaskId = table.Column<Guid>(type: "TEXT", nullable: false),
                Title = table.Column<string>(type: "TEXT", maxLength: 200, nullable: false),
                IsCompleted = table.Column<bool>(type: "INTEGER", nullable: false),
                CreatedAtUtc = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Subtasks", x => x.Id);
                table.ForeignKey(
                    name: "FK_Subtasks_Tasks_TaskId",
                    column: x => x.TaskId,
                    principalTable: "Tasks",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.Sql(
            """
            INSERT INTO "Subtasks" ("Id", "TaskId", "Title", "IsCompleted", "CreatedAtUtc")
            SELECT "Id", "TaskItemId", "Title", "IsCompleted", strftime('%Y-%m-%d %H:%M:%f', 'now')
            FROM "TaskSubtasks";
            """);

        migrationBuilder.DropTable(name: "TaskSubtasks");

        migrationBuilder.CreateTable(
            name: "WeeklyGoals",
            columns: table => new
            {
                Id = table.Column<Guid>(type: "TEXT", nullable: false),
                UserId = table.Column<Guid>(type: "TEXT", nullable: false),
                WeekStartDate = table.Column<DateOnly>(type: "TEXT", nullable: false),
                TargetTasksCount = table.Column<int>(type: "INTEGER", nullable: false),
                CreatedAtUtc = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_WeeklyGoals", x => x.Id);
                table.ForeignKey(
                    name: "FK_WeeklyGoals_Users_UserId",
                    column: x => x.UserId,
                    principalTable: "Users",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "WeeklySchedules",
            columns: table => new
            {
                Id = table.Column<Guid>(type: "TEXT", nullable: false),
                UserId = table.Column<Guid>(type: "TEXT", nullable: false),
                CourseId = table.Column<Guid>(type: "TEXT", nullable: true),
                Title = table.Column<string>(type: "TEXT", maxLength: 100, nullable: false),
                DayOfWeek = table.Column<int>(type: "INTEGER", nullable: false),
                StartTime = table.Column<TimeOnly>(type: "TEXT", nullable: false),
                EndTime = table.Column<TimeOnly>(type: "TEXT", nullable: false),
                LocationOrLink = table.Column<string>(type: "TEXT", maxLength: 200, nullable: true),
                CreatedAtUtc = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_WeeklySchedules", x => x.Id);
                table.ForeignKey(
                    name: "FK_WeeklySchedules_Courses_CourseId",
                    column: x => x.CourseId,
                    principalTable: "Courses",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.SetNull);
                table.ForeignKey(
                    name: "FK_WeeklySchedules_Users_UserId",
                    column: x => x.UserId,
                    principalTable: "Users",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_Courses_UserId_Code",
            table: "Courses",
            columns: new[] { "UserId", "Code" });

        migrationBuilder.CreateIndex(
            name: "IX_Subtasks_TaskId",
            table: "Subtasks",
            column: "TaskId");

        migrationBuilder.CreateIndex(
            name: "IX_Tasks_CourseId",
            table: "Tasks",
            column: "CourseId");

        migrationBuilder.CreateIndex(
            name: "IX_Tasks_UserId_CourseId",
            table: "Tasks",
            columns: new[] { "UserId", "CourseId" });

        migrationBuilder.CreateIndex(
            name: "IX_WeeklyGoals_UserId_WeekStartDate",
            table: "WeeklyGoals",
            columns: new[] { "UserId", "WeekStartDate" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_WeeklySchedules_CourseId",
            table: "WeeklySchedules",
            column: "CourseId");

        migrationBuilder.CreateIndex(
            name: "IX_WeeklySchedules_UserId_DayOfWeek",
            table: "WeeklySchedules",
            columns: new[] { "UserId", "DayOfWeek" });
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "Subtasks");
        migrationBuilder.DropTable(name: "WeeklyGoals");
        migrationBuilder.DropTable(name: "WeeklySchedules");

        migrationBuilder.DropIndex(name: "IX_Courses_UserId_Code", table: "Courses");
        migrationBuilder.DropIndex(name: "IX_Tasks_CourseId", table: "Tasks");
        migrationBuilder.DropIndex(name: "IX_Tasks_UserId_CourseId", table: "Tasks");

        migrationBuilder.DropColumn(name: "Code", table: "Courses");
        migrationBuilder.DropColumn(name: "InstructorName", table: "Courses");
        migrationBuilder.DropColumn(name: "CourseId", table: "Tasks");
        migrationBuilder.DropColumn(name: "AttachmentUrl", table: "Tasks");
        migrationBuilder.DropColumn(name: "ReminderMinutesBefore", table: "Tasks");
        migrationBuilder.DropColumn(name: "ReminderDateTime", table: "Tasks");
        migrationBuilder.DropColumn(name: "DueTime", table: "Tasks");
        migrationBuilder.DropColumn(name: "ExpectedGrade", table: "Tasks");
        migrationBuilder.DropColumn(name: "ActualGrade", table: "Tasks");
        migrationBuilder.DropColumn(name: "PomodoroSessionsCount", table: "Tasks");
        migrationBuilder.DropColumn(name: "PomodoroMinutesSpent", table: "Tasks");

        migrationBuilder.CreateTable(
            name: "TaskSubtasks",
            columns: table => new
            {
                Id = table.Column<Guid>(type: "TEXT", nullable: false),
                TaskItemId = table.Column<Guid>(type: "TEXT", nullable: false),
                Title = table.Column<string>(type: "TEXT", maxLength: 200, nullable: false),
                IsCompleted = table.Column<bool>(type: "INTEGER", nullable: false),
                SortOrder = table.Column<int>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_TaskSubtasks", x => x.Id);
                table.ForeignKey(
                    name: "FK_TaskSubtasks_Tasks_TaskItemId",
                    column: x => x.TaskItemId,
                    principalTable: "Tasks",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_TaskSubtasks_TaskItemId_SortOrder",
            table: "TaskSubtasks",
            columns: new[] { "TaskItemId", "SortOrder" });

        migrationBuilder.CreateIndex(
            name: "IX_Courses_UserId_Name",
            table: "Courses",
            columns: new[] { "UserId", "Name" });
    }
}
