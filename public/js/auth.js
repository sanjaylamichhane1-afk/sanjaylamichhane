// =====================================
// AUTHENTICATION FRONTEND
// Real authentication comes in Phase 8.
// =====================================


// SHOW / HIDE PASSWORD

const passwordButtons = document.querySelectorAll(
    "[data-password-toggle]"
);

passwordButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const inputId = button.dataset.passwordToggle;
        const passwordInput = document.getElementById(inputId);

        if (!passwordInput) return;

        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";

        button.textContent = isHidden ? "Hide" : "Show";

        button.setAttribute(
            "aria-label",
            isHidden ? "Hide password" : "Show password"
        );

        button.setAttribute(
            "aria-pressed",
            String(isHidden)
        );

    });

});


// FEEDBACK HELPER

function showAuthFeedback(elementId, message, type = "") {

    const feedback = document.getElementById(elementId);

    if (!feedback) return;

    feedback.textContent = message;

    feedback.className = "auth-feedback";

    if (type) {
        feedback.classList.add(type);
    }

}


// LOGIN FORM

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const email = document
            .getElementById("loginEmail")
            .value.trim();

        const password = document
            .getElementById("loginPassword")
            .value;

        if (!email || !password) {

            showAuthFeedback(
                "loginFeedback",
                "Please enter your email and password.",
                "error"
            );

            return;
        }

        showAuthFeedback(
            "loginFeedback",
            "The login interface is ready. Secure login will be activated when the backend is connected in Phase 8.",
            "success"
        );

    });

}


// OWNER ACCOUNT SETUP FORM

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document
            .getElementById("ownerName")
            .value.trim();

        const email = document
            .getElementById("signupEmail")
            .value.trim();

        const password = document
            .getElementById("signupPassword")
            .value;

        const confirmPassword = document
            .getElementById("confirmPassword")
            .value;

        if (!name || !email || !password || !confirmPassword) {

            showAuthFeedback(
                "signupFeedback",
                "Please complete all fields.",
                "error"
            );

            return;
        }

        if (password.length < 12) {

            showAuthFeedback(
                "signupFeedback",
                "Your password must contain at least 12 characters.",
                "error"
            );

            return;
        }

        if (password !== confirmPassword) {

            showAuthFeedback(
                "signupFeedback",
                "Your passwords do not match.",
                "error"
            );

            return;
        }

        showAuthFeedback(
            "signupFeedback",
            "Your form is valid. Actual owner account creation will be enabled through the secure backend in Phase 8.",
            "success"
        );

    });

}
