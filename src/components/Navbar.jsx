
import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="main-navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <div className="brand-icon">C</div>
          <div className="brand-text">
            <h2>Campus<span>Navigator</span></h2>
            <small>Explore Your Campus</small>
          </div>
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/departments" onClick={closeMenu}>Departments</NavLink>
          <NavLink to="/campus-map" onClick={closeMenu}>Campus Map</NavLink>
          <NavLink to="/profile" onClick={closeMenu}>Profile</NavLink>

          <div className="navbar-actions">
            <Link to="/login" className="navbar-login" onClick={closeMenu}>
              Login
            </Link>
            <Link to="/register" className="navbar-register" onClick={closeMenu}>
              Get Started
            </Link>
          </div>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
