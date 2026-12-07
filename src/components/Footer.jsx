
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="campus-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>Campus<span>Navigator</span></h2>
          <p>Your smart guide to exploring the campus.</p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/departments">Departments</Link>
          <Link to="/campus-map">Campus Map</Link>
          <Link to="/profile">Profile</Link>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Campus Navigator | Government Polytechnic for Girls, Surat
      </div>
    </footer>
  );
}

export default Footer;
