// Ожидаем полной загрузки DOM перед выполнением скрипта
document.addEventListener("DOMContentLoaded", () => {

    // Получаем все кнопки отклика, а также элементы модального окна и оверлея
    const taskBtm = document.querySelectorAll(".task-apply-btn");
    const taskDetails = document.getElementById("task-details");
    const overlay = document.querySelector(".overlay");
    const closeBtn = document.getElementById("close-btn");

    console.log("DOMContentLoaded запущен");

    // Блок автоматического открытия формы при наличии параметра openForm=true в URL
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("openForm") === "true") {
        const createButton = document.querySelector(".task-apply-btn");
        if (createButton) {
            createButton.click(); // Инициируем клик по кнопке
            window.history.replaceState({}, document.title, window.location.pathname); // Удаляем параметр из URL
        }
    }

    // Назначаем обработчики клика на каждую кнопку "Откликнуться"
    taskBtm.forEach(card => {
        card.addEventListener("click", () => {

            // Подстановка HTML-разметки внутрь модального окна
            taskDetails.innerHTML = `
                <button class="close-btn" id="close-btn">×</button>

                    <h2>Создание заявки</h2>
                    <form id="task-form">
                        <!-- Профессия -->
                        <label for="task-title">Профессия</label>
                        <input type="text" id="task-title" placeholder="До 100 символов" required>
                        <div class="error-message" id="task-title-error"></div>

                        <!-- Сфера профессии -->
                        <label for="category">Сфера профессии</label>
                        <select id="category_create" required>
                            <option value="" disabled selected>Выберите категорию</option>
                            <option value="1">Бухалтерия и финансы</option>
                            <option value="2">IT-сфера</option>
                            <option value="3">Медиа, журналистика и искусство</option>
                            <option value="4">Администрирование и инфраструктура</option>
                            <option value="5">Производство</option>
                            <option value="6">Компьютерная графика и дизайн</option>
                            <option value="7">Маркетинг и связи с общественностью</option>
                            <option value="8">Управление персоналом</option>
                            <option value="9">Аналитика и хранение данных</option>
                            <option value="10">Психология и коучинг </option>
                            <option value="11">Продажи и сопровождение клиентов</option>
                            <option value="12">Строительство и инженерия</option>
                            <option value="13">Юриспруденция</option>
                            <option value="14">Косметология и здоровье</option>
                            <option value="15">Управление и бизнес</option>
                            <option value="16">Транспортная и складская логистика</option>
                            <option value="17">Наука и образование</option>
                            <option value="18">Розничная торговля</option>
                            <option value="19">Сфера обслуживания</option>
                            <option value="20">Другое</option>
                        </select>
                        <div class="error-message" id="category-error"></div>

                        <!-- Ключевые навыки -->
                        <label for="skills">Ключевые навыки</label>
                        <input type="text" id="skills_create" placeholder="Введите навыки, разделяя их запятой" required>
                        <div class="error-message" id="skills-error"></div>

                        <!-- Зарплата -->
                        <label>Ожидаемая зарплата*</label>
                            <div class="price-options">
                                <label class="custom-radio">
                                    <input type="radio" name="price-option" id="PerHour">
                                    <span class="radio-btn"></span>
                                    Почасовая
                                </label>
                                <label class="custom-radio">
                                    <input type="radio" name="price-option" id="PerProject" checked>
                                    <span class="radio-btn"></span>
                                    Сдельная
                                </label>
                                <label class="custom-radio">
                                    <input type="radio" name="price-option" id="Negotiable">
                                    <span class="radio-btn"></span>
                                    Договорная
                                </label>
                            </div>
                        <div class="price-range">
                            <span>
                                <input type="number" id="min_price" placeholder="От 100 руб">
                                руб. в мес.
                            </span>
                            <span>
                                <input type="number" id="max_price" placeholder="До 1 млн руб">
                                руб. в мес.
                            </span>
                        </div>
                        <div class="error-message" id="price-error"></div>

                        <!-- Обсуждение зарплаты -->
                        <div class="toggle-switch">
                            <span>Обсуждаем ли зарплату?</span>
                            <input type="checkbox" id="budget-discussion" checked>
                            <label for="budget-discussion"></label>
                        </div>

                        <!-- Опыт работы -->
                        <label for="description">Опыт работы</label>
                        <textarea id="description" placeholder="Опишите свой опыт работы (до 1500 символов)" rows="4" required></textarea>
                        <div class="error-message" id="description-error"></div>

                        <!-- Дата рождения -->
                        <label for="start-date">Дата рождения</label>
                        <input type="date" id="start-date">

                        <!-- Дата получения образования -->
                        <label for="end-date">Дата получения образования</label>
                        <input type="date" id="end-date">
                        <div class="error-message" id="date-error"></div>

                        <!-- Кнопка отправки -->
                        <button type="submit" class="submit-btn" id="submit-btn">Опубликовать</button>
                    </form>
                    <p class="note">Задача будет опубликована после прохождения модерации в течение 1-го часа, вы можете увидеть её в своём профиле.</p>
            `;

            // Отображение модального окна и затемнение фона
            taskDetails.classList.add("active");
            overlay.classList.add("active");

            // Установка обработчика на кнопку закрытия модального окна
            document.getElementById("close-btn").addEventListener("click", closeTaskDetails);

            // Получение радиокнопок с вариантами зарплаты и блока с диапазоном цен
            const priceOptions = document.querySelectorAll('input[name="price-option"]');
            const priceRange = document.querySelector(".price-range");

            // Обработка изменения состояния радиокнопок (Договорная / Указать диапазон)
            priceOptions.forEach(option => {
                option.addEventListener("change", () => {
                    const priceRange = document.querySelector(".price-range");

                    // Скрытие или отображение диапазона зарплаты в зависимости от выбора
                    if (document.getElementById("Negotiable").checked) {
                        priceRange.classList.add("hidden");
                    } else {
                        priceRange.classList.remove("hidden");
                    }
                });
            });

            // Получение формы отклика
            const taskForm = document.getElementById("task-form");

            // Обработка отправки формы
            taskForm.addEventListener("submit", function (event) {
                event.preventDefault(); // Предотвращаем стандартную отправку формы
                let isValid = true;

                // === Валидация названия профессии ===
                const taskTitleInput = document.getElementById("task-title");
                if (taskTitleInput.value.length > 100) {
                    document.getElementById("task-title-error").innerText = "*Название профессии не может быть более 100 символов.";
                    isValid = false;
                } else if (taskTitleInput.value.length < 10) {
                    document.getElementById("task-title-error").innerText = "*Название профессии не может быть меньше 10 символов.";
                    isValid = false;
                } else {
                    document.getElementById("task-title-error").innerText = "";
                }

                // === Валидация описания опыта работы ===
                const descriptionInput = document.getElementById("description");
                if (descriptionInput.value.length > 1500) {
                    document.getElementById("description-error").innerText = "*Описание опыта работы не может быть более 1500 символов.";
                    isValid = false;
                } else if (descriptionInput.value.length < 100) {
                    document.getElementById("description-error").innerText = "*Описание опыта работы не может быть меньше 100 символов.";
                    isValid = false;
                } else {
                    document.getElementById("description-error").innerText = "";
                }

                // === Валидация диапазона зарплаты (если не указано как "Договорная") ===
                const negotiable = document.getElementById("Negotiable").checked;
                const minPriceInput = document.getElementById("min_price");
                const maxPriceInput = document.getElementById("max_price");
                if (!negotiable) {
                    if (minPriceInput.value < 500) {
                        document.getElementById("price-error").innerText = "*Минимальная зарплата должна быть не менее 500 руб.";
                        isValid = false;
                    } else if (parseFloat(minPriceInput.value) >= parseFloat(maxPriceInput.value)) {
                        document.getElementById("price-error").innerText = "*Минимальная зарплата должна быть меньше максимальной.";
                        isValid = false;
                    } else {
                        document.getElementById("price-error").innerText = "";
                    }
                } else {
                    document.getElementById("price-error").innerText = "";
                }

                // === Валидация дат ===
                const startDateInput = document.getElementById("start-date");
                const endDateInput = document.getElementById("end-date");
                if (startDateInput.value && endDateInput.value && startDateInput.value > endDateInput.value) {
                    document.getElementById("date-error").innerText = "*Дата начала не может быть позже даты окончания.";
                    isValid = false;
                } else {
                    document.getElementById("date-error").innerText = "";
                }

                // === Валидация навыков ===
                const skillsInput = document.getElementById("skills_create");
                const skillsError = document.getElementById("skills-error");
                const skillsValue = skillsInput.value.trim();
                if (skillsValue) {
                    const skillsArray = skillsValue.split(",").map(skill => skill.trim());
                    if (skillsArray.some(skill => skill === "")) {
                        skillsError.innerText = "*Все навыки должны быть указаны корректно (разделены запятыми).";
                        isValid = false;
                    } else if (skillsArray.length > 10) {
                        skillsError.innerText = "*Вы можете указать не более 10 навыков.";
                        isValid = false;
                    } else if (skillsArray.some(skill => skill.length > 50)) {
                        skillsError.innerText = "*Каждый навык не должен превышать 50 символов.";
                        isValid = false;
                    } else {
                        skillsError.innerText = "";
                    }
                } else {
                    skillsError.innerText = "";
                }

                // Если валидация успешна, отправляем данные на сервер
                if (isValid) {
                    const formData = {
                        title: taskTitleInput.value,
                        categoryId: parseInt(document.getElementById("category_create").value),
                        paymentType: document.querySelector('input[name="price-option"]:checked').id,
                        minPrice: negotiable ? null : parseInt(minPriceInput.value) || null,
                        maxPrice: negotiable ? null : parseInt(maxPriceInput.value) || null,
                        isBudgetNegotiable: document.getElementById("budget-discussion").checked,
                        skills: skillsValue ? skillsValue.split(",").map(skill => skill.trim()) : [],
                        startDate: startDateInput.value || null,
                        endDate: endDateInput.value || null,
                        description: descriptionInput.value
                    };

                    console.log("Отправляемые данные:", formData); // Для отладки

                    fetch('/api/tasks', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(formData)
                    })
                        .then(response => {
                            // Проверка успешности ответа от сервера
                            if (response.ok) {
                                return response.json();
                            } else {
                                throw new Error('Ошибка при создании задачи');
                            }
                        })
                        .then(data => {
                            // Если всё успешно — закрываем модалку
                            console.log('Задача успешно создана:', data);
                            closeTaskDetails();
                        })
                        .catch(error => {
                            // Обработка ошибки при запросе
                            console.error('Ошибка:', error);
                            alert('Произошла ошибка при создании задачи. Попробуйте снова.');
                        });
                }
            });
        });
    });

    // Функция закрытия модального окна с деталями задачи
    const closeTaskDetails = () => {
        taskDetails.classList.remove("active");
        overlay.classList.remove("active");
    };

    // Назначаем обработчики событий для кнопки закрытия и клика по затемнению
    closeBtn.addEventListener("click", closeTaskDetails);
    overlay.addEventListener("click", closeTaskDetails);
});
