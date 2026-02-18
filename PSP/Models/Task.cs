using System.ComponentModel.DataAnnotations;

namespace PSP.Models
{
    // Модель "UserTask" для представления задачи, которая будет храниться в базе данных
    public class UserTask
    {
        // Определение первичного ключа для задачи
        [Key]
        public int Id { get; set; }

        // Свойство для названия задачи с валидацией (обязательное и ограничение на длину)
        [Required]
        [MaxLength(100, ErrorMessage = "Название задачи не должно превышать 100 символов.")]
        public required string Title { get; set; }

        // Свойства для связи с категорией (внешний ключ)
        [Required]
        public int CategoryId { get; set; }  // Внешний ключ на категорию
        [Required]
        public Category Category { get; set; }  // Навигационное свойство для связи с категорией

        // Свойство для типа оплаты, используя enum
        [Required]
        public PaymentType PaymentType { get; set; } // Enum для типа оплаты (например, по часам, за проект, или обсуждаемый)

        // Свойства для минимальной и максимальной цены
        public int? MinPrice { get; set; } // Минимальная цена
        public int? MaxPrice { get; set; } // Максимальная цена

        // Свойство, указывающее, можно ли обсуждать бюджет
        [Required]
        public bool IsBudgetNegotiable { get; set; } // Флаг для обсуждения бюджета

        // Связь многие ко многим с навыками через промежуточную таблицу UserTaskKeySkill
        public ICollection<UserTaskKeySkill> UserTaskKeySkills { get; set; }

        // Свойства для начала и окончания срока задачи
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }

        // Свойство для описания задачи с валидацией (обязательное и ограничение на длину)
        [Required]
        [MaxLength(1500, ErrorMessage = "Описание не должно превышать 1500 символов.")]
        public required string Description { get; set; }
    }

    // Перечисление для типов оплаты задачи
    public enum PaymentType
    {
        PerHour,    // Оплата за час
        PerProject, // Оплата за проект
        Negotiable  // Оплата обсуждаемая
    }
}
