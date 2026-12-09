
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

// NEW CAMPUS NAVIGATOR LOGO
function CampusLogo({ light = false }) {
  return (
    <div className={`brand ${light ? "brand-light" : ""}`}>
      <div className="brand-icon">
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M7 19L24 8L41 19V40H7V19Z"
            fill="#8060C5"
          />
          <path
            d="M15 22H33V40H15V22Z"
            fill="#F1ECFA"
          />
          <path
            d="M20 26H28V40H20V26Z"
            fill="#4B3285"
          />
          <path
            d="M5 19L24 6L43 19"
            stroke="#4B3285"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M35 8C35 4.7 37.5 2 40.5 2C43.5 2 46 4.7 46 8C46 12 40.5 17 40.5 17C40.5 17 35 12 35 8Z"
            fill="#B69AF2"
            stroke="#4B3285"
            strokeWidth="1.4"
          />
          <circle cx="40.5" cy="8" r="2" fill="#4B3285" />
        </svg>
      </div>

      <div className="brand-text">
        <strong>Campus Navigator</strong>
        <span>Explore Your Campus</span>
      </div>
    </div>
  );
}

const quickLinks = [
  { icon: "▦", title: "Classrooms", desc: "Find your classroom quickly and easily.", link: "/navigation" },
  { icon: "♙", title: "Laboratories", desc: "Locate practical labs and equipment rooms.", link: "/navigation" },
  { icon: "▤", title: "Library", desc: "Find the library and study areas.", link: "/navigation" },
  { icon: "▣", title: "Computer Labs", desc: "Navigate to computer laboratories.", link: "/navigation" },
  { icon: "♧", title: "Faculty Offices", desc: "Find staff offices and faculty rooms.", link: "/faculty" },
  { icon: "⌂", title: "College Offices", desc: "Find administrative departments.", link: "/departments" },
];

const departments = [
  "Architecture",
  "Civil Engineering",
  "Computer Engineering",
  "Electronics & Communication",
  "Electrical Engineering",
  "Information Technology",
  "Information & Communication Technology",
  "Textile Design",
];

function CampusMapPreview() {
  return (
    <div className="map-card">
      <div className="map-heading">
        <div>
          <span className="eyebrow">CAMPUS OVERVIEW</span>
          <h3>Explore Your College</h3>
        </div>
        <div className="map-action">⌖</div>
      </div>

      <div className="campus-map">
        <div className="map-building building-one">
          <span>ACADEMIC</span>
          <strong>BUILDING</strong>
        </div>
        <div className="map-building building-two">
          <span>COLLEGE</span>
          <strong>OFFICE</strong>
        </div>
        <div className="map-building building-three">
          <span>LABORATORY</span>
        </div>
        <div className="map-building building-four">
          <span>LIBRARY</span>
        </div>

        <div className="map-road road-horizontal" />
        <div className="map-road road-vertical" />
        <div className="map-path" />
        <div className="map-pin">●</div>
      </div>

      <div className="map-bottom">
        <div>
          <span className="eyebrow">Navigation</span>
          <strong>Explore Campus Map</strong>
        </div>
        <Link to="/campus-map" className="map-go">➜</Link>
      </div>
    </div>
  );
}

export default function Home() {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(search.trim())}`;
    }
  };

  return (
    <main className="campus-home">

      {/* NAVBAR */}
      <nav className="home-navbar">
        <Link to="/" className="brand-link">
          <CampusLogo />
        </Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#quick-access">Explore</a>
          <Link to="/departments">Departments</Link>
          <Link to="/campus-map">Campus Map</Link>
          <Link to="/login" className="nav-login">Login ↗</Link>
        </div>

        <button className="mobile-menu" aria-label="Menu">☰</button>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-container">

          <div className="hero-content">
            <span className="hero-tag">
              ✦ SMART CAMPUS NAVIGATION SYSTEM
            </span>

            <h1>
              Find Your Way
              <br />
              <span>Around Campus.</span>
            </h1>

            <p className="hero-description">
              Explore your college with ease. Find classrooms,
              laboratories, faculty offices and important locations
              with Campus Navigator.
            </p>

            <form className="campus-search" onSubmit={handleSearch}>
              <span className="search-icon">⌕</span>
              <input
                type="text"
                placeholder="Search classrooms, labs, offices..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit">Search <span>→</span></button>
            </form>

            <div className="hero-features">
              <span>✦ Easy Navigation</span>
              <span>⌖ Campus Map</span>
            </div>
          </div>

          <div className="hero-map">
            <CampusMapPreview />
            <div className="floating-note">
              <div className="note-icon">⌖</div>
              <div>
                <strong>Find Your Destination</strong>
                <span>Navigate your campus easily</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* QUICK ACCESS */}
      <section className="quick-section" id="quick-access">
        <div className="section-heading">
          <div>
            <span className="section-label">CAMPUS FACILITIES</span>
            <h2>Everything You Need,<br />One Place.</h2>
          </div>
          <p>
            Find the places you need and explore
            your college campus effortlessly.
          </p>
        </div>

        <div className="quick-grid">
          {quickLinks.map((item, index) => (
            <Link to={item.link} className="quick-card" key={index}>
              <div className="quick-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <span className="card-link">Explore Location →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="department-section" id="departments">
        <div className="section-heading">
          <div>
            <span className="section-label">ACADEMIC DEPARTMENTS</span>
            <h2>Explore<br />Departments</h2>
          </div>
          <Link to="/departments" className="view-all">
            View All →
          </Link>
        </div>

        <div className="department-grid">
          {departments.map((department, index) => (
            <Link
              to="/departments"
              className="department-card"
              key={index}
            >
              <div className="department-icon">♧</div>
              <h3>{department}</h3>
              <span>Department</span>
              <strong>Explore →</strong>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="steps-section">
        <span className="section-label">SIMPLE PROCESS</span>
        <h2>Navigate in Three Steps</h2>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-icon">⌕</div>
            <span className="step-number">01</span>
            <h3>Search Location</h3>
            <p>Enter the classroom, office, laboratory or destination you want to visit.</p>
          </div>

          <div className="step-card">
            <div className="step-icon">⌖</div>
            <span className="step-number">02</span>
            <h3>View Campus Map</h3>
            <p>Explore the campus map and locate your desired destination.</p>
          </div>

          <div className="step-card">
            <div className="step-icon">➤</div>
            <span className="step-number">03</span>
            <h3>Follow the Route</h3>
            <p>Use the available campus directions to reach your destination.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-icon">⌖</div>
        <h2>Ready to Explore Your Campus?</h2>
        <p>
          Start your campus journey with Campus Navigator.
          Find your destination with ease.
        </p>
        <div className="cta-buttons">
          <Link to="/login" className="cta-primary">Get Started →</Link>
          <Link to="/campus-map" className="cta-secondary">Explore Campus</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="footer-top">
          <div>
            <CampusLogo light />
            <p>Your smart guide to exploring the campus.</p>
          </div>

          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/departments">Departments</Link>
            <Link to="/campus-map">Campus Map</Link>
            <Link to="/faculty">Faculty</Link>
            <Link to="/login">Login</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Campus Navigator. All rights reserved.</span>
          <span>Explore. Navigate. Discover.</span>
        </div>
      </footer>

    </main>
  );
}
