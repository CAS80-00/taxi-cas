// src/components/Navbar.js
import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar">
      <div className="navbar-logo">
        <div className="navbar-logo-icon" />
        <span className="navbar-logo-text">Taxi CAS</span>
      </div>
      <nav className="nav-links">
        <Link className="nav-link" to="/">
          Home
        </Link>
        <Link className="nav-link" to="/about">
          About Us
        </Link>
        <Link className="nav-link" to="/services">
          Services
        </Link>
        <Link className="nav-link" to="/contact">
          Contact
        </Link>
        <Link
          className="nav-link"
          to="/booking"
          style={{
            fontWeight: isActive("/booking") ? "700" : "400",
            textDecoration: isActive("/booking") ? "underline" : "none",
          }}
        >
          Booking
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
