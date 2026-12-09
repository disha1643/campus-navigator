
import React, { useMemo, useState } from "react";
import "./CampusMap.css";

const FLOOR_DATA = {
  Ground: {
    label: "Ground Floor",
    rooms: [
      { id: "g-entry", name: "Main Entrance", type: "entrance", x: 345, y: 500, w: 90, h: 54, color: "#d8f0f4" },
      { id: "g-office", name: "Office", x: 205, y: 350, w: 105, h: 62, color: "#f6b4c0" },
      { id: "g-admission", name: "Admission Office", x: 315, y: 300, w: 105, h: 62, color: "#f7c58f" },
      { id: "g-computer", name: "Computer Lab", x: 455, y: 250, w: 125, h: 70, color: "#a9e7df" },
      { id: "g-electrical", name: "Electrical Lab", x: 590, y: 185, w: 120, h: 68, color: "#f6c18d" },
      { id: "g-basic", name: "Basic Electrical Lab", x: 715, y: 145, w: 110, h: 62, color: "#f7c58f" },
      { id: "g-class-a", name: "A-008 Class Room", x: 455, y: 390, w: 105, h: 60, color: "#f6b4c0" },
      { id: "g-class-b", name: "A-009 Class Room", x: 575, y: 390, w: 105, h: 60, color: "#f6b4c0" },
      { id: "g-design", name: "Design Lab", x: 690, y: 350, w: 110, h: 64, color: "#b9a1e8" },
      { id: "g-print", name: "Printing Lab", x: 815, y: 320, w: 100, h: 58, color: "#f3b5c1" },
      { id: "g-library", name: "Library", x: 150, y: 485, w: 140, h: 82, color: "#9eddf3" },
      { id: "g-cafe", name: "Cafeteria", x: 810, y: 185, w: 145, h: 82, color: "#fff09b" },
      { id: "g-garden", name: "Garden", x: 455, y: 555, w: 190, h: 95, color: "#e9b8f1" },
      { id: "g-store", name: "Store Office", x: 700, y: 485, w: 95, h: 58, color: "#b5e7d8" },
      { id: "g-stair", name: "Staircase", type: "stairs", x: 865, y: 500, w: 85, h: 58, color: "#e5e2ed" }
    ],
    route: "M 390 530 L 445 475 L 540 425 L 630 390 L 720 350"
  },
  First: {
    label: "First Floor",
    rooms: [
      { id: "f-library", name: "Central Library", x: 175, y: 430, w: 145, h: 82, color: "#b8a7d9" },
      { id: "f-reference", name: "Library Reference Section", x: 320, y: 390, w: 105, h: 62, color: "#a9e7df" },
      { id: "f-thinking", name: "Thinking Lab", x: 445, y: 345, w: 110, h: 62, color: "#a9dff0" },
      { id: "f-language", name: "Language Lab", x: 570, y: 295, w: 115, h: 66, color: "#f5c18c" },
      { id: "f-computer", name: "Computer Lab", x: 700, y: 245, w: 125, h: 70, color: "#f2b1bd" },
      { id: "f-project", name: "Project Lab", x: 820, y: 195, w: 105, h: 62, color: "#f6c58f" },
      { id: "f-class-a", name: "A-101 Class Room", x: 270, y: 535, w: 105, h: 60, color: "#f4b2bd" },
      { id: "f-class-b", name: "A-102 Class Room", x: 390, y: 495, w: 105, h: 60, color: "#f4b2bd" },
      { id: "f-staff", name: "Staff Room", x: 515, y: 455, w: 110, h: 62, color: "#b7e7d9" },
      { id: "f-admin", name: "Administration Area", x: 645, y: 405, w: 125, h: 68, color: "#a8dff0" },
      { id: "f-stair", name: "Staircase", type: "stairs", x: 850, y: 490, w: 85, h: 58, color: "#e5e2ed" }
    ],
    route: "M 390 530 L 450 490 L 540 450 L 625 400 L 730 350"
  },
  Second: {
    label: "Second Floor",
    rooms: [
      { id: "s-class-201", name: "B-201 Class Room", x: 230, y: 350, w: 110, h: 62, color: "#f5b2bd" },
      { id: "s-class-202", name: "B-202 Class Room", x: 355, y: 305, w: 110, h: 62, color: "#f5b2bd" },
      { id: "s-class-203", name: "B-203 Class Room", x: 480, y: 260, w: 110, h: 62, color: "#f5b2bd" },
      { id: "s-computer", name: "A-214 Computer Lab", x: 610, y: 215, w: 125, h: 70, color: "#9eddf3" },
      { id: "s-design-209", name: "B-209 Design Studio", x: 745, y: 170, w: 120, h: 68, color: "#a9d8a7" },
      { id: "s-design-210", name: "B-210 Design Studio", x: 850, y: 130, w: 110, h: 62, color: "#a9d8a7" },
      { id: "s-class-204", name: "B-204 Class Room", x: 290, y: 485, w: 110, h: 62, color: "#f5b2bd" },
      { id: "s-class-205", name: "B-205 Class Room", x: 415, y: 440, w: 110, h: 62, color: "#f5b2bd" },
      { id: "s-class-206", name: "B-206 Class Room", x: 540, y: 395, w: 110, h: 62, color: "#f5b2bd" },
      { id: "s-arch", name: "Architecture Department", x: 675, y: 350, w: 135, h: 75, color: "#a9d8a7" },
      { id: "s-stair", name: "Staircase", type: "stairs", x: 850, y: 490, w: 85, h: 58, color: "#e5e2ed" }
    ],
    route: "M 390 530 L 450 490 L 540 450 L 625 400 L 730 350"
  }
};

