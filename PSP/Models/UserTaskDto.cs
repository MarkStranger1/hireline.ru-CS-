namespace PSP.Models
{
    // Класс UserTaskDto представляет DTO (Data Transfer Object) для задачи
    // Этот класс используется для передачи данных о задаче от клиента (например, из формы) на сервер
    public class UserTaskDto
    {
        // Свойства для данных задачи
        // Эти поля будут использоваться для создания или обновления задачи

        // Название задачи (строка)
        public string Title { get; set; }

        // Идентификатор категории задачи (целое число, внешний ключ на Category)
        public int CategoryId { get; set; }

        // Тип оплаты задачи (строка, например, "PerHour", "PerProject", "Negotiable")
        public string PaymentType { get; set; }

        // Минимальная цена задачи (целое число, может быть null)
        public int? MinPrice { get; set; }

        // Максимальная цена задачи (целое число, может быть null)
        public int? MaxPrice { get; set; }

        // Флаг, который указывает, можно ли обсуждать бюджет задачи
        public bool IsBudgetNegotiable { get; set; }

        // Список навыков, необходимых для выполнения задачи (каждый элемент - строка с названием навыка)
        public List<string> Skills { get; set; }

        // Дата начала выполнения задачи (может быть null)
        public DateTime? StartDate { get; set; }

        // Дата окончания выполнения задачи (может быть null)
        public DateTime? EndDate { get; set; }

        // Описание задачи (строка, может быть null)
        public string Description { get; set; }
    }
}
