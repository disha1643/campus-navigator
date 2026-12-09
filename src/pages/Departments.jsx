
import React, { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  GraduationCap, Search, Users, X, ArrowUpRight,
  LayoutDashboard, House, MapPin, UserRound,
  BookOpen, Menu, Sparkles, Building2
} from "lucide-react";
import "./Departments.css";

const departments = [
  {
    id: 1, name: "Architecture", code: "DAA", icon: "🏛️",
    faculty: ["Sangita J. Vaghasiya", "Pratik M. Bagul", "Mrigya H. Desai", "Rahul K. Ghoniya"]
  },
  {
    id: 2, name: "Computer Engineering", code: "DCE", icon: "💻",
    faculty: [
      "Jignesh M. Joshi", "Pratiksha D. Chaudhari", "Nitin S. Birari",
      "Naman S. Khandelwal", "Harsh M. Shah", "Mahendra J. Gohil",
      "Arti N. Chauhan", "Mona M. Umaria", "Jigish H. Rana",
      "Khyati H. Patel", "Harshada K. Patel", "Priya A. Mali",
      "Rajvi K. Chinaiwala", "Urvashi R. Patel", "Yogita M. Patel",
      "Bharat R. Mahyavanshi", "Ila K. Patel", "Sandip I. Patel"
    ]
  },
  {
    id: 3, name: "Electronics & Communication", code: "DEC", icon: "🔌",
    faculty: [
      "Kundan N. Vaghela", "Alpesh R. Sankaliya", "AshishKumar M. Patel",
      "Jinal R. Patel", "Gaurang R. Gajjar", "Kalpna R. Chaudhari",
      "Purvi A. Patel", "Dhruwank Y. Vankawala", "Alpesh D. Dobariya",
      "Ramesh P. Hun", "Vipulkumar R. Dodiya", "Divyeshkumar U. Patel",
      "Ila M. Mistry", "Parth D. Patel", "Kalpesh F. Chaudhari",
      "Nitesh N. Gamit", "Hiral R. Mehta"
    ]
  },
  {
    id: 4, name: "Electrical Engineering", code: "Electrical", icon: "⚡",
    faculty: [
      "Soniyaba Kirtansinh Mahida",
      "Nirankumar Bhupendrabhai Kantharia",
      "Pratik Divyaprakash Rathod",
      "Sanjeshkumar Saileshbhai Gamit"
    ]
  },
  {
    id: 5, name: "Information & Communication Technology", code: "ICT", icon: "🌐",
    faculty: []
  },
  {
    id: 6, name: "Information Technology", code: "IT", icon: "🖥️",
    faculty: [
      "Jigna Desai", "Pragneshkumar Patel", "Roshankumar Rohit",
      "Vilasbhai Vasava", "Rajesh Pradhan", "Zankhnaben Patel"
    ]
  },
  {
    id: 7, name: "Textile Design", code: "DTD", icon: "🧵",
    faculty: [
      "Shailesh Goswami", "Pritesh P. Rana",
      "Unnati Kothari", "Mukesh V. Kanani"
    ]
  },
  {
    id: 8, name: "Science & Humanities", code: "GEN", icon: "🔬",
    faculty: [
      "Nimisha S. Patel", "Mitesh J. Joshi",
      "Vaishali S. Biradar", "Nitin P. Patel", "Pinkal N. Patel"
    ]
  }
];

