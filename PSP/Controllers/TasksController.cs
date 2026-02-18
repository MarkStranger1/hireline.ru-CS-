using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PSP.Data;
using PSP.Models;

namespace PSP.Controllers
{
    // Определение контроллера для задач с маршрутом "api/[controller]"
    [Route("api/[controller]")]
    [ApiController]
    public class TasksController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Конструктор контроллера, принимает контекст базы данных
        public TasksController(AppDbContext context)
        {
            _context = context;
        }

        // Метод для получения списка задач с фильтрацией по различным параметрам
        [HttpGet]
        public async Task<ActionResult> GetTasks(
            [FromQuery] string? query,
            [FromQuery] int? categoryId,
            [FromQuery] string? skills,
            [FromQuery] int? minPrice,
            [FromQuery] int? maxPrice,
            [FromQuery] bool? isBudgetNegotiable,
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 5)
        {
            // Инициализация запроса для выборки задач с необходимыми включениями
            IQueryable<UserTask> tasksQuery = _context.UserTasks
                .Include(t => t.Category)
                .Include(t => t.UserTaskKeySkills)
                .ThenInclude(utks => utks.KeySkill);

            // Применение фильтрации по параметру "query" (по названию задачи)
            if (!string.IsNullOrEmpty(query))
            {
                tasksQuery = tasksQuery.Where(t => t.Title.Contains(query));
            }

            // Применение фильтрации по категории, если передан categoryId
            if (categoryId.HasValue)
            {
                tasksQuery = tasksQuery.Where(t => t.CategoryId == categoryId.Value);
            }

            // Применение фильтрации по диапазону цен
            if (minPrice.HasValue && maxPrice.HasValue)
            {
                tasksQuery = tasksQuery.Where(t =>
                    (t.MaxPrice >= minPrice.Value) &&
                    (t.MinPrice <= maxPrice.Value));
            }
            else if (minPrice.HasValue)
            {
                tasksQuery = tasksQuery.Where(t => t.MaxPrice >= minPrice.Value);
            }
            else if (maxPrice.HasValue)
            {
                tasksQuery = tasksQuery.Where(t => t.MinPrice <= maxPrice.Value);
            }

            // Применение фильтрации по доступности обсуждения бюджета
            if (isBudgetNegotiable.HasValue)
            {
                tasksQuery = tasksQuery.Where(t => t.IsBudgetNegotiable == isBudgetNegotiable.Value);
            }

            // Получаем общее количество задач для пагинации
            var totalCount = await tasksQuery.CountAsync();

            // Выполняем запрос с сортировкой по дате начала и применяем пагинацию
            var tasks = await tasksQuery
                .OrderByDescending(t => t.StartDate)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            // Возвращаем данные о задачах и общее количество для пагинации
            return Ok(new { totalCount, tasks });
        }

        // Метод для создания новой задачи
        [HttpPost]
        public async Task<ActionResult<UserTask>> CreateTask([FromBody] UserTaskDto taskDto)
        {
            // Создаем новый объект задачи на основе переданных данных
            var newTask = new UserTask
            {
                Title = taskDto.Title,
                CategoryId = taskDto.CategoryId,
                PaymentType = Enum.Parse<PaymentType>(taskDto.PaymentType, true),
                MinPrice = taskDto.MinPrice,
                MaxPrice = taskDto.MaxPrice,
                IsBudgetNegotiable = taskDto.IsBudgetNegotiable,
                StartDate = taskDto.StartDate,
                EndDate = taskDto.EndDate,
                Description = taskDto.Description,
                UserTaskKeySkills = new List<UserTaskKeySkill>()
            };

            // Обработка ключевых навыков задачи
            if (taskDto.Skills != null && taskDto.Skills.Any())
            {
                var uniqueSkills = taskDto.Skills.Distinct().ToList();

                foreach (var skillName in uniqueSkills)
                {
                    // Проверка на наличие навыка в базе данных
                    var skill = await _context.KeySkills
                        .FirstOrDefaultAsync(s => s.Name == skillName);

                    if (skill == null)
                    {
                        // Если навыка нет в базе, создаем новый и добавляем в базу данных
                        skill = new KeySkill { Name = skillName };
                        _context.KeySkills.Add(skill);
                        await _context.SaveChangesAsync();
                    }

                    // Добавляем связь навыка с задачей
                    newTask.UserTaskKeySkills.Add(new UserTaskKeySkill
                    {
                        KeySkillId = skill.Id,
                        UserTask = newTask
                    });
                }
            }

            // Добавляем новую задачу в базу данных
            _context.UserTasks.Add(newTask);
            await _context.SaveChangesAsync();

            // Возвращаем созданную задачу с HTTP статусом 201 (создано)
            return CreatedAtAction(nameof(GetTaskById), new { id = newTask.Id }, newTask);
        }

        // Метод для получения задачи по ее идентификатору
        [HttpGet("{id}")]
        public async Task<ActionResult<UserTask>> GetTaskById(int id)
        {
            var task = await _context.UserTasks
                .Include(t => t.UserTaskKeySkills)
                .ThenInclude(utks => utks.KeySkill)
                .FirstOrDefaultAsync(t => t.Id == id);

            // Если задача не найдена, возвращаем статус 404 (не найдено)
            if (task == null) return NotFound();

            // Возвращаем найденную задачу
            return task;
        }

        // Метод для получения всех уникальных названий задач
        [HttpGet("titles")]
        public async Task<ActionResult<IEnumerable<string>>> GetTaskTitles()
        {
            var titles = await _context.UserTasks
                .Select(t => t.Title)
                .Distinct()
                .ToListAsync();

            // Возвращаем список уникальных названий задач
            return Ok(titles);
        }
    }
}
