import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, Outlet } from "react-router-dom";

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#f0f0f0" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

function Home() {
  return <h2>🏠 Home Page</h2>;
}

function Dashboard() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Dashboard</h2>
      <nav>
        <Link to="profile" style={{ marginRight: "10px" }}>Profile</Link>
        <Link to="settings">Settings</Link>
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}

function Profile() {
  return <h3>👤 Profile Page</h3>;
}

function Settings() {
  return <h3>⚙️ Settings Page</h3>;
}

export default App;
