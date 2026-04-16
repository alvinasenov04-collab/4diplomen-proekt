document.addEventListener("DOMContentLoaded", function() {
    // --- 1. ЛОГИКА ЗА FANCY ПАДАЩОТО МЕНЮ (ТЕМА) ---
    const wrapper = document.getElementById('customSelect');
    if (wrapper) {
        const trigger = wrapper.querySelector('.custom-select-trigger');
        const options = wrapper.querySelectorAll('.custom-option');
        const hiddenInput = document.getElementById('subject');
        const triggerText = trigger.querySelector('span');

        // Отваряне/Затваряне на менюто
        trigger.addEventListener('click', function(e) {
            e.stopPropagation();
            wrapper.classList.toggle('open');
        });

        // Избор на опция
        options.forEach(option => {
            option.addEventListener('click', function() {
                const value = this.getAttribute('data-value');
                const text = this.innerText;

                triggerText.innerText = text; // Променя текста в кутийката
                hiddenInput.value = value;    // Слага стойността в скритото поле за изпращане
                wrapper.classList.remove('open');
                trigger.style.borderColor = '#6a11cb'; // Светва в лилаво при избор
            });
        });

        // Затваряне при клик някъде другаде по екрана
        window.addEventListener('click', function() {
            wrapper.classList.remove('open');
        });
    }

    // --- 2. ЛОГИКА ЗА ВАЛИДАЦИЯ И ИЗПРАЩАНЕ НА ФОРМАТА ---
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // Взимаме стойностите
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value.trim();

            // ПРОВЕРКА 1: Две имена без цифри (Regex)
            const namePattern = /^[а-яА-Яa-zA-Z]+\s+[а-яА-Яa-zA-Z]+$/;
            if (!namePattern.test(name)) {
                e.preventDefault(); // Спираме изпращането
                alert("ГРЕШКА: Моля, въведете Име и Фамилия (без цифри)!");
                return;
            }

            // ПРОВЕРКА 2: Валиден Имейл
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                e.preventDefault(); // Спираме изпращането
                alert("ГРЕШКА: Моля, въведете валиден имейл адрес!");
                return;
            }

            // ПРОВЕРКА 3: Избрана тема
            if (!subject || subject === "") {
                e.preventDefault(); // Спираме изпращането
                alert("ГРЕШКА: Моля, изберете тема от падащото меню!");
                return;
            }

            // ПРОВЕРКА 4: Дължина на съобщението
            if (message.length < 10) {
                e.preventDefault();
                alert("ГРЕШКА: Съобщението трябва да е поне 10 символа!");
                return;
            }

            // АКО ВСИЧКО Е НАРЕД:
            // НЕ пишем e.preventDefault() тук. 
            // Браузърът ще изпрати данните към Formspree/Netlify автоматично.
            alert("Валидацията е успешна! Благодарим Ви, " + name + ". Съобщението Ви се изпраща...");
        });
    }
});