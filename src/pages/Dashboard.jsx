
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(false);

  const stats = [
    { icon: "🏢", title: "Departments", value: "Explore", link: "/departments" },
    { icon: "👩‍🏫", title: "Faculty", value: "Explore", link: "/departments" },
    { icon: "🚪", title: "Classrooms", value: "Explore", link: "/campus-map" },
    { icon: "🔬", title: "Laboratories", value: "Explore", link: "/campus-map" },
  ];

  const quickLinks = [
    { icon: "🏫", title: "Departments", desc: "Explore college departments", link: "/departments" },
    { icon: "🗺️", title: "Campus Map", desc: "Find rooms and locations", link: "/campus-map" },
    { icon: "👤", title: "My Profile", desc: "View your profile", link: "/profile" },
    { icon: "🏠", title: "Home Page", desc: "Visit college home page", link: "/" },
  ];

  return (
    <div className={`dashboard-container ${darkMode ? "dark-mode" : ""}`}>

      <aside className="dashboard-sidebar">
        <div className="dashboard-logo">
          <span className="logo-icon">🎓</span>
          <div>
            <h2>Campus</h2>
            <p>Navigator</p>
          </div>
        </div>

        <div className="sidebar-heading">MENU</div>

        <nav className="sidebar-menu">
          <NavLink to="/dashboard" className="sidebar-link">
            <span>▦</span> Dashboard
          </NavLink>
          <NavLink to="/" className="sidebar-link">
            <span>⌂</span> Home
          </NavLink>
          <NavLink to="/departments" className="sidebar-link">
            <span>▤</span> Departments
          </NavLink>
          <NavLink to="/campus-map" className="sidebar-link">
            <span>⌖</span> Campus Map
          </NavLink>
          <NavLink to="/profile" className="sidebar-link">
            <span>♙</span> My Profile
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span>💜</span>
            <h4>Campus Guide</h4>
            <p>Your college, one click away.</p>
          </div>
          <p className="sidebar-version">Campus Navigator v1.0</p>
        </div>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <p className="header-subtitle">GOVERNMENT POLYTECHNIC FOR GIRLS, SURAT</p>
            <h1>Dashboard <span>✦</span></h1>
            <p className="header-description">
              Welcome to your campus navigation space.
            </p>
          </div>

          <div className="header-actions">
            <button
              className="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
            <NavLink to="/profile" className="profile-button">
              👤 Profile
            </NavLink>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span className="welcome-label">YOUR CAMPUS, YOUR WAY</span>
            <h2>Explore Your Campus <span>💜</span></h2>
            <p>
              Discover departments, locate classrooms and explore
              everything your college has to offer.
            </p>
            <NavLink to="/campus-map" className="welcome-button">
              Explore Campus <span>→</span>
            </NavLink>
          </div>
          <div className="welcome-art">🎓</div>
          <div className="banner-decoration decoration-one"></div>
          <div className="banner-decoration decoration-two"></div>
        </section>

        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Campus Overview</h2>
              <p>Quick access to important campus information</p>
            </div>
            <span className="overview-tag">OVERVIEW</span>
          </div>

          <div className="stats-grid">
            {stats.map((item, index) => (
              <NavLink to={item.link} className="stat-card" key={index}>
                <div className={`stat-icon stat-icon-${index}`}>
                  {item.icon}
                </div>
                <div>
                  <p>{item.title}</p>
                  <h3>{item.value}</h3>
                </div>
                <span className="stat-arrow">↗</span>
              </NavLink>
            ))}
          </div>
        </section>

        <section className="dashboard-section quick-section">
          <div className="section-heading">
            <div>
              <h2>Quick Navigation</h2>
              <p>Where would you like to go today?</p>
            </div>
          </div>

          <div className="quick-grid">
            {quickLinks.map((item, index) => (
              <NavLink to={item.link} className="quick-card" key={index}>
                <div className="quick-icon">{item.icon}</div>
                <div className="quick-card-text">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                <span className="quick-arrow">→</span>
              </NavLink>
            ))}
          </div>
        </section>

        <footer className="dashboard-footer">
          <p>© 2026 Campus Navigator · Government Polytechnic for Girls, Surat</p>
          <p>Made with 💜 for students</p>
        </footer>

      </main>
    </div>
  );
};

export default Dashboard;
