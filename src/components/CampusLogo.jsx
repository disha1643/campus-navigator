
import React from "react";
import "./CampusLogo.css";
import logo from "../assets/Logo.png";

export default function CampusLogo({ className = "" }) {
  return (
    <img
      src={logo}
      alt="Campus Navigator"
      className={`campus-logo ${className}`}
    />
  );
}
