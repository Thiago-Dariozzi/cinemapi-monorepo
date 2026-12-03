using Domain.Entities;
using Infrastructure;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;

namespace CinemAPI.Tests.Infrastructure;

// Its own database (not the fixture's shared one): it has to sit at an earlier migration.
[Trait("Category", "Integration")]
public sealed class MigrationTests
{
    [Fact]
    public async Task AddMovieIsShowing_WithExistingMovies_LeavesThemShowing()
    {
        var connectionString =
            $@"Server=(localdb)\MSSQLLocalDB;Database=CinemAPI_MigrationTests_{Guid.NewGuid():N};Trusted_Connection=True;TrustServerCertificate=True;";
        await using var context = new CinemAPIContext(
            new DbContextOptionsBuilder<CinemAPIContext>().UseSqlServer(connectionString).Options);
        var migrator = context.GetService<IMigrator>();

        try
        {
            await migrator.MigrateAsync("AddShowtimeScreenStartTimeIndex");
            var genreId = Guid.NewGuid();
            var movieId = Guid.NewGuid();
            await context.Database.ExecuteSqlAsync(
                $"INSERT INTO Genres (Id, Name, IsActive) VALUES ({genreId}, N'Drama', 1)");
            await context.Database.ExecuteSqlAsync(
                $"INSERT INTO Movies (Id, Title, DurationMinutes, GenreId, ImageUrl, ReleaseDate, IsActive) VALUES ({movieId}, N'Vieja', 100, {genreId}, N'', '2020-01-01', 1)");

            await migrator.MigrateAsync();

            var isShowing = await context.Database
                .SqlQuery<bool>($"SELECT IsShowing AS Value FROM Movies WHERE Id = {movieId}")
                .SingleAsync();
            Assert.True(isShowing);
        }
        finally
        {
            await context.Database.EnsureDeletedAsync();
        }
    }

    // Edited by hand: EF proposed dropping Password and creating an empty PasswordHash. The old value has to
    // arrive intact.
    [Fact]
    public async Task RenameUserPasswordToPasswordHash_WithExistingUsers_KeepsTheirPasswords()
    {
        var connectionString =
            $@"Server=(localdb)\MSSQLLocalDB;Database=CinemAPI_MigrationTests_{Guid.NewGuid():N};Trusted_Connection=True;TrustServerCertificate=True;";
        await using var context = new CinemAPIContext(
            new DbContextOptionsBuilder<CinemAPIContext>().UseSqlServer(connectionString).Options);
        var migrator = context.GetService<IMigrator>();

        try
        {
            await migrator.MigrateAsync("AddMovieIsShowing");
            var userId = Guid.NewGuid();
            await context.Database.ExecuteSqlAsync(
                $"INSERT INTO Users (Id, Name, Email, Password, Role, IsActive) VALUES ({userId}, N'Ana', N'ana@cine.com', N'clave-vieja', N'Client', 1)");

            await migrator.MigrateAsync();

            var passwordHash = await context.Database
                .SqlQuery<string>($"SELECT PasswordHash AS Value FROM Users WHERE Id = {userId}")
                .SingleAsync();
            Assert.Equal("clave-vieja", passwordHash);
        }
        finally
        {
            await context.Database.EnsureDeletedAsync();
        }
    }