const FLOOR_KEYS = ["Ground", "First", "Second"];

function projectPoint(x, y) {
  return [x - y * 0.72 + 360, (x + y) * 0.39 + 55];
}

function Room({ room, selected, onSelect }) {
  const pts = [
    projectPoint(room.x, room.y),
    projectPoint(room.x + room.w, room.y),
    projectPoint(room.x + room.w, room.y + room.h),
    projectPoint(room.x, room.y + room.h)
  ];

  const lower = pts.map(([x, y]) => [x, y + 19]);
  const points = arr => arr.map(p => p.join(",")).join(" ");
  const center = projectPoint(room.x + room.w / 2, room.y + room.h / 2);

  return (
    <g
      className={`map-room ${selected ? "is-selected" : ""}`}
      onClick={() => onSelect(room)}
      role="button"
      tabIndex="0"
      aria-label={room.name}
      onKeyDown={e => e.key === "Enter" && onSelect(room)}
    >
     <polygon points={points([pts[1], pts[2], lower[2], lower[1]])} fill="#c9c8d6" stroke="#fff" strokeWidth="2" />
<polygon points={points([pts[2], pts[3], lower[3], lower[2]])} fill="#dddce7" stroke="#fff" strokeWidth="2" />
      <polygon points={points(pts)} fill={room.color} stroke="#fff" strokeWidth="3" />
      <polyline points={points([...pts, pts[0]])} fill="none" stroke="#fff" strokeWidth="3" />
      <text x={center[0]} y={center[1]} textAnchor="middle" className="room-label">{room.name}</text>
      {room.type === "stairs" && (
        <text x={center[0]} y={center[1] + 17} textAnchor="middle" className="room-symbol">▰ ▰ ▰</text>
      )}
      {selected && <circle cx={center[0]} cy={center[1] - 8} r="7" fill="#7a35db" stroke="#fff" strokeWidth="3" />}
    </g>
  );
}

