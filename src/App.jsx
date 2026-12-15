import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import ConnectionTest from "./pages/ConnectionTest";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Departments from "./pages/Departments";
import CampusMap from "./pages/CampusMap";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/test-connection" element={<ConnectionTest />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/departments" element={<Departments />} />
      <Route path="/campus-map" element={<CampusMap />} />
    </Routes>
  );
  function App() {
  return <CampusMap />;
}
}

export default App;