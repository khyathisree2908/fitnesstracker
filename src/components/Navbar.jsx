import React from "react";
import "./home.css"; // Importing the CSS file

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">FitTrack</div>
      <ul className="nav-links">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">Activities</a>
        </li>
        <li>
          <a href="#">Diet</a>
        </li>
        <li>
          <a href="#">Reviews</a>
        </li>
        <li>
          <a href="#">Contact</a>
        </li>
      </ul>
      <button className="login-btn">Login / Register</button>
    </nav>
  );
};

export default Navbar;
