import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const detailStatus = document.getElementById("detail-status");
const detailSection = document.getElementById("detail-section");
const equipmentList = document.getElementById("equipment-list");
const equipmentTemplate = document.getElementById("equipment-item");

async function loadCar() {
    const name = document.getElementById("detail-name");
    const price = document.getElementById("detail-price");
    const image = document.getElementById("detail-image");

    if (!id) {
        detailStatus.textContent = "No car selected. Pick one from the Vehicles page.";
        return;
    }

    detailStatus.textContent = "Loading car...";

    try {
        const carSnap = await getDoc(doc(db, "cars", id));

        if (!carSnap.exists()) {
            detailStatus.textContent = "We couldn't find that car.";
            return;
        }

        const data = carSnap.data();

        name.textContent = data.name;
        price.textContent = `$${data.pricePerDay}`;
        image.src = data.imageUrl;
        image.alt = data.name;

        document.getElementById("detail-transmission").textContent = data.transmission;
        document.getElementById("detail-fuel").textContent = data.fuel;
        document.getElementById("detail-seats").textContent = data.seats;
        document.getElementById("detail-type").textContent = data.type;
        // document.getElementById("detail-brand").textContent = data.brand;
        document.getElementById("detail-city").textContent = data.city;

        data.features?.forEach((feature) => {
            const clone = equipmentTemplate.content.cloneNode(true);
            clone.querySelector(".equipment-name").textContent = feature;
            equipmentList.appendChild(clone);
        });

        detailStatus.textContent = "";
        detailSection.classList.remove("hidden");
    } catch (error) {
        console.error(error);
        detailStatus.textContent = "We couldn't load this car. Please refresh and try again.";
    }
}

loadCar();