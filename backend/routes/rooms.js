const express = require("express");
const router = express.Router();
const { readData } = require("../utils/jsonStore");

// Return all rooms.
router.get("/", (req, res) => {
  const rooms = readData("rooms.json");
  res.json(rooms);
});

// Return one room by ID.
router.get("/:id", (req, res) => {
  const rooms = readData("rooms.json");
  const room = rooms.find((room) => room.id === req.params.id);

  if (!room) {
    return res.status(404).json({ error: "Room not found" });
  }

  res.json(room);
});

module.exports = router;
