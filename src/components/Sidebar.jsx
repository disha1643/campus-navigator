
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    navigate("/login");
  };

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "⌂" },
    { name: "Campus Map", path: "/campus-map", icon: "⌖" },
    { name: "Departments", path: "/departments", icon: "▦" },
    { name: "My Profile", path: "/profile", icon: "♙" },
  ];

  return (
    <aside className="campus-sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">C</div>
        <div>
          <h2>Campus<span>Nav</span></h2>
          <p>Student Portal</p>
        </div>
      </div>

      <div className="sidebar-section-title">MAIN MENU</div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help">
          <h3>Need Help?</h3>
          <p>Find your way around campus easily.</p>
        </div>

        <button className="sidebar-logout" onClick={handleLogout}>
          <span>↪</span> Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
