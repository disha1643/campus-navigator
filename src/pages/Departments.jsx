
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Departments.css";

const departmentData = [
  {
    id: 1,
    name: "Computer Engineering",
    short: "CE",
    icon: "💻",
    category: "Technology",
    color: "violet",
    hod: "HOD Name",
    location: "Academic Block A",
    floor: "2nd Floor",
    labs: ["Programming Lab", "Computer Lab 1", "Computer Lab 2"],
    subjects: ["Programming", "Database", "Web Development"],
    description:
      "Explore programming, software development, databases and modern computing technologies.",
  },
  {
    id: 2,
    name: "Information Technology",
    short: "IT",
    icon: "🌐",
    category: "Technology",
    color: "blue",
    hod: "HOD Name",
    location: "Academic Block A",
    floor: "3rd Floor",
    labs: ["IT Lab 1", "Networking Lab", "Internet Lab"],
    subjects: ["Networking", "Cyber Security", "Web Technology"],
    description:
      "Discover networking, information systems, cybersecurity and digital technologies.",
  },
  {
    id: 3,
    name: "Electrical Engineering",
    short: "EE",
    icon: "⚡",
    category: "Engineering",
    color: "orange",
    hod: "HOD Name",
    location: "Academic Block B",
    floor: "1st Floor",
    labs: ["Electrical Machine Lab", "Wiring Lab", "Power Lab"],
    subjects: ["Electrical Machines", "Power Systems", "Circuit Theory"],
    description:
      "Learn about electrical circuits, machines, power systems and practical applications.",
  },
  {
    id: 4,
    name: "Civil Engineering",
    short: "CEV",
    icon: "🏗️",
    category: "Engineering",
    color: "green",
    hod: "HOD Name",
    location: "Academic Block B",
    floor: "Ground Floor",
    labs: ["Survey Lab", "Material Testing Lab", "Civil Workshop"],
    subjects: ["Surveying", "Construction", "Structural Engineering"],
    description:
      "Explore construction, surveying, structural design and infrastructure development.",
  },
  {
    id: 5,
    name: "Mechanical Engineering",
    short: "ME",
    icon: "⚙️",
    category: "Engineering",
    color: "pink",
    hod: "HOD Name",
    location: "Workshop Block",
    floor: "Ground Floor",
    labs: ["Machine Shop", "Mechanical Workshop", "CAD Lab"],
    subjects: ["Manufacturing", "Thermodynamics", "Engineering Mechanics"],
    description:
      "Understand machines, manufacturing processes, mechanics and engineering design.",
  },
  {
    id: 6,
    name: "Electronics Engineering",
    short: "EC",
    icon: "🔌",
    category: "Technology",
    color: "cyan",
    hod: "HOD Name",
    location: "Academic Block A",
    floor: "1st Floor",
    labs: ["Electronics Lab", "Communication Lab", "Microprocessor Lab"],
    subjects: ["Electronic Devices", "Microcontrollers", "Communication"],
    description:
      "Study electronic circuits, communication systems and embedded technologies.",
  },
];

const filters = ["All Departments", "Technology", "Engineering"];

