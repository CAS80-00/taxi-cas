// src/pages/Contact.js
import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(form.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.message.trim()) {
      newErrors.message = "Message cannot be empty.";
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

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section
      className="section-card"
      style={{
        maxWidth: "520px", // 🔥 Narrower card width
        margin: "0 auto", // Center the card
      }}
    >
      <h1>Contact Us</h1>
      <p>
        Have questions, feedback, or special requests? Send us a message and
        we’ll get back to you as soon as possible.
      </p>

      {/* Narrower form container */}
      <div
        style={{
          maxWidth: "420px", // 🔥 Narrower form width
          margin: "1.5rem auto 0 auto",
        }}
      >
        <form onSubmit={handleSubmit}>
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

          {/* EMAIL */}
          <div className="form-field" style={{ marginTop: "1rem" }}>
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              className="form-input"
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          {/* MESSAGE */}
          <div className="form-field" style={{ marginTop: "1rem" }}>
            <label className="form-label" htmlFor="message">
              Message
            </label>
            <textarea
              className="form-textarea"
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
            />
            {errors.message && (
              <span className="form-error">{errors.message}</span>
            )}
          </div>

          <button
            className="btn-primary"
            type="submit"
            style={{ marginTop: "1.5rem" }}
          >
            Send Message
          </button>

          {submitted && (
            <p className="form-success" style={{ marginTop: "1rem" }}>
              Thank you! Your message has been received.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