    // Old tickets (movie + screen + user, no showtime or seat) become purchases with a seat.
    [Fact]
    public async Task AddSeatLayoutFeesAndPurchases_WithExistingScreensAndTickets_MigratesThem()
    {
        var connectionString =
            $@"Server=(localdb)\MSSQLLocalDB;Database=CinemAPI_MigrationTests_{Guid.NewGuid():N};Trusted_Connection=True;TrustServerCertificate=True;";
        await using var context = new CinemAPIContext(
            new DbContextOptionsBuilder<CinemAPIContext>().UseSqlServer(connectionString).Options);
        var migrator = context.GetService<IMigrator>();

        try
        {
            await migrator.MigrateAsync("RenameUserPasswordToPasswordHash");
            var genreId = Guid.NewGuid();
            var movieId = Guid.NewGuid();
            var tinyScreen = Guid.NewGuid();  // 2 places → 1 row × 10 seats
            var bigScreen = Guid.NewGuid();  // 25 places → 3 rows × 10
            var emptyScreen = Guid.NewGuid();  // no showtimes of that movie
            var userId = Guid.NewGuid();
            var earlyShowtime = Guid.NewGuid();
            var laterShowtime = Guid.NewGuid();
            var bigShowtime = Guid.NewGuid();
            await context.Database.ExecuteSqlAsync($"INSERT INTO Genres (Id, Name, IsActive) VALUES ({genreId}, N'Drama', 1)");
            await context.Database.ExecuteSqlAsync(
                $"INSERT INTO Movies (Id, Title, DurationMinutes, GenreId, ImageUrl, ReleaseDate, IsActive, IsShowing) VALUES ({movieId}, N'Vieja', 100, {genreId}, N'', '2020-01-01', 1, 1)");
            await context.Database.ExecuteSqlAsync($"INSERT INTO Screens (Id, Name, Capacity, IsActive) VALUES ({tinyScreen}, N'Chica', 2, 1)");
            await context.Database.ExecuteSqlAsync($"INSERT INTO Screens (Id, Name, Capacity, IsActive) VALUES ({bigScreen}, N'Grande', 25, 1)");
            await context.Database.ExecuteSqlAsync($"INSERT INTO Screens (Id, Name, Capacity, IsActive) VALUES ({emptyScreen}, N'Vacía', 500, 1)");
            await context.Database.ExecuteSqlAsync(
                $"INSERT INTO Users (Id, Name, Email, PasswordHash, Role, IsActive) VALUES ({userId}, N'Ana', N'ana@cine.com', N'x', N'Client', 1)");
            await context.Database.ExecuteSqlAsync(
                $"INSERT INTO Showtimes (Id, MovieId, ScreenId, StartTime, Price, IsActive) VALUES ({earlyShowtime}, {movieId}, {tinyScreen}, '2026-10-01T18:00:00', 10, 1)");
            await context.Database.ExecuteSqlAsync(
                $"INSERT INTO Showtimes (Id, MovieId, ScreenId, StartTime, Price, IsActive) VALUES ({laterShowtime}, {movieId}, {tinyScreen}, '2026-10-05T18:00:00', 10, 1)");
            await context.Database.ExecuteSqlAsync(
                $"INSERT INTO Showtimes (Id, MovieId, ScreenId, StartTime, Price, IsActive) VALUES ({bigShowtime}, {movieId}, {bigScreen}, '2026-10-05T18:00:00', 10, 1)");

            // Bought on 03/10 in the small screen: the first showtime from that date is the 05/10 one.
            var first = await InsertLegacyTicketAsync(context, movieId, tinyScreen, userId, "2026-10-03T10:00", 9.5m);
            var second = await InsertLegacyTicketAsync(context, movieId, tinyScreen, userId, "2026-10-03T11:00", 9.5m);
            // 8 more fill the small screen's 10 seats; the eleventh doesn't fit and is deleted.
            for (var i = 0; i < 8; i++)
            {
                await InsertLegacyTicketAsync(context, movieId, tinyScreen, userId, "2026-10-03T12:00", 9.5m);
            }

            var overflow = await InsertLegacyTicketAsync(context, movieId, tinyScreen, userId, "2026-10-04T12:00", 9.5m);
            // Bought after every showtime: the closest one.
            var late = await InsertLegacyTicketAsync(context, movieId, bigScreen, userId, "2026-10-20T10:00", 12m);
            // No showtime of that movie on that screen: deleted.
            var orphan = await InsertLegacyTicketAsync(context, movieId, emptyScreen, userId, "2026-10-03T10:00", 8m);

            await migrator.MigrateAsync();

            var layouts = await context.Screens.IgnoreQueryFilters().OrderBy(s => s.Name)
                .Select(s => new { s.Name, s.Rows, s.SeatsPerRow }).ToListAsync();
            Assert.Equal(
                [new { Name = "Chica", Rows = 1, SeatsPerRow = 10 }, new { Name = "Grande", Rows = 3, SeatsPerRow = 10 }, new { Name = "Vacía", Rows = 26, SeatsPerRow = 20 }],
                layouts);

            var tickets = await context.Tickets.IgnoreQueryFilters().ToListAsync();
            Assert.Equal(11, tickets.Count);
            Assert.DoesNotContain(tickets, t => t.Id == overflow || t.Id == orphan);
            var byId = tickets.ToDictionary(t => t.Id);
            Assert.Equal((laterShowtime, 1, 1), (byId[first].ShowtimeId, byId[first].SeatRow, byId[first].SeatNumber));
            Assert.Equal((laterShowtime, 1, 2), (byId[second].ShowtimeId, byId[second].SeatRow, byId[second].SeatNumber));
            Assert.Equal((bigShowtime, 1, 1), (byId[late].ShowtimeId, byId[late].SeatRow, byId[late].SeatNumber));

            var purchases = await context.Purchases.IgnoreQueryFilters().ToListAsync();
            Assert.Equal(11, purchases.Count);
            Assert.All(tickets, t => Assert.Equal(t.Id, t.PurchaseId));
            var latePurchase = purchases.Single(p => p.Id == late);
            Assert.Equal((userId, new DateTime(2026, 10, 20, 10, 0, 0), 12m, 0m, 12m, PurchaseStatus.Confirmed),
                (latePurchase.UserId, latePurchase.CreatedAt, latePurchase.Subtotal, latePurchase.FeeAmount, latePurchase.Total, latePurchase.Status));
        }
        finally
        {
            await context.Database.EnsureDeletedAsync();
        }
    }

    private static async Task<Guid> InsertLegacyTicketAsync(
        CinemAPIContext context, Guid movieId, Guid screenId, Guid userId, string buyDate, decimal price)
    {
        var id = Guid.NewGuid();
        var date = DateTime.Parse(buyDate, System.Globalization.CultureInfo.InvariantCulture);
        await context.Database.ExecuteSqlAsync(
            $"INSERT INTO Tickets (Id, MovieId, ScreenId, UserId, BuyDate, FinalPrice, IsActive) VALUES ({id}, {movieId}, {screenId}, {userId}, {date}, {price}, 1)");
        return id;
    }
}
