using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using System.Threading;
using Microsoft.Extensions.Logging;
using Microsoft.Data.SqlClient;
using System.Linq;
using FescApi.Data;
using FescApi.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Add DbContext
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        sqlOptions => sqlOptions.EnableRetryOnFailure(5, TimeSpan.FromSeconds(5), null)
    ));

// Add Authentication
var jwtSettings = builder.Configuration.GetSection("JwtSettings");
var secretKey = Encoding.ASCII.GetBytes(jwtSettings["SecretKey"] ?? "your-secret-key-here-must-be-at-least-32-characters-long");

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(secretKey),
        ValidateIssuer = false,
        ValidateAudience = false,
        ValidateLifetime = true,
        ClockSkew = TimeSpan.Zero
    };
});

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", builder =>
    {
        builder.AllowAnyOrigin()
               .AllowAnyMethod()
               .AllowAnyHeader();
    });
});

// Add Services
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<ITaskService, TaskService>();

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseRouting();
app.UseCors("AllowAngular");
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// Create database if it doesn't exist
using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
    var logger = scope.ServiceProvider.GetRequiredService<ILogger<Program>>();
    const int maxRetries = 8;
    var migrated = false;
    var hasMigrations = dbContext.Database.GetMigrations().Any();

    for (var attempt = 1; attempt <= maxRetries; attempt++)
    {
        try
        {
            logger.LogInformation("Starting database init attempt {Attempt}/{Max}. Migrations found: {HasMigrations}", attempt, maxRetries, hasMigrations);

            if (hasMigrations)
            {
                dbContext.Database.Migrate();
            }
            else
            {
                logger.LogWarning("No EF Core migrations found. Using EnsureCreated to build schema.");
                dbContext.Database.EnsureCreated();
            }

            logger.LogInformation("Database ready (attempt {Attempt}/{Max})", attempt, maxRetries);
            migrated = true;
            break;
        }
        catch (SqlException ex) when (attempt < maxRetries)
        {
            logger.LogWarning(ex, "Database init failed (attempt {Attempt}/{Max}). Retrying in 5s", attempt, maxRetries);
            Thread.Sleep(TimeSpan.FromSeconds(5));
        }
        catch (Exception ex) when (attempt < maxRetries)
        {
            logger.LogWarning(ex, "Unexpected error initializing database (attempt {Attempt}/{Max}). Retrying in 5s", attempt, maxRetries);
            Thread.Sleep(TimeSpan.FromSeconds(5));
        }
    }

    if (!migrated)
    {
        try
        {
            logger.LogError("Database initialization did not complete after {Max} attempts. Applying EnsureCreated as fallback.", maxRetries);
            dbContext.Database.EnsureCreated();
        }
        catch (Exception ex)
        {
            logger.LogCritical(ex, "Database EnsureCreated fallback failed.");
            throw;
        }
    }
}

app.Run();
