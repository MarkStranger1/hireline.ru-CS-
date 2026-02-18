using System.ComponentModel.DataAnnotations;

namespace PSP.Models
{
    // Модель "KeySkill", представляющая таблицу "KeySkills" в базе данных
    public class KeySkill
    {
        // Определение первичного ключа для таблицы
        [Key]
        public int Id { get; set; }

        // Свойство для названия навыка с валидацией
        [Required] // Указывает, что значение должно быть обязательно
        [MaxLength(100, ErrorMessage = "Навыки не должны превышать 100 символов.")] // Ограничение на максимальную длину строки
        public required string Name { get; set; } // Свойство для хранения названия навыка

        // Связь с таблицей UserTask через промежуточную таблицу
        public ICollection<UserTaskKeySkill> UserTaskKeySkills { get; set; }
    }

    // Промежуточная модель для связи "многие ко многим" между задачами (UserTask) и навыками (KeySkill)
    public class UserTaskKeySkill
    {
        // Внешний ключ на модель UserTask
        public int UserTaskId { get; set; }
        public UserTask UserTask { get; set; } // Навигационное свойство для связи с UserTask

        // Внешний ключ на модель KeySkill
        public int KeySkillId { get; set; }
        public KeySkill KeySkill { get; set; } // Навигационное свойство для связи с KeySkill
    }
}
