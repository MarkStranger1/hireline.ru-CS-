// Ждём полной загрузки DOM перед запуском скрипта
document.addEventListener("DOMContentLoaded", () => {

    // Получаем все элементы карточек задач и элементы интерфейса для отображения деталей задачи
    const taskCards = document.querySelectorAll(".task-card");
    const taskDetails = document.getElementById("task-details");
    const overlay = document.querySelector(".overlay");
    const closeBtn = document.getElementById("close-btn");

    // Назначаем обработчик клика на каждую карточку задачи
    taskCards.forEach(card => {
        card.addEventListener("click", () => {

            // При клике на карточку — подставляем в блок с деталями задачи HTML с описанием
            taskDetails.innerHTML = `
                <button class="close-btn" id="close-btn">×</button>
                <div class="task-full">
                    <div class="info">
                        <h2>Разработка сайта</h2>
                        <div class="skills">
                            <span>JavaScript</span>
                            <span>React</span>
                            <span>Node.js</span>
                            <span>MongoDB</span>
                        </div>
                    </div>
                    <div class="time">
                        <span>50 минут назад</span>
                    </div>
                    <h3>Предлагаемая цена</h3>
                    <div class="price">
                        <i class="fas fa-wallet"></i> <span> от 150 000 RUB</span>
                    </div>
                    <hr />
                    <h3>Описание задачи</h3>
                    <div class="description">
                        <p>Задача включает создание полноценного интернет-магазина с функциями каталога товаров, корзины покупок, оформления заказа и интеграции с платежной системой для приема оплат. Включает админ-панель для управления товарами, заказами и клиентами. Система должна поддерживать различные способы оплаты и доставки, а также обеспечить удобный интерфейс как для администраторов, так и для пользователей.</p>
                        
                        <ul>
                            <li>Функционал для пользователей</li>

                            <li>Функционал для администраторов</li>

                            <li>Интеграция с внешними сервисами</li>
                        </ul>

                        Цель проекта:
                        <p>Создание удобного и надежного интернет-магазина, который будет предоставлять пользователям приятный опыт покупок, а администраторам – удобные инструменты для управления системой.</p>
                    </div>
                    <hr />
                    <div class="budget">
                        <span>Бюджет не обсужаем</span>
                    </div>
                    <div class="dates">
                        <div class="date-item">
                            <span><i class="fas fa-calendar-alt"></i> Начать</span> 02.10.2024
                        </div>
                        <div class="date-item">
                            <span><i class="fas fa-calendar-alt"></i> Закончить</span> 12.10.2024
                        </div>
                    </div>
                    <hr />
                    <button class="apply-btn">Откликнуться</button>
                </div>
            `;

            // Показываем блок с деталями и затемнение фона
            taskDetails.classList.add("active");
            overlay.classList.add("active");

            // Назначаем обработчик на кнопку закрытия, встроенную в подставленный HTML
            document.getElementById("close-btn").addEventListener("click", closeTaskDetails);
        });
    });

    // Функция закрытия окна с деталями задачи и затемнения фона
    const closeTaskDetails = () => {
        taskDetails.classList.remove("active");
        overlay.classList.remove("active");
    };

    // Обработчики закрытия по кнопке и клику на фон (overlay)
    closeBtn.addEventListener("click", closeTaskDetails);
    overlay.addEventListener("click", closeTaskDetails);
});