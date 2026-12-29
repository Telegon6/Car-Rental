import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function loadCar() {
    if (!id) {
        console.log("No car id in the address.");
        return;
    }

    try {
        const carSnap = await getDoc(doc(db, "cars", id));

        if (!carSnap.exists()) {
            console.log("No car has this id.");
            return;
        }

        console.log(carSnap.data());
    } catch (error) {
        console.error(error);
    }
}

loadCar();