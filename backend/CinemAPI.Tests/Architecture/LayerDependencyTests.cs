using Microsoft.EntityFrameworkCore;

namespace CinemAPI.Tests.Architecture;

// GetReferencedAssemblies only lists what the compiled code really uses, so these tests catch a real
// violation, not a forgotten reference in the .csproj.
[Trait("Category", "Unit")]
public sealed class LayerDependencyTests
{
    private static List<string> ReferencesOf(Type typeInAssembly) =>
        typeInAssembly.Assembly.GetReferencedAssemblies().Select(a => a.Name ?? string.Empty).ToList();

    private static bool IsFramework(string name) =>
        name.StartsWith("Microsoft.EntityFrameworkCore", StringComparison.Ordinal)
        || name.StartsWith("Microsoft.AspNetCore", StringComparison.Ordinal);

    [Fact]
    public void DomainAssembly_References_ExcludeOtherLayersAndFrameworks()
    {
        var references = ReferencesOf(typeof(global::Domain.Entities.Movie));

        Assert.DoesNotContain(references, n => n is "Application" or "Infrastructure" or "WebApi" || IsFramework(n));
    }

    [Fact]
    public void ApplicationAssembly_References_ExcludeInfrastructureWebApiAndFrameworks()
    {
        var references = ReferencesOf(typeof(global::Application.Services.ShowtimeService));

        Assert.DoesNotContain(references, n => n is "Infrastructure" or "WebApi" || IsFramework(n));
    }

    [Fact]
    public void ControllerConstructors_Parameters_ExcludeRepositoriesAndDbContext()
    {
        var constructorParameters = typeof(global::WebApi.Controllers.MovieController).Assembly.GetTypes()
            .Where(t => t.Name.EndsWith("Controller", StringComparison.Ordinal))
            .SelectMany(t => t.GetConstructors())
            .SelectMany(c => c.GetParameters())
            .Select(p => p.ParameterType)
            .ToList();

        Assert.NotEmpty(constructorParameters);
        Assert.DoesNotContain(constructorParameters, p =>
            p.Name.EndsWith("Repository", StringComparison.Ordinal) || typeof(DbContext).IsAssignableFrom(p));
    }

    [Fact]
    public void Controllers_DependOnServiceInterfaces_NotConcreteServices()
    {
        var serviceParameters = typeof(global::WebApi.Controllers.MovieController).Assembly.GetTypes()
            .Where(t => t.Name.EndsWith("Controller", StringComparison.Ordinal))
            .SelectMany(t => t.GetConstructors())
            .SelectMany(c => c.GetParameters())
            .Select(p => p.ParameterType)
            .Where(p => p.Name.EndsWith("Service", StringComparison.Ordinal))
            .ToList();

        Assert.NotEmpty(serviceParameters);
        Assert.All(serviceParameters, p => Assert.True(p.IsInterface, $"{p.Name} debería ser una interfaz."));
    }
}
