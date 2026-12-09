
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Home,
  Building2,
  MapPinned,
  UserRound,
  LogOut,
  Menu,
  X,
  Search,
  Bell,
  ArrowUpRight,
  MapPin,
  BookOpen,
  Users,
  FlaskConical,
  Clock,
  Sparkles,
  ChevronRight,
  Compass,
} from "lucide-react";

import { supabase } from "../supabaseClient";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const { data: authData, error: authError } =
          await supabase.auth.getUser();

        if (authError) throw authError;

        const currentUser = authData?.user;

        if (!currentUser) {
          navigate("/login");
          return;
        }

        if (!active) return;

        setUser(currentUser);

        const { data: profileData, error: profileError } =
          await supabase
            .from("profiles")
            .select("full_name, email, student_id, department")
            .eq("id", currentUser.id)
            .maybeSingle();

        if (profileError) {
          console.warn("Profile could not be loaded:", profileError.message);
        }

        if (active) {
          setProfile(profileData || null);
        }
      } catch (error) {
        console.error("Dashboard loading error:", error.message);

        if (active) {
          setProfile(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [navigate]);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    navigate("/login");
  };

  const displayName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Student";

  const firstName = displayName.split(" ")[0];

  const navItems = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Home", path: "/", icon: Home },
    { label: "Departments", path: "/departments", icon: Building2 },
    { label: "Campus Map", path: "/campus-map", icon: MapPinned },
    { label: "My Profile", path: "/profile", icon: UserRound },
  ];

  const quickLinks = [
    {
      title: "Departments",
      description: "Explore college departments and information.",
      icon: Building2,
      path: "/departments",
      color: "purple",
    },
    {
      title: "Campus Map",
      description: "Find buildings and navigate your campus.",
      icon: MapPinned,
      path: "/campus-map",
      color: "blue",
    },
    {
      title: "My Profile",
      description: "View your personal student information.",
      icon: UserRound,
      path: "/profile",
      color: "pink",
    },
  ];

  const overviewItems = [
    {
      title: "Departments",
      description: "Academic departments and programs",
      icon: Building2,
      path: "/departments",
    },
    {
      title: "Faculty",
      description: "Faculty information and details",
      icon: Users,
      path: "/departments",
    },
    {
      title: "Classrooms",
      description: "Locate classrooms around campus",
      icon: BookOpen,
      path: "/campus-map",
    },
    {
      title: "Laboratories",
      description: "Find campus laboratory locations",
      icon: FlaskConical,
      path: "/campus-map",
    },
  ];

  const filteredLinks = quickLinks.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="dashboard-loader"></div>
        <h3>Loading Campus Navigator...</h3>
        <p>Preparing your student dashboard</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <GraduationCap size={27} />
          </div>
          <div>
            <h2>Campus<span>Navigator</span></h2>
            <small>STUDENT PORTAL</small>
          </div>
          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav className="sidebar-navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.path === "/dashboard";

            return (
              <Link
                key={item.label}
                to={item.path}
                className={`sidebar-link ${active ? "active" : ""}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {active && <span className="active-indicator"></span>}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-card">
            <div className="help-icon"><Sparkles size={19} /></div>
            <strong>Explore your campus</strong>
            <p>Everything you need, in one place.</p>
            <Link to="/campus-map" onClick={() => setSidebarOpen(false)}>
              Explore map <ArrowUpRight size={15} />
            </Link>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>

          <div className="sidebar-version">Campus Navigator · 2026</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <span className="topbar-overline">STUDENT SPACE</span>
              <h2>Dashboard</h2>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="topbar-date">
              <Clock size={15} />
              <span>{new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}</span>
            </div>

            <Link to="/profile" className="topbar-avatar" title="My Profile">
              {firstName.charAt(0).toUpperCase()}
            </Link>
          </div>
        </header>

        <div className="dashboard-content">
          {/* Welcome Banner */}
          <section className="welcome-banner">
            <div className="welcome-text">
              <span className="welcome-label">
                <Sparkles size={15} /> YOUR CAMPUS, YOUR SPACE
              </span>

              <h1>
                Hello, {firstName} <span className="wave">✦</span>
              </h1>

              <p>
                Welcome back! Everything you need to explore your
                campus is right here.
              </p>

              <Link to="/campus-map" className="welcome-button">
                Explore Campus <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="welcome-illustration">
              <div className="illustration-circle">
                <div className="illustration-inner">
                  <GraduationCap size={75} strokeWidth={1.3} />
                </div>
              </div>
              <span className="floating-star star-one">✦</span>
              <span className="floating-star star-two">✧</span>
              <span className="floating-dot dot-one"></span>
              <span className="floating-dot dot-two"></span>
            </div>
          </section>

          {/* Student Information */}
          <section className="student-strip">
            <div className="student-strip-icon">
              <UserRound size={22} />
            </div>

            <div className="student-strip-info">
              <span>YOUR STUDENT ACCOUNT</span>
              <strong>{displayName}</strong>
            </div>

            <div className="student-detail">
              <span>DEPARTMENT</span>
              <strong>{profile?.department || "Not added yet"}</strong>
            </div>

            <div className="student-detail">
              <span>STUDENT ID</span>
              <strong>{profile?.student_id || "Not added yet"}</strong>
            </div>

            <Link to="/profile" className="profile-shortcut">
              View Profile <ChevronRight size={16} />
            </Link>
          </section>

          {/* Quick Access */}
          <section className="dashboard-section">
            <div className="section-heading">
              <div>
                <span className="section-kicker">DISCOVER</span>
                <h2>Quick Access</h2>
                <p>Jump straight to what you are looking for.</p>
              </div>

              <div className="dashboard-search">
                <Search size={17} />
                <input
                  type="text"
                  placeholder="Search quick links..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="quick-access-grid">
              {filteredLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    to={item.path}
                    className="quick-card"
                    key={item.title}
                  >
                    <div className={`quick-card-icon ${item.color}`}>
                      <Icon size={24} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="quick-card-link">
                      Explore <ArrowUpRight size={16} />
                    </span>
                  </Link>
                );
              })}

              {filteredLinks.length === 0 && (
                <div className="no-results">
                  No quick links found.
                </div>
              )}
            </div>
          </section>

          {/* Campus Overview */}
          <section className="dashboard-section overview-section">
            <div className="section-heading">
              <div>
                <span className="section-kicker">CAMPUS GUIDE</span>
                <h2>Campus Overview</h2>
                <p>Discover the important areas of your college.</p>
              </div>
            </div>

            <div className="overview-grid">
              {overviewItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    to={item.path}
                    className="overview-card"
                    key={item.title}
                  >
                    <div className="overview-icon">
                      <Icon size={21} />
                    </div>
                    <div className="overview-info">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                    <ArrowUpRight size={18} className="overview-arrow" />
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Bottom Campus Card */}
          <section className="campus-discover-card">
            <div className="discover-icon">
              <Compass size={29} />
            </div>

            <div className="discover-content">
              <span>READY TO EXPLORE?</span>
              <h2>Find your way around campus.</h2>
              <p>
                Discover campus buildings, classrooms and important
                locations with the campus map.
              </p>
            </div>

            <Link to="/campus-map" className="discover-button">
              Open Campus Map <ArrowUpRight size={17} />
            </Link>
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 Campus Navigator</span>
            <span>Designed for a better campus experience <Sparkles size={13} /></span>
          </footer>
        </div>
      </main>
    </div>
  );
}
