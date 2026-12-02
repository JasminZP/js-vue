let form = document.querySelector("#register-form");
let userName = document.querySelector("#username");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let confirmpassword = document.querySelector("#confirm-password");
let terms = document.querySelector("#terms");
let result = document.querySelector("#results");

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
    document.querySelector(errorId).textContent = '';
    return true;
}

function validateName() {
    if(userName.value.trim().length < 2) {
        return showError(userName, '#username-error', 'Vvedit minimum 2 simvoli');
    }
    return showSuccess(userName, '#username-error');
}
function validateEmail() {
    if (email.value.trim() === '') {
        return showError(email, '#email-error', 'Email nema');
    }
    return showSuccess(email);
}
function validatePassword() {
    if (password.value.trim() === '' || password.value.trim().length < 8) {
        return showError(password, '#password-error', 'Password minimum 8 simvoliv');
    }
    return showSuccess(password);
}
function validateConfirmPassword() {
    if (password.value.trim() === '' || confirmpassword.value !== password.value) {
        showError(confirmpassword, '#confirmpassword-error', 'Paroli ne spivpadayutb');
    }
    return showSuccess(confirmpassword);
}
function validateTerms() {
    if (!terms.checked) {
        return showError(terms, "#terms-error", "potribno pogoditis z umovami")
    }
    return showSuccess(terms);
}


form.addEventListener("submit", function (event) {
    event.preventDefault();
    result.textContent = '';

    let nameOk = validateName();
    let emailOk = validateEmail();
    let passwordOk = validatePassword();
    let confirmpasswordOk = validateConfirmPassword();
    let termsOk = validateTerms();

    if (nameOk && emailOk && passwordOk && confirmpasswordOk && termsOk) {
        result.textContent = `Vitaemo, ${userName.value.trim()}, formu uspishno zapovneno`;
    }
    else {
        form.querySelector(".invalid").focus();
    }
});

userName.addEventListener("input", function () {
    result.textContent = '';
    validateName();
})
email.addEventListener("input", function () {
    result.textContent = '';
    validateEmail();
})
password.addEventListener("input", function () {
    result.textContent = '';
    validatePassword();
});
confirmpassword.addEventListener("input", function () {
    result.textContent = '';
    validateConfirmPassword();
});
terms.addEventListener("change", function () {
    result.textContent = '';
    validateTerms();
});
let togglePassword = document.querySelector("#toggle-password");
togglePassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Shovati";
    }
    else {
        password.type = "password";
        togglePassword.textContent = "Pokazati";
    }
});