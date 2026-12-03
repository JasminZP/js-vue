
const form = document.querySelector("#register-form");

const userName = document.querySelector("#username");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm-password");
const terms = document.querySelector("#terms");

const result = document.querySelector("#result");

const togglePassword = document.querySelector("#toggle-password");
const strengthBar = document.querySelector("#strength-bar");
const strengthText = document.querySelector("#strength-text");

function showError(input, errorId, message) {
    input.classList.remove("valid");
    input.classList.add("invalid");
    input.setAttribute("aria-invalid", "true");

    document.querySelector(errorId).textContent = message;

    return false;
}

function showSuccess(input, errorId) {
    input.classList.remove("invalid");
    input.classList.add("valid");
    input.setAttribute("aria-invalid", "false");

    document.querySelector(errorId).textContent = "";

    return true;
}

// Проверка имени
function validateName() {
    if (userName.value.trim().length < 2) {
        return showError(
            userName,
            "#username-error",
            "Vvedit minimum 2 simvoli"
        );
    }

    return showSuccess(userName, "#username-error");
}

// Проверка Email
function validateEmail() {
    if (email.value.trim() === "") {
        return showError(
            email,
            "#email-error",
            "Email nema"
        );
    }

    if (!email.validity.valid) {
        return showError(
            email,
            "#email-error",
            "Email nepravilniy"
        );
    }

    return showSuccess(email, "#email-error");
}

// Проверка пароля
function validatePassword() {
    if (password.value.trim().length < 8) {
        return showError(
            password,
            "#password-error",
            "Password minimum 8 simvoliv"
        );
    }

    return showSuccess(password, "#password-error");
}

// Проверка повторного пароля
function validateConfirmPassword() {
    if (confirmPassword.value === "") {
        return showError(
            confirmPassword,
            "#confirm-password-error",
            "Povtorit parol"
        );
    }

    if (confirmPassword.value !== password.value) {
        return showError(
            confirmPassword,
            "#confirm-password-error",
            "Paroli ne spivpadayut"
        );
    }

    return showSuccess(
        confirmPassword,
        "#confirm-password-error"
    );
}

// Проверка согласия
function validateTerms() {
    const error = document.querySelector("#terms-error");

    if (!terms.checked) {
        error.textContent = "Pogodtesya z pravilami";
        return false;
    }

    error.textContent = "";
    return true;
}

// Показать или скрыть пароль
togglePassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "🙈";
    } else {
        password.type = "password";
        togglePassword.textContent = "👁";
    }
});

// Индикатор надёжности пароля
function checkStrength() {
    const value = password.value;
    let strength = 0;

    if (value.length >= 8) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[a-z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[^A-Za-z0-9]/.test(value)) strength++;

    const levels = [
        { width: "0%", color: "transparent", text: "Nadiynist parolya" },
        { width: "20%", color: "red", text: "Duzhe slabkiy" },
        { width: "40%", color: "orangered", text: "Slabkiy" },
        { width: "60%", color: "orange", text: "Seredniy" },
        { width: "80%", color: "yellowgreen", text: "Horoshiy" },
        { width: "100%", color: "lime", text: "Mitsniy" }
    ];

    const level = value.length === 0
        ? levels[0]
        : levels[strength];

    strengthBar.style.width = level.width;
    strengthBar.style.background = level.color;
    strengthText.textContent = level.text;
}

// Обновление индикатора при вводе
password.addEventListener("input", function () {
    checkStrength();

    if (confirmPassword.value !== "") {
        validateConfirmPassword();
    }
});

// Проверка формы при отправке
form.addEventListener("submit", function (event) {
    event.preventDefault();

    result.textContent = "";

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();
    const isTermsValid = validateTerms();

    if (
        isNameValid &&
        isEmailValid &&
        isPasswordValid &&
        isConfirmValid &&
        isTermsValid
    ) {
        result.textContent = "Vi uspishno zareyestruvalisya!";

        form.reset();

        document.querySelectorAll(".valid, .invalid").forEach(input => {
            input.classList.remove("valid", "invalid");
            input.removeAttribute("aria-invalid");
        });

        checkStrength();
    }
});


// Іван Юрійович, зі всією повагою помилок було забагато, цей код зробив гпт, я його звичайно пройшов не помилки і тд

// 4. Які помилки були в коді
// №	Було	Помилка	Як виправлено
// 1	register form	Неправильний ID форми	register-form
// 2	#register-form	ID у JavaScript не збігався з HTML	Узгоджено назви
// 3	#results	Такого ID немає в HTML	#result
// 4	trim.length	Метод trim() не викликано	trim().length
// 5	#userName-error	Неправильна назва ID	#username-error
// 6	showSuccess(userName)	Не передано другий аргумент	showSuccess(userName, "#username-error")
// 7	autocomplete="username" у полі пароля	Неправильне значення атрибута	autocomplete="new-password"
// 8	#confrim	Помилка в написанні ID	#confirm-password-error
// 9	Відсутня перевірка checkbox	Форму можна було надіслати без згоди з правилами	Додано validateTerms()
// 10	Не було перевірки збігу паролів під час введення	Помилку можна було побачити лише після відправлення форми	Додано перевірку під час введення пароля
// 11	.strength-bar	У CSS використовувався клас замість ID	#strength-bar
// 12	width: 100%	Індикатор надійності пароля завжди був заповнений	Початкова ширина — 0%
//
// 5. Найважливіші помилки JavaScript
// 1. Метод trim()
//
// Було: userName.value.trim.length < 2
//
// Правильно: userName.value.trim().length < 2
//
// Пояснення: trim() — це метод, який видаляє пробіли на початку та в кінці рядка. Щоб отримати результат його роботи, потрібно викликати метод за допомогою дужок ().
//
// 2. Функція showSuccess()
//
// Було: return showSuccess(userName);
//
// Функція приймає два аргументи: function showSuccess(input, errorId)
//
// Правильно: return showSuccess(userName, "#username-error");
//
// Пояснення: під час виклику функції потрібно передати обидва аргументи. Інакше document.querySelector(errorId) не зможе знайти потрібний елемент, оскільки errorId матиме значення undefined.
//
// 3. Перевірка форми
//
// Було: form.addEventListener("submit", function (event) { event.preventDefault(); result.textContent = ''; })
//
// Пояснення: цей код лише скасовував стандартне надсилання форми та очищував повідомлення. Перевірка введених даних не виконувалася.
//
//     Виправлено: кожна функція перевірки повертає true або false, а оператор && об'єднує всі перевірки. Якщо хоча б одна з них повертає false, реєстрація не проходить.