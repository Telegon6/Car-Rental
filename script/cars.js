import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

async function loadCars() {
    try {
        const carsRef = collection(db, "cars");
        const docSnap = await getDocs(carsRef);
        docSnap.forEach((car) => console.log(car.id, car.data()));
    } catch (error) {
        console.error(error);
    }
}

loadCars();