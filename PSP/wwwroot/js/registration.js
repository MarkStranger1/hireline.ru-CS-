// Получаем элементы формы регистрации и блока с сообщением о результате
const registerForm = document.getElementById("registerForm");
const responseMessage = document.getElementById("responseMessage");

// Обработчик события при отправке формы
registerForm.addEventListener("submit", async (event) => {
    // Отменяем стандартное поведение отправки формы, чтобы отправка происходила через JavaScript
    event.preventDefault();

    // Получаем значения из полей формы
    const email = registerForm.email.value.trim();
    const password = registerForm.password.value.trim();
    const confirmPassword = registerForm.confirm_password.value.trim();

    // Блок валидации пароля (проверка длины пароля)
    if (password.length < 8) {
        document.getElementById("password-error").innerText = "*Пароль должен быть не менее 8 символов.";
        return; // Если пароль слишком короткий, прекращаем выполнение
    } else {
        document.getElementById("password-error").innerText = null; // Сброс ошибки, если длина пароля верная
    }

    // Блок валидации, что пароли совпадают
    if (password !== confirmPassword) {
        document.getElementById("confirm-password-error").innerText = "*Пароли не совпадают.";
        return; // Если пароли не совпадают, прекращаем выполнение
    } else {
        document.getElementById("confirm-password-error").innerText = null; // Сброс ошибки, если пароли совпадают
    }

    // Создаем объект из формы, чтобы отправить все данные на сервер
    const formData = new FormData(registerForm);
    const data = Object.fromEntries(formData);

    // Попытка отправить данные на сервер через API
    try {
        const response = await fetch("http://127.0.0.1/api/v1/auth/", {
            method: "POST", // Метод отправки POST
            headers: {
                "Content-Type": "application/json", // Отправка данных в формате JSON
            },
            body: JSON.stringify(data), // Преобразуем данные в JSON для отправки
        });

        // Проверка, успешно ли прошел запрос
        if (response.ok) {
            const result = await response.json();
            // Если регистрация успешна, перенаправляем пользователя на страницу входа
            window.location.href = "login.html";
        } else {
            // Если ошибка регистрации, показываем ошибку на странице
            const error = await response.json();
            responseMessage.textContent = "Ошибка регистрации: " + JSON.stringify(error);
            responseMessage.classList.add("error-message"); // Добавляем класс для отображения ошибки
        }
    } catch (err) {
        // Если произошла ошибка при отправке запроса, выводим сообщение
        console.error("Ошибка запроса:", err);
        responseMessage.textContent = "Произошла ошибка. Попробуйте позже."; // Показываем сообщение об ошибке
    }
});