function Departments() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Departments");
  const [selected, setSelected] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredDepartments = useMemo(() => {
    return departmentData.filter((dept) => {
      const matchesSearch =
        dept.name.toLowerCase().includes(search.toLowerCase()) ||
        dept.location.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All Departments" ||
        dept.category === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  return (
    <div className="campus-layout">
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`campus-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">C</div>
          <div>
            <h2>Campus<span>Navigator</span></h2>
            <p>SMART CAMPUS PORTAL</p>
          </div>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="sidebar-nav">
          <button onClick={() => navigate("/dashboard")}>
            <span>⌂</span> Dashboard
          </button>
          <button className="active">
            <span>▦</span> Departments
            <i />
          </button>
          <button onClick={() => navigate("/campus-map")}>
            <span>⌖</span> Campus Map
          </button>
          <button onClick={() => navigate("/profile")}>
            <span>♙</span> My Profile
          </button>
        </nav>

        <div className="sidebar-help">
          <div className="help-icon">✦</div>
          <h3>Need help?</h3>
          <p>Explore your campus easily with Campus Navigator.</p>
          <button onClick={() => navigate("/campus-map")}>
            Explore Map →
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="college-mini-logo">GP</div>
          <div>
            <strong>Government Polytechnic</strong>
            <span>For Girls, Surat</span>
          </div>
        </div>
      </aside>

      <main className="campus-main">
        <header className="top-header">
          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          <div className="breadcrumb">
            <span>Pages</span>
            <b>/</b>
            <strong>Departments</strong>
          </div>

          <div className="header-right">
            <div className="header-status">
              <span className="status-dot" />
              Campus Portal
            </div>
            <button
              className="header-avatar"
              onClick={() => navigate("/profile")}
              title="My Profile"
            >
              S
            </button>
          </div>
        </header>

        <div className="department-content">
          <section className="welcome-banner">
            <div className="banner-content">
              <span className="banner-tag">✦ EXPLORE YOUR CAMPUS</span>
              <h1>Discover Your<br />Departments<span>.</span></h1>
              <p>
                Everything you need to know about your college departments,
                facilities and academic spaces — all in one place.
              </p>
              <div className="banner-stats">
                <div>
                  <strong>{departmentData.length.toString().padStart(2, "0")}</strong>
                  <span>Departments</span>
                </div>
                <div className="stats-divider" />
                <div>
                  <strong>01</strong>
                  <span>Campus</span>
                </div>
                <div className="stats-divider" />
                <div>
                  <strong>∞</strong>
                  <span>Possibilities</span>
                </div>
              </div>
            </div>
            <div className="banner-art">
              <div className="art-circle circle-one" />
              <div className="art-circle circle-two" />
              <div className="art-building">
                <div className="building-roof" />
                <div className="building-body">
                  <div className="building-columns">
                    <i /><i /><i />
                  </div>
                  <div className="building-door" />
                </div>
              </div>
              <div className="floating-star star-one">✦</div>
              <div className="floating-star star-two">✧</div>
              <div className="floating-pill">🎓 &nbsp; Learn & Grow</div>
            </div>
          </section>

          <section className="section-heading">
            <div>
              <span className="section-overline">ACADEMIC DIRECTORY</span>
              <h2>Explore Departments</h2>
              <p>Find the right department and discover its facilities.</p>
            </div>
            <div className="total-count">
              <span>Showing</span>
              <strong>{filteredDepartments.length} results</strong>
            </div>
          </section>

          <section className="department-tools">
            <div className="department-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search department or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button onClick={() => setSearch("")}>×</button>
              )}
            </div>

            <div className="filter-list">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={activeFilter === filter ? "selected-filter" : ""}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </section>

          <section className="department-grid">
            {filteredDepartments.map((dept) => (
              <article className="premium-dept-card" key={dept.id}>
                <div className={`dept-card-top ${dept.color}`}>
                  <div className="dept-icon-box">{dept.icon}</div>
                  <span className="dept-card-code">{dept.short}</span>
                  <span className="dept-deco-circle" />
                </div>

                <div className="premium-card-body">
                  <div className="dept-category">{dept.category} DEPARTMENT</div>
                  <h3>{dept.name}</h3>
                  <p>{dept.description}</p>

                  <div className="dept-location-row">
                    <span>⌖</span>
                    <div>
                      <strong>{dept.location}</strong>
                      <small>{dept.floor}</small>
                    </div>
                  </div>

                  <button
                    className="details-button"
                    onClick={() => setSelected(dept)}
                  >
                    Explore Department <span>↗</span>
                  </button>
                </div>
              </article>
            ))}
          </section>

          {filteredDepartments.length === 0 && (
            <div className="no-departments">
              <span>🔍</span>
              <h3>No departments found</h3>
              <p>Try another search term or choose a different category.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveFilter("All Departments");
                }}
              >
                Reset Filters
              </button>
            </div>
          )}

          <footer className="main-footer">
            <span>© 2026 Campus Navigator</span>
            <span>Made for smarter campus experiences ✦</span>
          </footer>
        </div>
      </main>

      {selected && (
        <div className="detail-backdrop" onClick={() => setSelected(null)}>
          <div
            className="department-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`modal-banner ${selected.color}`}>
              <button
                className="modal-close"
                onClick={() => setSelected(null)}
              >
                ×
              </button>
              <div className="modal-dept-icon">{selected.icon}</div>
              <span>{selected.category} DEPARTMENT</span>
              <h2>{selected.name}</h2>
            </div>

            <div className="modal-content">
              <p className="modal-description">{selected.description}</p>

              <div className="modal-info-grid">
                <div>
                  <span>HEAD OF DEPARTMENT</span>
                  <strong>♙ {selected.hod}</strong>
                </div>
                <div>
                  <span>DEPARTMENT LOCATION</span>
                  <strong>⌖ {selected.location}</strong>
                </div>
                <div>
                  <span>FLOOR</span>
                  <strong>▤ {selected.floor}</strong>
                </div>
              </div>

              <h3>Laboratories & Facilities</h3>
              <div className="modal-tags">
                {selected.labs.map((lab) => (
                  <span key={lab}>✦ {lab}</span>
                ))}
              </div>

              <h3>Key Study Areas</h3>
              <div className="modal-tags">
                {selected.subjects.map((subject) => (
                  <span key={subject}>{subject}</span>
                ))}
              </div>

              <button
                className="modal-done"
                onClick={() => setSelected(null)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Departments;