export default function CampusMap() {
  const [floor, setFloor] = useState("Ground");
  const [destination, setDestination] = useState("");
  const [search, setSearch] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const currentFloor = FLOOR_DATA[floor];
  const allRooms = useMemo(() => FLOOR_KEYS.flatMap(key => FLOOR_DATA[key].rooms), []);
  const filtered = allRooms.filter(room => room.name.toLowerCase().includes(search.toLowerCase()));
  const chosen = allRooms.find(room => room.id === destination);
  const active = currentFloor.rooms.find(room => room.id === destination) || selectedRoom;

  const chooseRoom = room => {
    setSelectedRoom(room);
    setDestination(room.id);
    setSearch(room.name);
    setShowResults(false);

    const roomFloor = FLOOR_KEYS.find(key =>
      FLOOR_DATA[key].rooms.some(r => r.id === room.id)
    );

    if (roomFloor) setFloor(roomFloor);
  };

  const selectCategory = category => {
    setSearch(category === "Classrooms" ? "Class Room" : category);
    setShowResults(true);
  };

  return (
    <main className="campus-map-page">
      <header className="cm-header">
        <div className="cm-brand">
          <div className="cm-logo">◆</div>
          <div>
            <h1>Campus Navigator</h1>
            <p>Explore · Navigate · Reach</p>
          </div>
        </div>

        <nav className="cm-floors" aria-label="Select floor">
          {FLOOR_KEYS.map(key => (
            <button
              key={key}
              className={floor === key ? "active" : ""}
              onClick={() => {
                setFloor(key);
                setSelectedRoom(null);
              }}
            >
              <span>{key === "Ground" ? "▦" : "▱"}</span>
              {FLOOR_DATA[key].label}
            </button>
          ))}
        </nav>

        <div className="cm-search-wrap">
          <input
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            placeholder="Search destination..."
            aria-label="Search destination"
          />

          {showResults && search && (
            <div className="cm-results">
              {filtered.slice(0, 8).map(room => (
                <button key={room.id} onClick={() => chooseRoom(room)}>
                  {room.name}
                  <small>
                    {FLOOR_KEYS.find(key =>
                      FLOOR_DATA[key].rooms.some(r => r.id === room.id)
                    )} Floor
                  </small>
                </button>
              ))}
              {filtered.length === 0 && <p>No matching room found</p>}
            </div>
          )}
        </div>
      </header>

      <section className="cm-workspace">
        <aside className="cm-sidebar">
          <div className="cm-side-heading">
            <span>⌂</span>
            <div>
              <h2>Explore Campus</h2>
              <p>Find your destination</p>
            </div>
          </div>

          <h3>QUICK CATEGORIES</h3>

          {["Computer Lab", "Library", "Classrooms", "Administration", "Cafeteria", "Others"].map(item => (
            <button
              className="cm-category"
              key={item}
              onClick={() => selectCategory(item)}
            >
              <span>{item === "Library" ? "▤" : item === "Cafeteria" ? "♨" : "⌂"}</span>
              {item}
              <b>›</b>
            </button>
          ))}

          <div className="cm-selected">
            <small>SELECTED DESTINATION</small>
            <strong>{chosen?.name || "Choose a room"}</strong>
            <span>
              {chosen
                ? FLOOR_DATA[FLOOR_KEYS.find(k =>
                    FLOOR_DATA[k].rooms.some(r => r.id === chosen.id)
                  )].label
                : "Search or click a room on the map"}
            </span>
          </div>

          <div className="cm-help">
            <span>✦</span>
            <p>Tip: Select any room on the map to view its destination.</p>
          </div>
        </aside>

        <div className="cm-map-shell">
          <div className="cm-map-heading">
            <div>
              <h2>{currentFloor.label}</h2>
              <p>Interactive campus floor plan</p>
            </div>
            <span className="cm-live"><i /> Map Preview</span>
          </div>

          <div className="cm-map-tools">
            <button aria-label="Zoom in" onClick={() => setZoom(z => Math.min(1.35, z + 0.1))}>＋</button>
            <button aria-label="Zoom out" onClick={() => setZoom(z => Math.max(0.75, z - 0.1))}>−</button>
            <button aria-label="Reset zoom" onClick={() => setZoom(1)}>◎</button>
          </div>

          <svg className="cm-svg" viewBox="0 0 1250 820" role="img" aria-label={`${currentFloor.label} isometric indoor map`}>
            <defs>
              <filter id="mapShadow" x="-30%" y="-30%" width="160%" height="180%">
                <feDropShadow dx="0" dy="12" stdDeviation="9" floodColor="#77719a" floodOpacity=".22" />
              </filter>
              <filter id="routeGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </defs>

            <g transform={`translate(0 0) scale(${zoom})`} filter="url(#mapShadow)">
              <path d="M 120 450 L 250 380 L 380 330 L 510 280 L 650 330 L 790 390 L 950 480 L 1080 550" fill="none" stroke="#e6e4ee" strokeWidth="72" strokeLinecap="round" />
              <path d="M 120 450 L 250 380 L 380 330 L 510 280 L 650 330 L 790 390 L 950 480 L 1080 550" fill="none" stroke="#fff" strokeWidth="60" strokeLinecap="round" />

              {currentFloor.rooms.map(room => (
                <Room
                  key={room.id}
                  room={room}
                  selected={active?.id === room.id}
                  onSelect={chooseRoom}
                />
              ))}

              {destination && currentFloor.rooms.some(r => r.id === destination) && (
                <>
                  <path d={currentFloor.route} fill="none" stroke="#b58af7" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" opacity=".45" filter="url(#routeGlow)" />
                  <path d={currentFloor.route} fill="none" stroke="#792fe0" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                </>
              )}

              <circle cx="390" cy="530" r="16" fill="#1682f5" stroke="#fff" strokeWidth="5" />

              {active && (
                <g transform={`translate(${projectPoint(active.x + active.w / 2, active.y + active.h / 2)[0]} ${projectPoint(active.x + active.w / 2, active.y + active.h / 2)[1] - 30})`}>
                  <path d="M0 0 C-24 -28 -26 -45 0 -58 C26 -45 24 -28 0 0Z" fill="#792fe0" stroke="#fff" strokeWidth="4" />
                  <circle cy="-39" r="8" fill="#fff" />
                </g>
              )}
            </g>
          </svg>

          <div className="cm-map-legend">
            <span><i className="you" /> Your location</span>
            <span><i className="dest" /> Destination</span>
            <span><i className="line" /> Route preview</span>
          </div>
        </div>
      </section>

      <footer className="cm-footer">
        <div>
          <b>➤</b>
          <span>
            <strong>{active ? "Destination selected" : "Select a destination"}</strong>
            <small>{active ? `Selected: ${active.name}` : "Choose a room to preview directions"}</small>
          </span>
        </div>
        <p>Campus Navigator · Indoor Map Preview</p>
      </footer>
    </main>
  );
}
