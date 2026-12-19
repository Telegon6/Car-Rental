  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
    import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
  
  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyC6il8VcAiDpOnv1pIpOkbJWSW6Bph3R-I",
    authDomain: "car-rental-94399.firebaseapp.com",
    projectId: "car-rental-94399",
    storageBucket: "car-rental-94399.firebasestorage.app",
    messagingSenderId: "901276328880",
    appId: "1:901276328880:web:fc6be74046964c33d0ac75"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  export const auth = getAuth(app);
  export const db = getFirestore(app);