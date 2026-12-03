using Application;
using Infrastructure;
using Infrastructure.Data;
using WebApi.Security;

var builder = WebApplication.CreateBuilder(args);

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi(options =>
{
    options.AddDocumentTransformer<BearerSecurityTransformer>();
    options.AddOperationTransformer<BearerSecurityTransformer>();
});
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

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
        policy.WithOrigins(allowedOrigins)
              .AllowAnyHeader()
              .AllowAnyMethod());
});

builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddApiSecurity(builder.Configuration);

var app = builder.Build();

// Unhandled exceptions are logged and answered with a generic 500. With AddProblemDetails, error responses
// without a body (unknown route, 405) also come out as ProblemDetails: the front end always gets the same shape.
app.UseExceptionHandler();
app.UseStatusCodePages();

// Rehash de contraseñas viejas y SuperAdmin inicial en todos los ambientes; datos de prueba (Bogus y
// usuarios demo) nunca fuera de Development.
await DataInitializer.InitializeAsync(app.Services, seedDemoData: app.Environment.IsDevelopment());

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

// CORS antes de la autenticación (el preflight no lleva token) y todo antes de MapControllers.
app.UseCors("AllowReactApp");
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

await app.RunAsync();
