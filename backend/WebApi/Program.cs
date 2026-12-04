using Application;
using Infrastructure;
using Infrastructure.Data;
using WebApi.OpenApi;

var builder = WebApplication.CreateBuilder(args);

#region Layers
builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);
#endregion

#region OpenAPI
builder.Services.AddOpenApi(options =>
{
    options.AddDocumentTransformer<BearerSecurityTransformer>();
    options.AddOperationTransformer<BearerSecurityTransformer>();
});
#endregion

#region Controllers and errors
builder.Services.AddControllers();
builder.Services.AddProblemDetails(options =>
    options.CustomizeProblemDetails = context =>
    {
        // The generic 500 gets a Spanish title and no internal details. The 401/403 from [Authorize] has no
        // detail; the ones a controller answers with Problem(...) already carry theirs and aren't overwritten.
        var problem = context.ProblemDetails;
        switch (problem.Status)
        {
            case StatusCodes.Status500InternalServerError:
                problem.Title = "Ocurrió un error inesperado.";
                break;
            case StatusCodes.Status401Unauthorized when problem.Detail is null:
                problem.Title = "No autenticado";
                problem.Detail = "Iniciá sesión para continuar (o tu sesión venció).";
                break;
            case StatusCodes.Status403Forbidden when problem.Detail is null:
                problem.Title = "Acceso denegado";
                problem.Detail = "Tu usuario no tiene permiso para esta operación.";
                break;
        }
    });
#endregion

#region CORS
var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
        policy.WithOrigins(allowedOrigins)
              .AllowAnyHeader()
              .AllowAnyMethod());
});
#endregion

#region Health checks
builder.Services.AddHealthChecks();
#endregion

var app = builder.Build();

#region Pipeline
// Unhandled exceptions are logged and answered with a generic 500. With AddProblemDetails, error responses
// without a body (unknown route, 405) also come out as ProblemDetails: the front end always gets the same shape.
app.UseExceptionHandler();
app.UseStatusCodePages();

// Initial SuperAdmin in every environment; demo data (Bogus and demo users) never outside Development.
await DataInitializer.InitializeAsync(app.Services, seedDemoData: app.Environment.IsDevelopment());

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

// CORS before authentication (the preflight has no token), and everything before MapControllers.
app.UseCors("AllowReactApp");
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// For the deploy: answers 200 "Healthy" while the API is up. Anonymous, like any endpoint without [Authorize].
app.MapHealthChecks("/api/health");
#endregion

await app.RunAsync();
