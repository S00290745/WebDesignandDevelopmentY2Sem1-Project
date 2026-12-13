// ---------- Login form ----------

const loginForm = document.getElementById('login-form');

if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const message = document.getElementById('login-message');

        message.textContent = 'Demo login completed. No account was authenticated.';

        loginForm.reset();
    });
}


// ---------- Register form ----------

const registerForm = document.getElementById('register-form');

if (registerForm) {
    registerForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const message = document.getElementById('register-message');

        const password = document.getElementById('registerPassword').value;

        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            message.textContent = 'Passwords do not match. Please try again.';
            return;
        }

        message.textContent = 'Demo registration completed. No account was created.';

        registerForm.reset();
    });
}