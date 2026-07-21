// src/pages/Home.js
import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate("/booking");
  };

  return (
    <div>
      <section className="section-card">
        <h1>Welcome to Taxi CAS</h1>
        <p>
          Reliable, modern taxi rides across the city—book in seconds, ride in
          comfort.
        </p>
        <p>
          Our fleet is ready 24/7 to get you where you need to go, safely and on
          time.
        </p>
        <button className="btn-primary" onClick={handleBookNow}>
          Book Now
        </button>
      </section>

      <section className="section-card">
        <h2>Why Taxi CAS?</h2>
        <ul>
          <li>Professional, vetted drivers</li>
          <li>Transparent pricing with no hidden fees</li>
          <li>Fast booking and real-time updates</li>
        </ul>
      </section>
    </div>
  );
};

export default Home;
