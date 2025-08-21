
import React from "react";
// import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">👶 BabyGrowth</div>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Tracker</a></li>
        <li><a href="#">About</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
