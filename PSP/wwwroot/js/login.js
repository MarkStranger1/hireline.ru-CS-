// Получаем элементы формы и блока для отображения ответа (успех/ошибка)
const loginForm = document.getElementById("loginForm");
const loginResponse = document.getElementById("loginResponse");

// Обработка отправки формы логина
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault(); // Отменяем стандартную отправку формы (с перезагрузкой страницы)

    // Сбор данных из формы и преобразование их в обычный объект
    const formData = new FormData(loginForm);
    const data = Object.fromEntries(formData);

    // Отправка POST-запроса на сервер для авторизации
    try {
        const response = await fetch("http://127.0.0.1/api/v1/auth/login/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });
        console.log(response); // Для отладки

        // Если логин успешен — сохраняем токены и переходим на страницу профиля
        if (response.ok) {
            const result = await response.json();
            localStorage.setItem("access", result.access);
            localStorage.setItem("refresh", result.refresh);
            window.location.href = "profile.html";
        } else {
            // Если логин не удался — показываем сообщение об ошибке
            loginResponse.textContent = "Неверный логин или пароль";
            loginResponse.style.color = "red";
        }
    } catch (err) {
        // Обработка ошибок сети или сервера
        console.error("Ошибка запроса:", err);
        loginResponse.textContent = "Произошла ошибка. Попробуйте позже.";
        loginResponse.style.color = "red";
    }
});