import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const signupForm = document.getElementById("signup-form");
const emailInput = document.getElementById("signup-email");
const passwordInput = document.getElementById("signup-password");
const showPassword = document.getElementById("show-password");
const submitButton = document.getElementById("auth-submit");
const authMessage = document.getElementById("auth-message");

const defaultLabel = submitButton.textContent.trim();

const errorMessages = {
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/email-already-in-use": "An account with this email already exists.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/network-request-failed": "Network error. Check your connection and try again.",
};

function showError(text) {
    authMessage.classList.add("text-red-700");
    authMessage.textContent = text;
}

function setLoading(isLoading) {
    submitButton.disabled = isLoading;
    submitButton.textContent = isLoading ? "Signing Up..." : defaultLabel;
}

showPassword.addEventListener("change", () => {
    passwordInput.type = showPassword.checked ? "text" : "password";
});

signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    authMessage.textContent = "";
    setLoading(true);

    try {
        await createUserWithEmailAndPassword(auth, emailInput.value.trim(), passwordInput.value);
        window.location.href = "index.html";
    } catch (error) {
        showError(errorMessages[error.code] ?? "Something went wrong. Please try again.");
        console.error(error);
        setLoading(false);
    }
});