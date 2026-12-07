
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  ArrowRight,
  GraduationCap,
  Building2,
  BookOpen,
  FlaskConical,
  Laptop,
  Users,
  Compass,
  Navigation,
  ShieldCheck,
  ChevronRight,
  LocateFixed,
  Menu
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Home.css";

const facilities = [
  {
    name: "Classrooms",
    description: "Find your classroom quickly and easily.",
    icon: Building2
  },
  {
    name: "Laboratories",
    description: "Locate practical labs and equipment rooms.",
    icon: FlaskConical
  },
  {
    name: "Library",
    description: "Find the college library and study areas.",
    icon: BookOpen
  },
  {
    name: "Computer Labs",
    description: "Navigate to computer laboratories.",
    icon: Laptop
  },
  {
    name: "Faculty Offices",
    description: "Find HOD offices and faculty rooms.",
    icon: Users
  },
  {
    name: "College Offices",
    description: "Find administration and important offices.",
    icon: GraduationCap
  }
];

const departments = [
  "Architecture",
  "Civil Engineering",
  "Computer Engineering",
  "Electronics & Communication",
  "Electrical Engineering",
  "Information Technology",
  "Information & Communication Technology",
  "Textile Design"
];

const sampleLocations = [
  {
    name: "Computer Department",
    type: "Department",
    floor: "Floor details to be added"
  },
  {
    name: "HOD Office",
    type: "Office",
    floor: "Floor details to be added"
  },
  {
    name: "Library",
    type: "Facility",
    floor: "Floor details to be added"
  },
  {
    name: "Computer Laboratory",
    type: "Laboratory",
    floor: "Floor details to be added"
  },
  {
    name: "Principal Office",
    type: "Office",
    floor: "Floor details to be added"
  }
];

