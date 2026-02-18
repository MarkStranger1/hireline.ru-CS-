// Импорт функции получения данных пользователя (например, авторизован он или нет)
import { getUserData } from './user.js';

async function loadHeaderAndFooter() {
    // Получение информации о пользователе (если авторизован — вернёт объект, иначе null/undefined)
    const userData = await getUserData();

    // Определение пути к нужной версии шапки в зависимости от авторизации
    const headerPath = userData ? '../html/base/header_auth.html' : '../html/base/header_unauth.html';

    // Загрузка и вставка шапки страницы
    try {
        const headerResponse = await fetch(headerPath);
        if (headerResponse.ok) {
            const headerData = await headerResponse.text();
            document.getElementById('header').innerHTML = headerData;

            // Если пользователь авторизован, подставляем его имя в шапке
            if (userData) {
                const userElement = document.querySelector('.user');
                if (userElement) {
                    userElement.innerHTML = `<i class="fas fa-user-circle"></i> ${userData.first_name || 'Имя не указано'}`;
                }
            }
        } else {
            console.error("Ошибка загрузки заголовка:", headerResponse.status);
        }
    } catch (error) {
        console.error("Ошибка загрузки заголовка:", error);
    }

    // Загрузка и вставка подвала страницы
    try {
        const footerResponse = await fetch('../html/base/footer.html');
        if (footerResponse.ok) {
            const footerData = await footerResponse.text();
            document.getElementById('footer').innerHTML = footerData;
        } else {
            console.error("Ошибка загрузки подвала:", footerResponse.status);
        }
    } catch (error) {
        console.error("Ошибка загрузки подвала:", error);
    }
}

// Инициализация загрузки шапки и подвала после полной загрузки DOM
document.addEventListener("DOMContentLoaded", loadHeaderAndFooter);
