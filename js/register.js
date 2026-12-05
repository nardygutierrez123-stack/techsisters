
const form = document.getElementById("register-form");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const birthday = document.getElementById("birthday");
const birthdayOffers = document.getElementById("birthday-offers");
const message = document.getElementById("register-message");

function checkPasswords() {
    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity(
            "Die Passwörter stimmen nicht überein."
        );
    } else {
        confirmPassword.setCustomValidity("");
    }
}

function checkBirthday() {
    birthday.required = birthdayOffers.checked;

    if (birthdayOffers.checked && !birthday.value) {
        birthday.setCustomValidity(
            "Bitte gib dein Geburtsdatum an."
        );
    } else if (birthday.value &&
               new Date(birthday.value + "T00:00:00") > new Date()) {
        birthday.setCustomValidity(
            "Das Geburtsdatum darf nicht in der Zukunft liegen."
        );
    } else {
        birthday.setCustomValidity("");
    }
}

password.addEventListener("input", checkPasswords);
confirmPassword.addEventListener("input", checkPasswords);
birthday.addEventListener("input", checkBirthday);
birthdayOffers.addEventListener("change", checkBirthday);

form.addEventListener("submit", function(event) {
    event.preventDefault();

    checkPasswords();
    checkBirthday();

    if (!form.reportValidity()) {
        return;
    }

    message.textContent =
        "Die Testregistrierung war erfolgreich! " +
        "Es wurden keine Daten gespeichert.";

    form.reset();
    checkPasswords();
    checkBirthday();
});
const params = new URLSearchParams(window.location.search);
const membership = params.get("membership");

if (membership === "basic" || membership === "premium") {
    document.querySelector(
        `input[name="membership"][value="${membership}"]`
    ).checked = true;
}