function Home() {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  function handleSearch(e) {
    e.preventDefault();

    if (!search.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }

    const filtered = sampleLocations.filter((location) =>
      location.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    setResults(filtered);
    setSearched(true);
  }

  return (
    <>
      <Navbar />

      <main className="home-page">
        {/* HERO SECTION */}
        <section className="home-hero">
          <div className="home-container hero-grid">
            <div className="hero-content">
              <div className="hero-label">
                <span className="hero-label-dot"></span>
                SMART CAMPUS NAVIGATION SYSTEM
              </div>

              <h1>
                Find Your Way
                <span>Around Campus.</span>
              </h1>

              <p className="hero-description">
                Explore your college with ease. Find classrooms,
                laboratories, faculty offices and important locations
                with Campus Navigator.
              </p>

              <form className="home-search" onSubmit={handleSearch}>
                <Search size={21} />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search classroom, lab, HOD office..."
                  aria-label="Search campus location"
                />

                <button type="submit">
                  Search <ArrowRight size={18} />
                </button>
              </form>

              {searched && (
                <div className="search-results">
                  <h3>Search Results</h3>

                  {results.length > 0 ? (
                    results.map((item, index) => (
                      <div className="search-result-item" key={index}>
                        <div>
                          <strong>{item.name}</strong>
                          <p>{item.type} · {item.floor}</p>
                        </div>

                        <Link to="/campus-map">
                          View Map <ArrowRight size={15} />
                        </Link>
                      </div>
                    ))
                  ) : (
                    <p className="no-results">
                      No matching sample locations found. Try another name.
                    </p>
                  )}

                  <small>
                    This search currently uses sample data. Actual locations
                    will be connected to the campus database.
                  </small>
                </div>
              )}

              <div className="hero-benefits">
                <span><ShieldCheck size={18} /> Easy Navigation</span>
                <span><Compass size={18} /> Campus Map</span>
              </div>
            </div>

            {/* CAMPUS MAP PREVIEW */}
            <div className="hero-visual">
              <div className="map-preview-card">
                <div className="map-preview-heading">
                  <div>
                    <span>CAMPUS OVERVIEW</span>
                    <h3>Explore Your College</h3>
                  </div>
                  <div className="map-heading-icon">
                    <MapPin size={24} />
                  </div>
                </div>

                <div className="illustration-map">
                  <svg viewBox="0 0 500 360" role="img" aria-label="Illustrative campus map">
                    <rect width="500" height="360" rx="18" fill="#EDF4FC" />
                    <path
                      d="M0 180 H500 M250 0 V360"
                      stroke="#D2DEED"
                      strokeWidth="23"
                      fill="none"
                    />

                    <rect x="25" y="25" width="185" height="115" rx="12" fill="#C7DDF8" />
                    <rect x="290" y="25" width="185" height="115" rx="12" fill="#C8E6D4" />
                    <rect x="25" y="220" width="185" height="115" rx="12" fill="#FCE5BD" />
                    <rect x="290" y="220" width="185" height="115" rx="12" fill="#E4D8FA" />

                    <g fill="#345475" fontSize="14" fontWeight="600" textAnchor="middle">
                      <text x="117" y="82">ACADEMIC</text>
                      <text x="117" y="102">BUILDING</text>
                      <text x="382" y="82">COLLEGE</text>
                      <text x="382" y="102">OFFICES</text>
                      <text x="117" y="278">LABORATORIES</text>
                      <text x="382" y="278">LIBRARY</text>
                    </g>

                    <path
                      d="M250 180 L250 82 L382 82 L382 160 L117 160 L117 278"
                      stroke="#3478D4"
                      strokeWidth="6"
                      strokeDasharray="9 8"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    <circle cx="250" cy="180" r="12" fill="#16A34A" stroke="white" strokeWidth="5" />
                    <circle cx="117" cy="278" r="12" fill="#3478D4" stroke="white" strokeWidth="5" />
                  </svg>

                  <div className="map-locate-icon">
                    <LocateFixed size={20} />
                  </div>
                </div>

                <div className="map-preview-bottom">
                  <div>
                    <span>Navigation</span>
                    <strong>Explore Campus Map</strong>
                  </div>
                  <Link to="/campus-map" aria-label="Explore campus map">
                    <Navigation size={20} />
                  </Link>
                </div>

                <p className="map-disclaimer">
                  Illustrative preview – not the actual college floor plan.
                </p>
              </div>

              <div className="floating-map-note">
                <div><LocateFixed size={22} /></div>
                <section>
                  <strong>Find Your Destination</strong>
                  <span>Explore campus easily</span>
                </section>
              </div>
            </div>
          </div>
        </section>

        {/* FACILITIES */}
        <section className="home-section facilities-section" id="facilities">
          <div className="home-container">
            <div className="section-heading">
              <span>CAMPUS FACILITIES</span>
              <h2>
                Everything You Need,
                <em> One Place.</em>
              </h2>
              <p>
                Find important places and facilities inside your college
                without wasting time.
              </p>
            </div>

            <div className="facility-grid">
              {facilities.map((facility) => {
                const Icon = facility.icon;

                return (
                  <article className="facility-card" key={facility.name}>
                    <div className="facility-icon">
                      <Icon size={27} />
                    </div>

                    <h3>{facility.name}</h3>
                    <p>{facility.description}</p>

                    <Link to="/campus-map">
                      Explore Location <ChevronRight size={17} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* DEPARTMENTS */}
        <section className="home-section departments-section" id="departments">
          <div className="home-container">
            <div className="department-heading-row">
              <div className="section-heading section-heading-left">
                <span>ACADEMIC DEPARTMENTS</span>
                <h2>Explore Departments</h2>
                <p>Find your department and related facilities.</p>
              </div>

              <Link to="/departments" className="view-all-link">
                View All <ArrowRight size={18} />
              </Link>
            </div>

            <div className="department-grid">
              {departments.map((department, index) => (
                <Link
                  to="/departments"
                  className="department-card"
                  key={department}
                >
                  <div className="department-icon">
                    <GraduationCap size={25} />
                  </div>

                  <h3>{department}</h3>
                  <span>Department {index + 1}</span>

                  <div className="department-explore">
                    Explore <ArrowRight size={15} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="home-section how-section" id="how-it-works">
          <div className="home-container">
            <div className="section-heading">
              <span>SIMPLE PROCESS</span>
              <h2>Navigate in Three Steps</h2>
            </div>

            <div className="steps-grid">
              {[
                {
                  number: "01",
                  icon: Search,
                  title: "Search Location",
                  description: "Enter the classroom, office, laboratory or destination you want to find."
                },
                {
                  number: "02",
                  icon: MapPin,
                  title: "View Campus Map",
                  description: "Explore the campus map and locate your destination."
                },
                {
                  number: "03",
                  icon: Navigation,
                  title: "Follow the Route",
                  description: "Use the available campus directions to reach your destination."
                }
              ].map((step) => {
                const Icon = step.icon;

                return (
                  <article className="step-card" key={step.number}>
                    <div className="step-icon">
                      <Icon size={32} />
                      <span>{step.number}</span>
                    </div>

                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="home-cta">
          <div className="home-container cta-content">
            <div className="cta-icon">
              <Compass size={32} />
            </div>

            <h2>Ready to Explore Your Campus?</h2>
            <p>
              Start your campus journey with Campus Navigator.
              Find your destination with ease.
            </p>

            <div className="cta-buttons">
              <Link to="/register" className="cta-primary">
                Get Started <ArrowRight size={18} />
              </Link>

              <Link to="/campus-map" className="cta-secondary">
                Explore Campus
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;
