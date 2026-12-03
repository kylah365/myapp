// api.js
//
// This file is the ONLY place that talks to the backend.
// rooms.js / booking.js / my-bookings.js all call the functions below -
// they never use fetch() directly. This keeps things organized and
// makes Stage 3 (integration) simple: you only edit this one file.
//
// STAGE 1 (Frontend only, no backend yet):
//   Leave this file as-is. The functions below return hardcoded
//   "mock" data so you can build and style your pages first.
//
// STAGE 3 (Integration):ss
//   Replace the body of each function with a real fetch() call to
//   your Express server, started with "npm start" at http://localhost:3000.
//   Examples are shown in the comments below each function.

// ---------- Mock data used only in Stage 1 ----------
const MOCK_ROOMS = [
  {
    id: "r1",
    name: "Bayou City Room",
    capacity: 12,
    equipment: ["Projector", "Whiteboard", "Conference Phone"],
    foodAllowed: true,
  },
  {
    id: "r2",
    name: "Cullen Room",
    capacity: 8,
    equipment: ["TV Screen", "Whiteboard"],
    foodAllowed: false,
  },
];

let MOCK_BOOKINGS = [
  {
    id: "sample-1",
    roomId: "r1",
    clubName: "Chess Club",
    date: "2026-12-04",
    startTime: "14:00",
    endTime: "15:00",
    purpose: "Weekly chess practice"
  }
];

// ---------- Rooms ----------

async function getRooms() {
  // STAGE 1 (current):
const response = await fetch("/api/rooms");
return await response.json();

  // STAGE 3: replace the line above with:
  // const response = await fetch("/api/rooms");
  // return await response.json();
}

async function getRoomById(id) {
  // STAGE 1 (current):
const response = await fetch(`/api/rooms/${encodeURIComponent(id)}`);
if (response.status === 404) return undefined;
return await response.json();

  // STAGE 3: replace the two lines above with:
  // const response = await fetch(`/api/rooms/${id}`);
  // return await response.json();
}

// ---------- Bookings ----------

async function getBookings() {
const response = await fetch("/api/bookings");
return await response.json();
  // TODO (Stage 3): fetch("/api/bookings") and return the parsed JSON
}

async function createBooking(bookingData) {
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Could not save the booking.");
  }

  return result;
}

async function deleteBooking(id) {
  const response = await fetch(`/api/bookings/${encodeURIComponent(id)}`, {
    method: "DELETE"
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Could not cancel the booking.");
  }

  return result;
}
