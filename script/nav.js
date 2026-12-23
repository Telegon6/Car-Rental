import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const loggedIn = document.getElementById("nav-logged-in");
const loggedOut = document.getElementById("nav-logged-out");
const welcome = document.getElementById("nav-welcome");
const logoutButton = document.getElementById("logout-button");

onAuthStateChanged(auth, (user) => {
    loggedIn.classList.toggle("hidden", !user);
    loggedOut.classList.toggle("hidden", !!user);

    if (user) {
        const firstName = user.displayName?.split(" ")[0];
        welcome.textContent = firstName ? `Welcome, ${firstName}` : "Welcome";
    }
});

logoutButton.addEventListener("click", async () => {
    try {
        await signOut(auth);
    } catch (error) {
        console.error(error);
    }
});