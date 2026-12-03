using Infrastructure;
using Microsoft.EntityFrameworkCore;

namespace CinemAPI.Tests.Infrastructure;

// Temporary LocalDB database (real SQL Server, not the InMemory provider: the collation, filtered indexes and
// real query translation are needed). It applies the migrations, so it also checks they apply from scratch.
// It is dropped at the end.
public sealed class SqlServerDatabaseFixture : IAsyncLifetime
{
    public string ConnectionString { get; } =
        $@"Server=(localdb)\MSSQLLocalDB;Database=CinemAPI_Tests_{Guid.NewGuid():N};Trusted_Connection=True;TrustServerCertificate=True;";

    public CinemAPIContext CreateContext() =>
        new(new DbContextOptionsBuilder<CinemAPIContext>().UseSqlServer(ConnectionString).Options);

    public async Task InitializeAsync()
    {
        await using var context = CreateContext();
        await context.Database.MigrateAsync();
    }

    public async Task DisposeAsync()
    {
        await using var context = CreateContext();
        await context.Database.EnsureDeletedAsync();
    }
}

[CollectionDefinition(Name)]
public sealed class SqlServerTestGroup : ICollectionFixture<SqlServerDatabaseFixture>
{
    public const string Name = "SqlServer";
}
