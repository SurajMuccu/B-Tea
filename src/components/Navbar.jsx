// src/components/Navbar.jsx
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-logo">B-Tea</div>
      <nav className="navbar-links">
        <NavLink to="/" className={({ isActive }) => "navbar-link" + (isActive ? " active" : "")}>
          Home
        </NavLink>
        <NavLink
          to="/health-benefits"
          className={({ isActive }) => "navbar-link" + (isActive ? " active" : "")}
        >
          Health Benefits
        </NavLink>
        <NavLink
          to="/the-science"
          className={({ isActive }) => "navbar-link" + (isActive ? " active" : "")}
        >
          The Science
        </NavLink>
        <NavLink
          to="/why-b-tea"
          className={({ isActive }) => "navbar-link" + (isActive ? " active" : "")}
        >
          Why B-Tea?
        </NavLink>
        <NavLink
          to="/partnership"
          className={({ isActive }) => "navbar-link" + (isActive ? " active" : "")}
        >
          Contact Us
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
