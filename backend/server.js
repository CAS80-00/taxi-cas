// backend/server.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory "database" for bookings
let bookings = [];

// Routes
app.get("/", (req, res) => {
  res.send("Taxi CAS backend is running");
});

app.post("/api/bookings", (req, res) => {
  const { name, phone, pickup, dropoff, date, time } = req.body;

  // Basic validation on backend as well
  if (!name || !phone || !pickup || !dropoff || !date || !time) {
    return res.status(400).json({ message: "All fields are required." });
  }

  const newBooking = {
    id: bookings.length + 1,
    name,
    phone,
    pickup,
    dropoff,
    date,
    time,
    createdAt: new Date().toISOString(),
  };

  bookings.push(newBooking);

  res.status(201).json({
    message: "Booking created successfully.",
    booking: newBooking,
  });
});

app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

app.listen(PORT, () => {
  console.log(`Taxi CAS backend running on http://localhost:${PORT}`);
});
