async function populateRoomSelect() {
  const select = document.getElementById("room-select");
  const rooms = await getRooms();

  for (const room of rooms) {
    const option = document.createElement("option");
    option.value = room.id;
    option.textContent = room.name;
    select.appendChild(option);
  }
}

async function handleBookingSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const statusEl = document.getElementById("form-status");
  const submitButton = form.querySelector('button[type="submit"]');

  const bookingData = {
    roomId: document.getElementById("room-select").value,
    clubName: document.getElementById("club-name").value,
    date: document.getElementById("date").value,
    startTime: document.getElementById("start-time").value,
    endTime: document.getElementById("end-time").value,
    purpose: document.getElementById("purpose").value
  };

  statusEl.classList.remove("success", "error");
  statusEl.textContent = "Saving booking...";
  submitButton.disabled = true;

  try {
    await createBooking(bookingData);
    statusEl.textContent = "Booking saved!";
    statusEl.classList.add("success");
    form.reset();
  } catch (error) {
    statusEl.textContent = error.message || "Could not save the booking.";
    statusEl.classList.add("error");
  } finally {
    submitButton.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateRoomSelect();
  document
    .getElementById("booking-form")
    .addEventListener("submit", handleBookingSubmit);
});