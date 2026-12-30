import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const carGrid = document.getElementById("car-grid");
const carCardTemplate = document.getElementById("car-card");
const carStatus = document.getElementById("car-status");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function loadCars() {
    setLoading(true);
    try {
        const querySnapshot = await getDocs(collection(db, "cars"));
        setLoading(false);
        let shownCount = 0;

        querySnapshot.forEach((car) => {
            if (car.id === id) {
                return;
            }
            const data = car.data();
            const clone = carCardTemplate.content.cloneNode(true);

            const image = clone.querySelector(".car-image");
            image.src = data.imageUrl;
            image.alt = data.name;

            clone.querySelector(".car-model").textContent = data.name;
            clone.querySelector(".car-type").textContent = data.type;
            clone.querySelector(".car-price").textContent = "$" + data.pricePerDay;
            clone.querySelector(".car-fuel").textContent = data.fuel;
            clone.querySelector(".car-transmission").textContent = data.transmission;
            clone.querySelector(".car-seats").textContent = `${data.seats} Seats`;
            clone.querySelector("a").href = `vehicle_details.html?id=${car.id}`;
            carGrid.appendChild(clone);
            shownCount++;
        });

        if (shownCount === 0) {
            carStatus.textContent = "There are no cars to show right now.";
        }
    } catch (error) {
        console.error(error);
        carStatus.textContent = "We couldn't load the cars. Please refresh and try again.";
    }
}

function setLoading(isLoading) {
    carStatus.textContent = isLoading ? "Loading cars..." : "";
}

loadCars();