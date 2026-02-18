using System.ComponentModel.DataAnnotations;

namespace PSP.Models
{
    // Модель категории, представляющая таблицу "Categories" в базе данных
    public class Category
    {
        // Определение первичного ключа для таблицы
        [Key]
        public int Id { get; set; }

        // Свойство для названия категории с валидацией
        [Required] // Указывает, что значение должно быть обязательно
        [MaxLength(100, ErrorMessage = "Название категории не должно превышать 100 символов.")] // Ограничение на максимальную длину строки
        public required string Name { get; set; } // Свойство для хранения названия категории
    }
}
