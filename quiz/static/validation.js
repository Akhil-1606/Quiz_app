const form = document.querySelector('form');
const password1 = document.querySelector('input[name="password1"]');
const password2 = document.querySelector('input[name="password2"]');
const errorText = document.getElementById('password-error');

if (form) {
    form.addEventListener('submit', function(e) {
        const password = password1.value;
        errorText.textContent = "";

        const hasUpper = /[A-Z]/.test(password);
        const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
        const isLengthValid = password.length >= 8 && password.length <= 20;

        if (!isLengthValid) {
            errorText.textContent = "Password must be 8-20 characters long.";
            e.preventDefault(); 
            return;
        }

        if (!hasUpper) {
            errorText.textContent = "Password must contain at least one uppercase letter.";
            e.preventDefault();
            return;
        }

        if (!hasSpecial) {
            errorText.textContent = "Password must contain at least one special character.";
            e.preventDefault();
            return;
        }

        if (password1.value !== password2.value) {
            errorText.textContent = "Passwords do not match.";
            e.preventDefault();
            return;
        }
    });
}
