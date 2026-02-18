using Microsoft.EntityFrameworkCore;
using PSP.Models;

namespace PSP.Data
{
    // Контекст базы данных, производный от DbContext
    public class AppDbContext : DbContext
    {
        // Конструктор, который передает параметры для конфигурации контекста базы данных
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        // Определение DbSet для каждой из сущностей базы данных
        public DbSet<UserTask> UserTasks { get; set; }
        public DbSet<KeySkill> KeySkills { get; set; }
        public DbSet<UserTaskKeySkill> UserTaskKeySkills { get; set; }
        public DbSet<Category> Categories { get; set; }

        // Настройка модели базы данных через метод OnModelCreating
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Определение составного ключа для таблицы связи между задачами и ключевыми навыками
            modelBuilder.Entity<UserTaskKeySkill>()
                .HasKey(utks => new { utks.UserTaskId, utks.KeySkillId });

            // Настройка отношений внешнего ключа между сущностями UserTask и UserTaskKeySkill
            modelBuilder.Entity<UserTaskKeySkill>()
                .HasOne(utks => utks.UserTask) // Задача имеет множество ключевых навыков
                .WithMany(ut => ut.UserTaskKeySkills) // Каждый ключевой навык связан с задачей
                .HasForeignKey(utks => utks.UserTaskId); // Связь через UserTaskId

            // Настройка отношений внешнего ключа между сущностями KeySkill и UserTaskKeySkill
            modelBuilder.Entity<UserTaskKeySkill>()
                .HasOne(utks => utks.KeySkill) // Ключевой навык имеет множество задач
                .WithMany(ks => ks.UserTaskKeySkills) // Каждый ключевой навык связан с задачами
                .HasForeignKey(utks => utks.KeySkillId); // Связь через KeySkillId

            // Инициализация категорий с заранее заданными данными
            modelBuilder.Entity<Category>().HasData(
                new Category { Id = 1, Name = "Бухалтерия и финансы" },
                new Category { Id = 2, Name = "IT-сфера" },
                new Category { Id = 3, Name = "Медиа, журналистика и искусство" },
                new Category { Id = 4, Name = "Администрирование и инфраструктура" },
                new Category { Id = 5, Name = "Производство" },
                new Category { Id = 6, Name = "Компьютерная графика и дизайн" },
                new Category { Id = 7, Name = "Маркетинг и связи с общественностью" },
                new Category { Id = 8, Name = "Управление персоналом" },
                new Category { Id = 9, Name = "Аналитика и хранение данных" },
                new Category { Id = 10, Name = "Психология и коучинг" },
                new Category { Id = 11, Name = "Продажи и сопровождение клиентов" },
                new Category { Id = 12, Name = "Строительство и инженерия" },
                new Category { Id = 13, Name = "Юриспруденция" },
                new Category { Id = 14, Name = "Косметология и здоровье" },
                new Category { Id = 15, Name = "Управление и бизнес" },
                new Category { Id = 16, Name = "Транспортная и складская логистика" },
                new Category { Id = 17, Name = "Наука и образование" },
                new Category { Id = 18, Name = "Розничная торговля" },
                new Category { Id = 19, Name = "Сфера обслуживания" },
                new Category { Id = 20, Name = "Другое" }
            );
        }
    }
}
