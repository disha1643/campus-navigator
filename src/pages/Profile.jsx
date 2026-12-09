
import React, { useEffect, useState } from "react";
import "./Profile.css";
import { Link } from "react-router-dom";
import {
  UserRound, LayoutDashboard, Home, Building2,
  MapPinned, Mail, GraduationCap, IdCard,
  Pencil, Save, X, LogOut, Menu
} from "lucide-react";
import { supabase } from "../supabaseClient";
import "./Profile.css";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState({
    full_name: "",
    email: "",
    student_id: "",
    department: ""
  });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      window.location.href = "/login";
      return;
    }

    setUser(user);

    const { data } = await supabase
      .from("profiles")
      .select("full_name, email, student_id, department")
      .eq("id", user.id)
      .maybeSingle();

    setProfile({
      full_name:
        data?.full_name ||
        user.user_metadata?.full_name ||
        "",
      email: user.email || "",
      student_id: data?.student_id || "",
      department: data?.department || ""
    });

    setLoading(false);
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const saveProfile = async () => {
    if (!user) return;

    setSaving(true);

    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        full_name: profile.full_name,
        email: user.email,
        student_id: profile.student_id,
        department: profile.department
      });

    if (error) {
      alert("Could not save profile: " + error.message);
    } else {
      await supabase.auth.updateUser({
        data: { full_name: profile.full_name }
      });
      alert("Profile updated successfully!");
      setEditing(false);
    }

    setSaving(false);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  if (loading) {
    return <div className="profile-loading">Loading Profile...</div>;
  }

  const initial = profile.full_name
    ? profile.full_name.charAt(0).toUpperCase()
    : "S";

  return (
    <div className="profile-layout">

      <aside className={`profile-sidebar ${menuOpen ? "show" : ""}`}>
        <div className="profile-brand">
          <div className="profile-brand-icon">
            <GraduationCap size={27} />
          </div>
          <div>
            <h2>Campus</h2>
            <span>Navigator</span>
          </div>
        </div>

        <p className="profile-menu-label">MAIN MENU</p>

        <nav className="profile-nav">
          <Link to="/dashboard">
            <LayoutDashboard size={19} /> Dashboard
          </Link>
          <Link to="/">
            <Home size={19} /> Home
          </Link>
          <Link to="/departments">
            <Building2 size={19} /> Departments
          </Link>
          <Link to="/campus-map">
            <MapPinned size={19} /> Campus Map
          </Link>
          <Link to="/profile" className="active">
            <UserRound size={19} /> My Profile
          </Link>
        </nav>

        <div className="profile-sidebar-bottom">
          <button onClick={logout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <main className="profile-main">

        <header className="profile-topbar">
          <button
            className="profile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu size={23} />
          </button>

          <div>
            <span className="profile-top-label">ACCOUNT</span>
            <h2>My Profile</h2>
          </div>

          <div className="profile-top-avatar">{initial}</div>
        </header>

        <section className="profile-heading">
          <div>
            <span className="profile-eyebrow">PERSONAL SPACE</span>
            <h1>Your Profile</h1>
            <p>Manage your personal information and student details.</p>
          </div>

          {!editing ? (
            <button
              className="profile-edit-btn"
              onClick={() => setEditing(true)}
            >
              <Pencil size={17} /> Edit Profile
            </button>
          ) : (
            <button
              className="profile-cancel-btn"
              onClick={() => {
                setEditing(false);
                loadProfile();
              }}
            >
              <X size={17} /> Cancel
            </button>
          )}
        </section>

        <section className="profile-content">

          <div className="profile-hero-card">
            <div className="profile-hero-decoration decoration-one"></div>
            <div className="profile-hero-decoration decoration-two"></div>

            <div className="profile-avatar-large">{initial}</div>

            <div className="profile-hero-info">
              <span className="profile-student-badge">
                <GraduationCap size={14} /> STUDENT ACCOUNT
              </span>
              <h2>{profile.full_name || "Student Name"}</h2>
              <p>{profile.department || "Department not added"}</p>
              <div className="profile-email-line">
                <Mail size={15} />
                {profile.email}
              </div>
            </div>
          </div>

          <div className="profile-details-card">
            <div className="profile-card-heading">
              <div>
                <span>YOUR INFORMATION</span>
                <h3>Personal Details</h3>
              </div>
              <div className="profile-heading-icon">
                <IdCard size={23} />
              </div>
            </div>

            <div className="profile-fields">

              <div className="profile-field">
                <label>Full Name</label>
                <div className="profile-input-wrap">
                  <UserRound size={18} />
                  <input
                    name="full_name"
                    value={profile.full_name}
                    onChange={handleChange}
                    disabled={!editing}
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <div className="profile-input-wrap">
                  <Mail size={18} />
                  <input
                    value={profile.email}
                    disabled
                    placeholder="Email address"
                  />
                </div>
                <small>Email cannot be changed here.</small>
              </div>

              <div className="profile-field">
                <label>Student ID</label>
                <div className="profile-input-wrap">
                  <IdCard size={18} />
                  <input
                    name="student_id"
                    value={profile.student_id}
                    onChange={handleChange}
                    disabled={!editing}
                    placeholder="Enter student ID"
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Department</label>
                <div className="profile-input-wrap">
                  <Building2 size={18} />
                  <input
                    name="department"
                    value={profile.department}
                    onChange={handleChange}
                    disabled={!editing}
                    placeholder="Enter your department"
                  />
                </div>
              </div>

            </div>

            {editing && (
              <div className="profile-save-area">
                <button
                  className="profile-save-btn"
                  onClick={saveProfile}
                  disabled={saving}
                >
                  <Save size={17} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
          </div>

          <div className="profile-bottom-note">
            <div className="profile-note-icon">
              <GraduationCap size={21} />
            </div>
            <div>
              <h4>Welcome to Campus Navigator</h4>
              <p>Your campus information, all in one place.</p>
            </div>
          </div>

        </section>

        <footer className="profile-footer">
          © 2026 Campus Navigator. All rights reserved.
        </footer>

      </main>
    </div>
  );
}
