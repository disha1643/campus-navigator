
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  GraduationCap,
  Hash,
  ShieldCheck,
} from "lucide-react";
import { supabase } from "../supabaseClient";
import "./Auth.css";

export default function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [department, setDepartment] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];

  const strength = checks.filter(Boolean).length;

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!department) {
      setError("Please select your department.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            student_id: studentId.trim(),
            department,
          },
        },
      });

      if (error) throw error;

      if (data.session) {
        navigate("/dashboard");
      } else {
        setMessage(
          "Account created successfully! Please verify your email before signing in."
        );
      }
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page register-page">
      <div className="auth-orb auth-orb-one"></div>
      <div className="auth-orb auth-orb-two"></div>
      <div className="auth-orb auth-orb-three"></div>

      <div className="auth-layout">
        <section className="auth-showcase">
          <div className="brand">
            <div className="brand-icon">
              <GraduationCap size={30} />
            </div>
            <span>Campus <strong>Navigator</strong></span>
          </div>

          <div className="showcase-content">
            <span className="eyebrow">
              <span className="eyebrow-dot"></span>
              START YOUR JOURNEY
            </span>

            <h1>
              Your campus life,
              <span> made simpler.</span>
            </h1>

            <p>
              Create your student account and get connected with
              campus information, departments and facilities.
            </p>

            <div className="showcase-features">
              <div className="feature-item">
                <div className="feature-icon"><GraduationCap size={20} /></div>
                <div>
                  <strong>One student account</strong>
                  <small>Access your campus portal easily.</small>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon"><ShieldCheck size={20} /></div>
                <div>
                  <strong>Safe and secure</strong>
                  <small>Register with secure authentication.</small>
                </div>
              </div>
            </div>
          </div>

          <div className="showcase-footer">
            © 2026 Campus Navigator · Made for students
          </div>
        </section>

        <section className="auth-form-section">
          <div className="auth-card register-card">
            <div className="mobile-brand">
              <div className="brand-icon"><GraduationCap size={25} /></div>
              <span>Campus <strong>Navigator</strong></span>
            </div>

            <div className="form-heading">
              <span className="form-kicker">JOIN THE COMMUNITY</span>
              <h2>Create account</h2>
              <p>Enter your details to get started.</p>
            </div>

            <form onSubmit={handleRegister}>
              <label className="field-label" htmlFor="full-name">Full name</label>
              <div className="input-wrap">
                <User size={19} />
                <input
                  id="full-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>

              <label className="field-label" htmlFor="register-email">Email address</label>
              <div className="input-wrap">
                <Mail size={19} />
                <input
                  id="register-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <label className="field-label" htmlFor="student-id">
                Student ID <span className="optional-text">(Optional)</span>
              </label>
              <div className="input-wrap">
                <Hash size={19} />
                <input
                  id="student-id"
                  type="text"
                  placeholder="Enter your student ID"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                />
              </div>

              <label className="field-label" htmlFor="department">Department</label>
              <div className="input-wrap select-wrap">
                <GraduationCap size={19} />
                <select
                  id="department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  required
                >
                  <option value="">Select your department</option>
                  <option value="Computer Engineering">Computer Engineering</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <label className="field-label" htmlFor="register-password">Password</label>
              <div className="input-wrap">
                <Lock size={19} />
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="eye-button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <div className="strength-area">
                <div className="strength-bars">
                  {[1, 2, 3, 4].map((item) => (
                    <span
                      key={item}
                      className={strength >= item ? "strength-active" : ""}
                    ></span>
                  ))}
                </div>
                <small>
                  {password.length === 0
                    ? "Password strength"
                    : strength <= 1
                    ? "Weak password"
                    : strength <= 3
                    ? "Medium password"
                    : "Strong password"}
                </small>
              </div>

              <label className="field-label" htmlFor="confirm-password">
                Confirm password
              </label>
              <div className="input-wrap">
                <Lock size={19} />
                <input
                  id="confirm-password"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="eye-button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              {error && <div className="auth-alert error-alert">{error}</div>}
              {message && <div className="auth-alert success-alert">{message}</div>}

              <button className="auth-submit" type="submit" disabled={loading}>
                {loading ? "Creating account..." : "Create Account"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="auth-divider"><span>ALREADY A MEMBER?</span></div>

            <p className="switch-auth">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>

            <div className="secure-note">
              <ShieldCheck size={16} />
              Your information is securely handled.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
