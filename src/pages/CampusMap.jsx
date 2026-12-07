
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "./CampusMap.css";

const floors = [
  { name: "Ground Floor", image: "/maps/ground-floor.png" },
  { name: "First Floor", image: "/maps/first-floor.png" },
  { name: "Second Floor", image: "/maps/second-floor.png" },
];

function CampusMap() {
  const [floor, setFloor] = useState("Ground Floor");
  const [locations, setLocations] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLocations() {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("campus_locations")
        .select("*")
        .order("room_code");

      if (error) {
        setError(error.message);
      } else {
        setLocations(data || []);
      }

      setLoading(false);
    }

    loadLocations();
  }, []);

  const filteredLocations = useMemo(() => {
    return locations.filter((item) => {
      const matchesFloor = item.floor === floor;
      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        item.room_code.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query) ||
        item.location_type.toLowerCase().includes(query);

      return matchesFloor && matchesSearch;
    });
  }, [locations, floor, search]);

  function changeFloor(nextFloor) {
    setFloor(nextFloor);
    setSelected(null);
  }

  return (
    <div className="campus-layout">
      <aside className="campus-sidebar">
        <div className="campus-brand">
          <div className="campus-brand-icon">C</div>
          <div>
            <h2>Campus Navigator</h2>
            <span>GPG Surat</span>
          </div>
        </div>

        <div className="campus-menu-label">MAIN MENU</div>

        <nav className="campus-nav">
          <Link to="/dashboard">▦ <span>Dashboard</span></Link>
          <Link to="/departments">▤ <span>Departments</span></Link>
          <Link to="/campus-map" className="active">⌖ <span>Campus Map</span></Link>
          <Link to="/profile">♙ <span>My Profile</span></Link>
        </nav>

        <div className="campus-sidebar-bottom">
          <div className="campus-help-icon">✦</div>
          <strong>Need help?</strong>
          <p>Find your classroom, lab or department easily.</p>
        </div>
      </aside>

      <main className="campus-main">
        <header className="campus-topbar">
          <div>
            <span className="campus-breadcrumb">Campus / Map</span>
            <h2>Campus Map</h2>
          </div>
          <div className="campus-college-tag">GPG Surat</div>
        </header>

        <section className="campus-welcome">
          <div>
            <span className="campus-eyebrow">EXPLORE YOUR CAMPUS</span>
            <h1>Find your destination.</h1>
            <p>
              Explore the college floor plans and quickly find classrooms,
              laboratories, offices and other campus facilities.
            </p>
          </div>
          <div className="campus-welcome-symbol">⌖</div>
        </section>

        <section className="campus-floor-section">
          <div className="campus-section-heading">
            <div>
              <h2>Choose a floor</h2>
              <p>Select a floor to explore its campus map.</p>
            </div>
          </div>

          <div className="campus-floor-tabs">
            {floors.map((item) => (
              <button
                key={item.name}
                className={floor === item.name ? "floor-tab active" : "floor-tab"}
                onClick={() => changeFloor(item.name)}
              >
                <span className="floor-tab-icon">▦</span>
                {item.name}
                {floor === item.name && <span className="floor-tab-check">✓</span>}
              </button>
            ))}
          </div>
        </section>

        <section className="campus-explorer">
          <div className="campus-map-panel">
            <div className="campus-panel-heading">
              <div>
                <h2>{floor} Map</h2>
                <p>Official campus floor plan</p>
              </div>
              <span className="campus-map-badge">COLLEGE MAP</span>
            </div>

            <div className="campus-map-image">
              <img
                src={floors.find((item) => item.name === floor)?.image}
                alt={`${floor} campus floor plan`}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                  event.currentTarget.nextSibling.style.display = "flex";
                }}
              />
              <div className="campus-image-error">
                <span>🗺️</span>
                <strong>Map image not found</strong>
                <p>
                  Please check that the image is saved inside
                  public/maps with the correct filename.
                </p>
              </div>
            </div>
          </div>

          <div className="campus-location-panel">
            <div className="campus-panel-heading">
              <div>
                <h2>Find a location</h2>
                <p>Search by room number or name</p>
              </div>
              <span className="campus-location-count">
                {filteredLocations.length}
              </span>
            </div>

            <div className="campus-search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search room, lab, office..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setSelected(null);
                }}
              />
              {search && (
                <button onClick={() => setSearch("")}>×</button>
              )}
            </div>

            {loading ? (
              <div className="campus-empty">Loading campus locations...</div>
            ) : error ? (
              <div className="campus-empty campus-error">
                Could not load locations: {error}
              </div>
            ) : filteredLocations.length === 0 ? (
              <div className="campus-empty">
                <span>⌕</span>
                <strong>No locations found</strong>
                <p>Try another room number or select a different floor.</p>
              </div>
            ) : (
              <div className="campus-location-list">
                {filteredLocations.map((item) => (
                  <button
                    key={item.id}
                    className={
                      selected?.id === item.id
                        ? "campus-location-item selected"
                        : "campus-location-item"
                    }
                    onClick={() => setSelected(item)}
                  >
                    <div className="location-item-icon">⌖</div>
                    <div className="location-item-info">
                      <strong>{item.name}</strong>
                      <span>{item.room_code} · {item.location_type}</span>
                    </div>
                    <span className="location-item-arrow">›</span>
                  </button>
                ))}
              </div>
            )}

            {selected && (
              <div className="campus-selected-details">
                <span className="details-label">SELECTED LOCATION</span>
                <h3>{selected.name}</h3>
                <div className="details-row">
                  <span>Room / Code</span>
                  <strong>{selected.room_code}</strong>
                </div>
                <div className="details-row">
                  <span>Floor</span>
                  <strong>{selected.floor}</strong>
                </div>
                <div className="details-row">
                  <span>Type</span>
                  <strong>{selected.location_type}</strong>
                </div>
                {selected.description && (
                  <p>{selected.description}</p>
                )}
              </div>
            )}
          </div>
        </section>

        <footer className="campus-footer">
          <span>Campus Navigator</span>
          <span>Government Polytechnic for Girls, Surat</span>
        </footer>
      </main>
    </div>
  );
}

export default CampusMap;
