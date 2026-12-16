using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TaskMate.Api.Data.SqlServerMigrations
{
    /// <inheritdoc />
    public partial class TrackCompletionAndPasswordReset : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "PasswordResetAtUtc",
                table: "Users",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<DateTime>(
                name: "CompletedAtUtc",
                table: "Tasks",
                type: "datetime2",
                nullable: true);

            // Older rows have no completion history. Preserve their previous reporting date once.
            migrationBuilder.Sql("EXEC(N'UPDATE [Tasks] SET [CompletedAtUtc] = [UpdatedAtUtc] WHERE [Status] = N''Completed'' AND [CompletedAtUtc] IS NULL')");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PasswordResetAtUtc",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "CompletedAtUtc",
                table: "Tasks");
        }
    }
}
