import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("login-email");
const passwordInput = document.getElementById("login-password");
const showPassword = document.getElementById("show-password");
const submitButton = document.getElementById("login-submit");
const loginMessage = document.getElementById("login-message");

const defaultLabel = submitButton.textContent.trim();

const errorMessages = {
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/user-disabled": "This account has been disabled. Contact support.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/too-many-requests": "Too many attempts. Wait a bit and try again.",
    "auth/network-request-failed": "Network error. Check your connection and try again."
};

function showError(text) {
    loginMessage.classList.add("text-red-700");
    loginMessage.textContent = text;
}

function setLoading(isLoading) {
    submitButton.disabled = isLoading;
    submitButton.textContent = isLoading ? "Signing In..." : defaultLabel;
}

showPassword.addEventListener("change", () => {
    passwordInput.type = showPassword.checked ? "text" : "password";
});

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    loginMessage.textContent = "";

    const email = emailInput.value.trim();
    setLoading(true);

    try {
        await signInWithEmailAndPassword(auth, email, passwordInput.value);
        window.location.href = "index.html";
    } catch (error) {
        showError(errorMessages[error.code] ?? "Something went wrong. Please try again.");
        console.error(error);
        setLoading(false);
    }
});