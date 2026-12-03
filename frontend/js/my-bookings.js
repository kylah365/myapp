async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const bookings = await getBookings();

  container.replaceChildren();

  if (bookings.length === 0) {
    container.textContent = "You have no bookings yet.";
    return;
  }

  for (const booking of bookings) {
    const room = await getRoomById(booking.roomId);

    const item = document.createElement("div");
    item.className = "booking-item";

    const details = document.createElement("div");

    const title = document.createElement("strong");
    title.textContent = `${room?.name ?? booking.roomId} — ${booking.clubName}`;

    const schedule = document.createElement("p");
    schedule.textContent = `${booking.date} · ${booking.startTime}–${booking.endTime}`;

    const purpose = document.createElement("p");
    purpose.textContent = booking.purpose || "No purpose provided.";

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.textContent = "Cancel";
    cancelButton.dataset.id = booking.id;
    cancelButton.addEventListener("click", () => {
      handleCancelClick(cancelButton.dataset.id);
    });

    details.append(title, schedule, purpose);
    item.append(details, cancelButton);
    container.appendChild(item);
  }
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  await renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);