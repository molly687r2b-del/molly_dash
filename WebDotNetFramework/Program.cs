using Microsoft.EntityFrameworkCore;
using WebDotNetFramework.Data;

var builder = WebApplication.CreateBuilder(args);

// 1. Enable CORS for React
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// 2. Register DbContext with SQLite
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=app.db"));

// 3. Add controllers
builder.Services.AddControllers();

var app = builder.Build();

// 4. Use CORS Policy
app.UseCors("AllowReact");

app.UseStaticFiles();
app.UseRouting();
app.MapControllers();

app.Run();