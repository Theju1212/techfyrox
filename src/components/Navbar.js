import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./styles/Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => setIsOpen(!isOpen);
  const handleLinkClick = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo"></div>

      {/* Hamburger menu on the right */}
      <div className="navbar-hamburger" onClick={toggleNavbar}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      <ul className={`navbar-links ${isOpen ? "active" : ""}`}>
        <li><Link to="/" onClick={handleLinkClick}>Home</Link></li>
        <li><Link to="/services" onClick={handleLinkClick}>Services</Link></li>
        <li><Link to="/casestudies" onClick={handleLinkClick}>Case Studies</Link></li>
        <li><Link to="/careers" onClick={handleLinkClick}>Careers</Link></li>
        <li><Link to="/about" onClick={handleLinkClick}>About Us</Link></li>
      </ul>

      <div className="navbar-cta">
        <Link to="/contact" className="cta-btn" onClick={handleLinkClick}>
          Get a Quote →
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
