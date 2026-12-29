import { getServices, createBooking } from "./mock-api.js";

const serviceList = document.getElementById("service-list");
const bookingForm = document.getElementById("mockBookingForm");
const message = document.getElementById("message");

async function loadServices() {
  serviceList.innerHTML = "Loading services...";

  try {
    const services = await getServices();

    serviceList.innerHTML = "";

    services.forEach((service) => {
      const item = document.createElement("div");

      item.innerHTML = `
        <h3>${service.name}</h3>
        <p>Duration: ${service.duration_min} minutes</p>
        <p>Price: ₹${service.price}</p>
        <p>Available slot: ${service.available_slot}</p>
        <button type="button" class="book-btn"
          data-id="${service.service_id}">
          Select Service
        </button>
      `;

      serviceList.appendChild(item);
    });
  } catch (error) {
    serviceList.innerHTML = "Unable to load services.";
  }
}

bookingForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("mockName").value.trim();
  const serviceId = document.getElementById("mockServiceId").value;

  if (!name || !serviceId) {
    message.textContent = "Please enter all required details.";
    return;
  }

  message.textContent = "Booking in progress...";

  try {
    const result = await createBooking({
      name: name,
      service_id: serviceId
    });

    message.textContent = result.message;
    bookingForm.reset();
  } catch (error) {
    message.textContent = error;
  }
});

serviceList.addEventListener("click", (event) => {
  if (event.target.classList.contains("book-btn")) {
    document.getElementById("mockServiceId").value =
      event.target.dataset.id;
  }
});

loadServices();