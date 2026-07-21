// src/pages/Booking.js
import React, { useState } from "react";

const Booking = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
  });

  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");

  // Validation regex rules
  const nameRegex = /^[A-Za-z\s]+$/;
  const phoneRegex = /^[0-9]{10,}$/;
  const locationRegex = /^(?=.*[A-Za-z])[A-Za-z0-9\s]+$/;

  const validate = () => {
    const newErrors = {};

    // NAME: letters only
    if (!form.name.trim()) {
      newErrors.name = "Name is required.";
    } else if (!nameRegex.test(form.name.trim())) {
      newErrors.name = "Name must contain only letters.";
    }

    // PHONE: digits only, min 10 digits
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(form.phone.trim())) {
      newErrors.phone =
        "Phone must be at least 10 digits and contain only numbers.";
    }

    // PICKUP: must contain letters, may contain numbers, never numbers only
    if (!form.pickup.trim()) {
      newErrors.pickup = "Pickup location is required.";
    } else if (!locationRegex.test(form.pickup.trim())) {
      newErrors.pickup =
        "Pickup must contain letters. Numbers allowed but cannot be numbers only.";
    }

    // DROPOFF: same rule as pickup
    if (!form.dropoff.trim()) {
      newErrors.dropoff = "Dropoff location is required.";
    } else if (!locationRegex.test(form.dropoff.trim())) {
      newErrors.dropoff =
        "Dropoff must contain letters. Numbers allowed but cannot be numbers only.";
    }

    // DATE
    if (!form.date.trim()) {
      newErrors.date = "Date is required.";
    }

    // TIME
    if (!form.time.trim()) {
      newErrors.time = "Time is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });

    setStatusMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      setStatusMessage("Please fix the errors above before booking.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const data = await response.json();
        setStatusMessage(data.message || "Failed to create booking.");
        return;
      }

      const data = await response.json();
      setStatusMessage(
        data.message ||
          "Booking created successfully! We will contcat you soon",
      );

      // Reset form
      setForm({
        name: "",
        phone: "",
        pickup: "",
        dropoff: "",
        date: "",
        time: "",
      });

      setErrors({});
    } catch (error) {
      console.error(error);
      setStatusMessage("Error connecting to booking service.");
    }
  };

  return (
    <section className="section-card">
      <h1>Book Your Ride</h1>
      <p>Fill in the details below to schedule your Taxi CAS ride.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          {/* NAME */}
          <div className="form-field">
            <label className="form-label" htmlFor="name">
              Name
            </label>
            <input
              className="form-input"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          {/* PHONE */}
          <div className="form-field">
            <label className="form-label" htmlFor="phone">
              Phone
            </label>
            <input
              className="form-input"
              id="phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>

          {/* PICKUP */}
          <div className="form-field">
            <label className="form-label" htmlFor="pickup">
              Pickup Location
            </label>
            <input
              className="form-input"
              id="pickup"
              name="pickup"
              value={form.pickup}
              onChange={handleChange}
            />
            {errors.pickup && (
              <span className="form-error">{errors.pickup}</span>
            )}
          </div>

          {/* DROPOFF */}
          <div className="form-field">
            <label className="form-label" htmlFor="dropoff">
              Dropoff Location
            </label>
            <input
              className="form-input"
              id="dropoff"
              name="dropoff"
              value={form.dropoff}
              onChange={handleChange}
            />
            {errors.dropoff && (
              <span className="form-error">{errors.dropoff}</span>
            )}
          </div>

          {/* DATE */}
          <div className="form-field">
            <label className="form-label" htmlFor="date">
              Date
            </label>
            <input
              className="form-input"
              id="date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
            />
            {errors.date && <span className="form-error">{errors.date}</span>}
          </div>

          {/* TIME */}
          <div className="form-field">
            <label className="form-label" htmlFor="time">
              Time
            </label>
            <input
              className="form-input"
              id="time"
              name="time"
              type="time"
              value={form.time}
              onChange={handleChange}
            />
            {errors.time && <span className="form-error">{errors.time}</span>}
          </div>
        </div>

        <button
          className="btn-primary"
          type="submit"
          style={{ marginTop: "1rem" }}
        >
          Confirm Booking
        </button>

        {statusMessage && (
          <p
            className={
              statusMessage.toLowerCase().includes("success")
                ? "form-success"
                : "form-error"
            }
            style={{ marginTop: "0.75rem" }}
          >
            {statusMessage}
          </p>
        )}
      </form>
    </section>
  );
};

export default Booking;
