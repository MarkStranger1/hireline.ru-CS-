// Импортируем функцию для получения данных пользователя
import { getUserData } from './user.js';

document.addEventListener("DOMContentLoaded", async () => {
    // Получаем данные пользователя с сервера
    const userData = await getUserData();

    // Если данные пользователя загружены, заполняем информацию на странице
    if (userData) {
        // Подставляем имя пользователя
        document.querySelector(".profile-info .first_name").textContent = userData.first_name || "Имя не указано";

        // Подставляем специализацию пользователя
        document.querySelector(".profile-info .specialization").textContent = userData.specialization || "Специализация не указана";

        // Подставляем изображение профиля, если оно указано, иначе ставим заглушку
        const profileImg = document.querySelector(".profile-info img");
        profileImg.src = userData.image || "https://via.placeholder.com/60";

        // Подготовка текста для отображения опыта работы
        const workExperienceMap = {
            "less_than_one": "Меньше 1 года",
            "one_to_three": "Больше 1 года и меньше 3 лет",
            "more_than_three": "Больше 3 лет",
        };

        // Выбираем подходящий текст для опыта работы или показываем, что он не указан
        const workExperience = userData.work_experience;
        const displayWorkExperience = workExperienceMap[workExperience] || "Опыт работы не указан.";
        document.querySelector(".profile-details h3 + p").textContent = displayWorkExperience;

        // Подставляем описание о пользователе (если оно указано)
        document.querySelector(".profile-details h3:nth-of-type(2) + p").textContent = userData.about_me || "Описание не указано.";

        // Подставляем список ключевых навыков
        const skillsContainer = document.querySelector(".profile-details .skills");
        skillsContainer.innerHTML = ""; // Очищаем контейнер перед добавлением новых элементов
        if (userData.skills && userData.skills.length > 0) {
            // Для каждого навыка создаём элемент и добавляем в контейнер
            userData.skills.forEach(skill => {
                const skillElement = document.createElement("div");
                skillElement.className = "skill";
                skillElement.textContent = skill["label"];
                skillsContainer.appendChild(skillElement);
            });
        } else {
            // Если навыков нет, показываем соответствующее сообщение
            skillsContainer.innerHTML = "<p>Навыки не указаны.</p>";
        }

        // Обработчик для кнопки выхода из аккаунта
        const logoutButton = document.getElementById("logoutButton");
        logoutButton.addEventListener("click", () => {
            // Удаляем данные пользователя из localStorage
            localStorage.removeItem("access");
            localStorage.removeItem("refresh");
            // Перенаправляем пользователя на страницу входа
            window.location.href = "login.html";
        });
    } else {
        // Если данные пользователя не удалось загрузить, показываем сообщение
        alert("Не удалось загрузить данные пользователя. Проверьте, авторизованы ли вы.");
    }
});