function Sidebar({ sidebarOpen, closeSidebar }) {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Home", path: "/", icon: House },
    { name: "Departments", path: "/departments", icon: BookOpen },
    { name: "Campus Map", path: "/campus-map", icon: MapPin },
    { name: "My Profile", path: "/profile", icon: UserRound }
  ];

  return (
    <>
      {sidebarOpen && <div className="cn-overlay" onClick={closeSidebar} />}
      <aside className={`cn-sidebar ${sidebarOpen ? "cn-sidebar-open" : ""}`}>
        <div className="cn-brand">
          <div className="cn-brand-icon"><GraduationCap size={25} /></div>
          <div>
            <h2>Campus</h2>
            <span>Navigator</span>
            <small>SMART CAMPUS PORTAL</small>
          </div>
        </div>

        <p className="cn-menu-label">MAIN MENU</p>

        <nav className="cn-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `cn-menu-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="cn-sidebar-help">
          <div className="cn-help-icon"><Sparkles size={20} /></div>
          <h3>Explore your campus</h3>
          <p>Find departments, faculty and campus locations easily.</p>
          <NavLink to="/campus-map" onClick={closeSidebar}>
            Explore Map <ArrowUpRight size={15} />
          </NavLink>
        </div>

        <div className="cn-sidebar-bottom">
          <div className="cn-college-logo">GP</div>
          <div>
            <strong>Government Polytechnic</strong>
            <span>For Girls, Surat</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default function Departments() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(
    () => departments.filter((d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.code.toLowerCase().includes(search.toLowerCase())
    ),
    [search]
  );

  return (
    <div className="cn-layout">
      <Sidebar
        sidebarOpen={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      <main className="cn-main">
        <header className="cn-topbar">
          <button className="cn-mobile-menu" onClick={() => setSidebarOpen(true)}>
            <Menu size={21} />
          </button>

          <div>
            <span className="cn-eyebrow">CAMPUS NAVIGATOR</span>
            <h1>Departments</h1>
          </div>

          <NavLink to="/profile" className="cn-topbar-icon" title="My Profile">
            <UserRound size={20} />
          </NavLink>
        </header>

        <div className="cn-page-content">
          <section className="cn-welcome">
            <div className="cn-welcome-content">
              <span className="cn-welcome-tag">
                <Sparkles size={14} /> EXPLORE YOUR CAMPUS
              </span>
              <h2>Discover Our <span>Departments.</span></h2>
              <p>
                Find academic departments and explore their faculty members.
                Your campus information, all in one place.
              </p>

              <div className="cn-welcome-stats">
                <div>
                  <strong>{departments.length.toString().padStart(2, "0")}</strong>
                  <span>Departments</span>
                </div>
                <i />
                <div>
                  <strong>{departments.reduce((total, d) => total + d.faculty.length, 0)}</strong>
                  <span>Faculty Members</span>
                </div>
                <i />
                <div>
                  <strong>01</strong>
                  <span>Campus</span>
                </div>
              </div>
            </div>

            <div className="cn-welcome-art">
              <div className="cn-art-ring ring-one" />
              <div className="cn-art-ring ring-two" />
              <div className="cn-art-cap">🎓</div>
              <span className="cn-art-star star-a">✦</span>
              <span className="cn-art-star star-b">✧</span>
              <div className="cn-art-pill">Learn & Grow ✨</div>
            </div>
          </section>

          <section className="cn-content">
            <div className="cn-section-title">
              <div>
                <span className="cn-section-overline">ACADEMIC DIRECTORY</span>
                <h2>All Departments</h2>
                <p>Explore the academic departments of the college.</p>
              </div>
              <span className="cn-count">{filtered.length} Departments</span>
            </div>

            <div className="cn-search">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button onClick={() => setSearch("")}><X size={17} /></button>
              )}
            </div>

            <div className="cn-dept-grid">
              {filtered.map((dept, index) => (
                <article className="cn-dept-card" key={dept.id}>
                  <div className={`cn-card-top cn-card-color-${index % 6}`}>
                    <div className="cn-dept-icon">{dept.icon}</div>
                    <span>{dept.code}</span>
                    <div className="cn-card-decoration" />
                  </div>

                  <div className="cn-card-body">
                    <span className="cn-card-label">ACADEMIC DEPARTMENT</span>
                    <h3>{dept.name}</h3>
                    <div className="cn-faculty-count">
                      <Users size={16} />
                      <span>{dept.faculty.length} Faculty Members</span>
                    </div>

                    <button onClick={() => setSelected(dept)}>
                      View Details <ArrowUpRight size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="cn-no-results">
                <Search size={35} />
                <h3>No departments found</h3>
                <p>Try another search.</p>
                <button onClick={() => setSearch("")}>Clear Search</button>
              </div>
            )}
          </section>

          <footer className="cn-footer">
            <span>© 2026 Campus Navigator</span>
            <span>Made for smarter campus experiences ✦</span>
          </footer>
        </div>
      </main>

      {selected && (
        <div className="cn-modal-bg" onClick={() => setSelected(null)}>
          <div className="cn-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cn-modal-header">
              <button className="cn-close" onClick={() => setSelected(null)}>
                <X size={19} />
              </button>

              <div className="cn-modal-icon">{selected.icon}</div>
              <span className="cn-eyebrow">DEPARTMENT DETAILS</span>
              <h2>{selected.name}</h2>
              <p>Department Code: {selected.code}</p>
            </div>

            <div className="cn-modal-content">
              <div className="cn-modal-info">
                <div>
                  <Users size={18} />
                  <span>Faculty Members</span>
                  <strong>{selected.faculty.length}</strong>
                </div>
                <div>
                  <Building2 size={18} />
                  <span>Department</span>
                  <strong>{selected.code}</strong>
                </div>
              </div>

              <h3 className="cn-faculty-title">
                <Users size={18} /> Faculty Members
              </h3>

              {selected.faculty.length > 0 ? (
                <div className="cn-faculty-grid">
                  {selected.faculty.map((name, index) => (
                    <div className="cn-faculty" key={index}>
                      <div className="cn-avatar">{name.charAt(0)}</div>
                      <div>
                        <strong>{name}</strong>
                        <span>Faculty Member</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="cn-no-faculty">
                  Faculty details are not available yet.
                </p>
              )}

              <button className="cn-modal-done" onClick={() => setSelected(null)}>
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
