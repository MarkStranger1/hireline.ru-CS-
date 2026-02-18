export async function getUserData() {
    // Получаем токен доступа из localStorage
    const token = localStorage.getItem("access");

    // Проверяем, есть ли токен, если нет - возвращаем ошибку
    if (!token) {
        console.error("Нет токена");
        return false;
    }

    try {
        // Выполняем асинхронный запрос к серверу для получения данных пользователя
        const response = await fetch("http://127.0.0.1/api/v1/user/", {
            headers: {
                "Authorization": `Bearer ${token}`, // Передаем токен в заголовке запроса
            },
        });

        // Если запрос успешен, парсим и возвращаем данные пользователя
        if (response.ok) {
            const data = await response.json();
            return data;
        } else {
            // Если запрос не удался, выводим ошибку и возвращаем null
            console.error("Ошибка запроса:", await response.json());
            return null;
        }
    } catch (err) {
        // Если произошла ошибка при запросе, выводим ее и возвращаем null
        console.error("Ошибка:", err);
        return null;
    }
}
