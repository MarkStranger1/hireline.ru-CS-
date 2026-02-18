using Microsoft.EntityFrameworkCore;
using PSP.Data;

var builder = WebApplication.CreateBuilder(args);

// Добавление сервисов в контейнер
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        // Конфигурация сериализации JSON
        // Игнорирование циклических ссылок для предотвращения ошибок сериализации
        options.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;

        // Опциональная настройка для более читаемого JSON с отступами
        options.JsonSerializerOptions.WriteIndented = true;
    });

// Добавление контекста базы данных с использованием SQL Server
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"))
);

// Создание приложения
var app = builder.Build();

// Настройка HTTP конвейера запросов
if (!app.Environment.IsDevelopment())
{
    // Обработка исключений для не-разработческой среды
    app.UseExceptionHandler("/Home/Error");

    // Включение HSTS (HTTP Strict Transport Security) для повышения безопасности
    app.UseHsts();
}

// Редирект на HTTPS
app.UseHttpsRedirection();

// Обслуживание статических файлов (например, изображения, CSS, JavaScript)
app.UseStaticFiles(); // Один вызов для всех статических файлов

// Настройка маршрутизации запросов
app.UseRouting();

// Включение авторизации
app.UseAuthorization();

// Подключение контроллеров для обработки HTTP-запросов к маршрутам /api/*
app.MapControllers();

// Запуск приложения
app.Run();
