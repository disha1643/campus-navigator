
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { supabase } from "../supabaseClient";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) throw error;

      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Please enter your email address first.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/reset-password`,
        }
      );

      if (error) throw error;

      setMessage("Password reset link sent. Please check your email.");
    } catch (err) {
      setError(err.message || "Could not send reset link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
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
              YOUR CAMPUS, CONNECTED
            </span>

            <h1>
              Welcome back to your
              <span> campus journey.</span>
            </h1>

            <p>
              Discover your campus, connect with your college community
              and find everything you need in one place.
            </p>

            <div className="showcase-features">
              <div className="feature-item">
                <div className="feature-icon"><MapPin size={20} /></div>
                <div>
                  <strong>Explore your campus</strong>
                  <small>Find buildings and important locations.</small>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon"><ShieldCheck size={20} /></div>
                <div>
                  <strong>Secure student access</strong>
                  <small>Your account is protected with authentication.</small>
                </div>
              </div>
            </div>
          </div>

          <div className="showcase-footer">
            © 2026 Campus Navigator · Made for students
          </div>
        </section>

        <section className="auth-form-section">
          <div className="auth-card">
            <div className="mobile-brand">
              <div className="brand-icon"><GraduationCap size={25} /></div>
              <span>Campus <strong>Navigator</strong></span>
            </div>

            <div className="form-heading">
              <span className="form-kicker">STUDENT PORTAL</span>
              <h2>Welcome back!</h2>
              <p>Sign in to continue your campus journey.</p>
            </div>

            <form onSubmit={handleLogin}>
              <label className="field-label" htmlFor="login-email">
                Email address
              </label>
              <div className="input-wrap">
                <Mail size={19} />
                <input
                  id="login-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="password-label-row">
                <label className="field-label" htmlFor="login-password">
                  Password
                </label>
                <button
                  className="text-button"
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={loading}
                >
                  Forgot password?
                </button>
              </div>

              <div className="input-wrap">
                <Lock size={19} />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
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

              {error && <div className="auth-alert error-alert">{error}</div>}
              {message && <div className="auth-alert success-alert">{message}</div>}

              <button className="auth-submit" type="submit" disabled={loading}>
                {loading ? "Please wait..." : "Sign In"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="auth-divider"><span>NEW TO CAMPUS NAVIGATOR?</span></div>

            <p className="switch-auth">
              Don't have an account? <Link to="/register">Create account</Link>
            </p>

            <div className="secure-note">
              <ShieldCheck size={16} />
              Secure authentication powered by Supabase
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
