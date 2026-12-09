
import React, { useState } from "react";
import { Link } from "react-router-dom";
import CampusLogo from "../components/CampusLogo";
import "./Register.css";

function RegisterLogo() {
  return (
    <div className="register-logo">
      <svg viewBox="0 0 64 64" fill="none">
        <path d="M9 27L32 11L55 27V54H9V27Z" fill="#8060C5"/>
        <path d="M17 30H47V54H17V30Z" fill="#F1ECFA"/>
        <path d="M27 36H37V54H27V36Z" fill="#4B3285"/>
        <path d="M6 27L32 8L58 27" stroke="#4B3285" strokeWidth="3" strokeLinecap="round"/>
        <path d="M43 13C43 7 47 3 52 3C57 3 61 7 61 13C61 20 52 28 52 28C52 28 43 20 43 13Z" fill="#B69AF2" stroke="#4B3285" strokeWidth="2"/>
        <circle cx="52" cy="13" r="3" fill="#4B3285"/>
      </svg>
    </div>
  );
}

export default function Register({
  onRegister,
  loading = false,
  error = ""
}) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    department: "",
    rollNumber: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [validationError, setValidationError] = useState("");

  const updateField = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    setValidationError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError("");

    if (form.password !== form.confirmPassword) {
      setValidationError("Passwords do not match!");
      return;
    }

    if (form.password.length < 6) {
      setValidationError("Password must contain at least 6 characters.");
      return;
    }

    if (onRegister) {
      onRegister({
        fullName: form.fullName,
        email: form.email,
        department: form.department,
        rollNumber: form.rollNumber,
        password: form.password
      });
    }
  };

  return (
    <div className="register-page">

      {/* ANIMATED BACKGROUND */}
      <div className="register-bg">
        <div className="register-glow glow-a"></div>
        <div className="register-glow glow-b"></div>
        <div className="register-glow glow-c"></div>

        <div className="register-shape shape-a"></div>
        <div className="register-shape shape-b"></div>
        <div className="register-shape shape-c"></div>
        <div className="register-shape shape-d"></div>

        <div className="register-grid"></div>
      </div>

      {/* MAIN CONTENT */}
      <div className="register-wrapper">

        {/* BRAND */}
        <div className="register-brand">
          <RegisterLogo />
          <h1>Campus Navigator</h1>
          <p>Explore Your Campus</p>
        </div>

        {/* FORM CARD */}
        <div className="register-card">

          <div className="register-welcome-icon">✦</div>

          <span className="register-tag">JOIN OUR CAMPUS</span>

          <h2>Create Account</h2>

          <p className="register-subtitle">
            Start your journey with Campus Navigator.
          </p>

          <form onSubmit={handleSubmit}>

            {/* FULL NAME */}
            <div className="register-field">
              <label>Full Name</label>
              <div className="register-input-box">
                <span>♙</span>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={updateField}
                  required
                />
              </div>
            </div>

            {/* EMAIL */}
            <div className="register-field">
              <label>Email Address</label>
              <div className="register-input-box">
                <span>✉</span>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={updateField}
                  required
                />
              </div>
            </div>

            {/* DEPARTMENT */}
            <div className="register-field">
              <label>Department</label>
              <div className="register-input-box">
                <span>▤</span>
                <select
                  name="department"
                  value={form.department}
                  onChange={updateField}
                  required
                >
                  <option value="">Select your department</option>
                  <option value="Computer Engineering">Computer Engineering</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                  <option value="Electronics & Communication">Electronics & Communication</option>
                  <option value="Architecture">Architecture</option>
                  <option value="Textile Design">Textile Design</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* ROLL NUMBER */}
            <div className="register-field">
              <label>Roll Number</label>
              <div className="register-input-box">
                <span>№</span>
                <input
                  type="text"
                  name="rollNumber"
                  placeholder="Enter your roll number"
                  value={form.rollNumber}
                  onChange={updateField}
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="register-field">
              <label>Password</label>
              <div className="register-input-box">
                <span>♙</span>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={updateField}
                  minLength={6}
                  required
                />
                <button
                  type="button"
                  className="register-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="register-field">
              <label>Confirm Password</label>
              <div className="register-input-box">
                <span>♙</span>
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={form.confirmPassword}
                  onChange={updateField}
                  required
                />
                <button
                  type="button"
                  className="register-toggle"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {validationError && (
              <div className="register-error">
                {validationError}
              </div>
            )}

            {error && (
              <div className="register-error">{error}</div>
            )}

            {/* CREATE ACCOUNT */}
            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              <span>
                {loading ? "Creating Account..." : "Create Account"}
              </span>
              <span className="register-arrow">→</span>
            </button>

          </form>

          <div className="register-divider">
            <span>ALREADY A MEMBER?</span>
          </div>

          <p className="register-login-text">
            Already have an account?
            <Link to="/login"> Sign In</Link>
          </p>

        </div>

        {/* FOOTER */}
        <div className="register-footer">
          <span>✦ Your Campus, Your Journey</span>
          <span>© 2026 Campus Navigator</span>
        </div>

      </div>
    </div>
  );
}
