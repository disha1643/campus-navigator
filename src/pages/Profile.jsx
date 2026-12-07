
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "./Profile.css";

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    full_name: "",
    roll_number: "",
    department: "",
  });

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
      navigate("/login");
      return;
    }

    const currentUser = data.user;
    const details = currentUser.user_metadata || {};

    setUser(currentUser);
    setForm({
      full_name: details.full_name || "",
      roll_number: details.roll_number || "",
      department: details.department || "",
    });

    setLoading(false);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveProfile = async () => {
    setSaving(true);
    setMessage("");

    const { data, error } = await supabase.auth.updateUser({
      data: {
        full_name: form.full_name,
        roll_number: form.roll_number,
        department: form.department,
      },
    });

    setSaving(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setUser(data.user);
    setEditing(false);
    setMessage("Profile updated successfully!");
  };

  const cancelEdit = () => {
    const details = user?.user_metadata || {};

    setForm({
      full_name: details.full_name || "",
      roll_number: details.roll_number || "",
      department: details.department || "",
    });

    setEditing(false);
    setMessage("");
  };

  if (loading) {
    return <div className="profile-loading">Loading your profile...</div>;
  }

  const initial = (form.full_name || user?.email || "S")
    .charAt(0)
    .toUpperCase();

  return (
    <div className="profile-layout">
      <aside className="profile-sidebar">
        <div className="profile-brand">
          <div className="profile-brand-icon">C</div>
          <div>
            <h2>Campus Navigator</h2>
            <span>Student Portal</span>
          </div>
        </div>

        <p className="profile-menu-title">MAIN MENU</p>

        <nav className="profile-nav">
          <button onClick={() => navigate("/dashboard")}>
            <span>▦</span> Dashboard
          </button>
          <button onClick={() => navigate("/departments")}>
            <span>▤</span> Departments
          </button>
          <button onClick={() => navigate("/campus-map")}>
            <span>⌖</span> Campus Map
          </button>
          <button className="active">
            <span>♙</span> My Profile
          </button>
        </nav>

        <div className="profile-sidebar-bottom">
          <div className="profile-help-icon">✦</div>
          <h3>Need Help?</h3>
          <p>Explore your campus with Campus Navigator.</p>
          <button onClick={() => navigate("/")}>Visit Home</button>
        </div>
      </aside>

      <main className="profile-main">
        <header className="profile-topbar">
          <div>
            <span className="profile-breadcrumb">Pages / My Profile</span>
            <h2>My Profile</h2>
          </div>

          <div className="profile-top-user">
            <div className="profile-top-avatar">{initial}</div>
            <div>
              <strong>{form.full_name || "Student"}</strong>
              <span>Student Account</span>
            </div>
          </div>
        </header>

        <section className="profile-welcome">
          <div>
            <span className="profile-eyebrow">STUDENT INFORMATION</span>
            <h1>Your Profile</h1>
            <p>Manage your personal information and student details.</p>
          </div>
          <div className="profile-welcome-art">✦</div>
        </section>

        {message && (
          <div className="profile-message">{message}</div>
        )}

        <section className="profile-content-grid">
          <div className="profile-card profile-person-card">
            <div className="profile-avatar-large">{initial}</div>
            <h2>{form.full_name || "Student Name"}</h2>
            <p className="profile-email">{user?.email}</p>
            <span className="profile-verified">✓ Verified Account</span>

            <div className="profile-person-divider" />

            <div className="profile-person-info">
              <div>
                <span>Department</span>
                <strong>{form.department || "Not added"}</strong>
              </div>
              <div>
                <span>Roll Number</span>
                <strong>{form.roll_number || "Not added"}</strong>
              </div>
            </div>
          </div>

          <div className="profile-card profile-details-card">
            <div className="profile-section-heading">
              <div>
                <span className="profile-small-label">ACCOUNT DETAILS</span>
                <h2>Personal Information</h2>
                <p>Keep your student information up to date.</p>
              </div>

              {!editing && (
                <button
                  className="profile-edit-btn"
                  onClick={() => {
                    setEditing(true);
                    setMessage("");
                  }}
                >
                  ✎ Edit Profile
                </button>
              )}
            </div>

            <div className="profile-fields">
              <div className="profile-field">
                <label>Full Name</label>
                <input
                  name="full_name"
                  value={form.full_name}
                  onChange={handleChange}
                  disabled={!editing}
                  placeholder="Enter your full name"
                />
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <input value={user?.email || ""} disabled />
                <small>Email is managed by your login account.</small>
              </div>

              <div className="profile-field">
                <label>Roll Number</label>
                <input
                  name="roll_number"
                  value={form.roll_number}
                  onChange={handleChange}
                  disabled={!editing}
                  placeholder="Enter your roll number"
                />
              </div>

              <div className="profile-field">
                <label>Department</label>
                <input
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  disabled={!editing}
                  placeholder="Enter your department"
                />
              </div>
            </div>

            {editing && (
              <div className="profile-actions">
                <button
                  className="profile-cancel-btn"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
                <button
                  className="profile-save-btn"
                  onClick={saveProfile}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="profile-card profile-college-card">
          <div className="profile-college-icon">⌂</div>
          <div>
            <span className="profile-small-label">YOUR INSTITUTION</span>
            <h2>Government Polytechnic For Girls, Surat</h2>
            <p>Campus Navigator · Student Portal</p>
          </div>
          <span className="profile-college-badge">College</span>
        </section>

        <footer className="profile-footer">
          © 2026 Campus Navigator · Government Polytechnic For Girls, Surat
        </footer>
      </main>
    </div>
  );
}
