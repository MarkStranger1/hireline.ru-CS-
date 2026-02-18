document.addEventListener("DOMContentLoaded", function () {
    // Получаем элемент кнопки "Прокрутить наверх"
    const scrollToTopBtn = document.getElementById("scrollToTopBtn");

    // Блок для отображения кнопки при прокрутке страницы
    window.addEventListener("scroll", function () {
        // Если прокрутили страницу больше чем на 300 пикселей, показываем кнопку
        if (window.scrollY > 300) {
            scrollToTopBtn.style.display = "block";
        } else {
            // Если прокрутка меньше 300 пикселей, скрываем кнопку
            scrollToTopBtn.style.display = "none";
        }
    });

    // Блок для прокрутки страницы наверх при клике на кнопку
    scrollToTopBtn.addEventListener("click", function () {
        // Плавно прокручиваем страницу к верхней части
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});
