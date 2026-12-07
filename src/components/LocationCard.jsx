
import React from "react";
import "./LocationCard.css";

function LocationCard({ location, onClick }) {
  const {
    room_code,
    name,
    location_type,
    floor,
    description
  } = location || {};

  const getIcon = () => {
    switch (location_type?.toLowerCase()) {
      case "classroom":
        return "🏫";
      case "laboratory":
      case "lab":
        return "🔬";
      case "office":
        return "🏢";
      case "library":
        return "📚";
      default:
        return "📍";
    }
  };

  return (
    <div className="location-card">
      <div className="location-card-top">
        <div className="location-card-icon">
          {getIcon()}
        </div>
        <span className="location-floor">{floor || "Floor not specified"}</span>
      </div>

      <h3>{name || "Unnamed Location"}</h3>

      <p className="location-room">
        Room: {room_code || "Not specified"}
      </p>

      <p className="location-description">
        {description || "Explore this location on the campus map."}
      </p>

      <div className="location-card-bottom">
        <span>{location_type || "Other"}</span>

        <button
          type="button"
          onClick={() => onClick?.(location)}
          disabled={!onClick}
        >
          View Details →
        </button>
      </div>
    </div>
  );
}

export default LocationCard;
