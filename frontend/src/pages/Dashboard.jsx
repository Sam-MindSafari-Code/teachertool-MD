// frontend/src/pages/Dashboard.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <Link to="/import">
        <button>Import Assessment</button>
      </Link>

      <p>Welcome to Momo Teacher Assistant.</p>
      <p>Use the sidebar to go to Students or the Marking assistant.</p>
    </div>
  );
}
