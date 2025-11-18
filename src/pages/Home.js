import React from "react";
import { Link } from "react-router-dom";

/**
 * Home page - brief instructions and link to Users page
 */
export default function Home() {
  return (
    <div className="card center-card">
      <h2>Frontend Assignment — User Management</h2>
      <p>
        Build a CRUD application using React that fetches users from JSONPlaceholder.
        Features: Fetch, Create (POST), Update (PUT), Delete (DELETE) — simulated by local state.
      </p>

      <Link to="/users"><button className="btn primary">Open Users</button></Link>
    </div>
  );
}