import { auth, googleProvider } from "./firebase-config.js";
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const form = document.getElementById("login-form");
const emailInput = document.getElementById("login-email");
const passwordInput = document.getElementById("login-password");
const googleButton = document.getElementById("google-login");
const forgotPasswordLink = document.getElementById("forgot-password-link");
const messageEl = document.getElementById("login-message");

function setMessage(text, isError = false) {
  if (!messageEl) return;
  messageEl.textContent = text;
  messageEl.classList.toggle("text-red-600", isError);
  messageEl.classList.toggle("text-green-600", !isError);
  messageEl.classList.toggle("hidden", !text);
}

function getFriendlyErrorMessage(error) {
  const code = error?.code || "";
  if (code.includes("auth/invalid-email")) return "Please enter a valid email address.";
  if (code.includes("auth/invalid-credential")) return "Invalid email or password.";
  if (code.includes("auth/user-not-found")) return "No account found with that email.";
  if (code.includes("auth/too-many-requests")) return "Too many attempts. Please try again later.";
  if (code.includes("auth/popup-closed-by-user")) return "Popup closed before completing sign-in.";
  return "Sign-in failed. Please try again.";
}

async function handleForgotPassword(event) {
  event.preventDefault();
  setMessage("");

  const email = emailInput.value.trim();
  if (!email) {
    setMessage("Enter your email first, then click Forgot password.", true);
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);
    setMessage("Password reset email sent. Check your inbox.");
  } catch (error) {
    setMessage(getFriendlyErrorMessage(error), true);
  }
}

async function handleEmailSignIn(event) {
  event.preventDefault();
  setMessage("");

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  try {
    await signInWithEmailAndPassword(auth, email, password);
    setMessage("Signed in successfully.");
    window.location.href = "index.html";
  } catch (error) {
    setMessage(getFriendlyErrorMessage(error), true);
  }
}

async function handleGoogleSignIn() {
  setMessage("");
  try {
    await signInWithPopup(auth, googleProvider);
    setMessage("Signed in successfully.");
    window.location.href = "index.html";
  } catch (error) {
    setMessage(getFriendlyErrorMessage(error), true);
  }
}

form?.addEventListener("submit", handleEmailSignIn);
googleButton?.addEventListener("click", handleGoogleSignIn);
forgotPasswordLink?.addEventListener("click", handleForgotPassword);
