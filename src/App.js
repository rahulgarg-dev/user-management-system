import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Users from "./pages/Users";

/**
 * App - top level routes and navigation
 */
export default function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="brand">
          <h1>User Management</h1>
          <p className="subtitle">React CRUD assignment • JSONPlaceholder</p>
        </div>

        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/users" className="nav-link">Users</Link>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <small>Built for SynLabs assignment — uses https://jsonplaceholder.typicode.com</small>
      </footer>
    </div>
  );
}