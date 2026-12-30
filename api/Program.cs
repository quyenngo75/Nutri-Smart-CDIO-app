using NutriSmart.Services;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddSingleton<MenuService>();
if (builder.Configuration["WebOrigin"] is string origin)
    builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
        policy.WithOrigins(origin).WithMethods("GET").WithHeaders("Authorization")));

var app = builder.Build();
if (app.Configuration["WebOrigin"] != null) app.UseCors();
app.MapControllers();
app.Run();
