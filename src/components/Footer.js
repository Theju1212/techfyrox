import React from "react";
import "./styles/Footer.css";
import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      {/* --- Top Section --- */}
      <div className="footer-top">
        {/* Left Side: Logo + tagline + nav */}
        <div className="footer-left">
          <div className="footer-logo"></div>
          <p className="tagline">Innovating Today, Empowering Tomorrow</p>
          <div className="footer-underline"></div>

          <nav className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/services">Services</Link>
            <Link to="/case-studies">Case Studies</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/about">About Us</Link>
          </nav>
        </div>

        {/* Right Side: Social + Subscribe */}
        <div className="footer-right">
          <div className="footer-socials">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <FaLinkedinIn />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FaFacebookF />
            </a>
          </div>

          <div className="subscribe-section">
            <p className="subscribe-text">Stay Ahead in the Digital World</p>
            <div className="subscribe-box">
              <input type="email" placeholder="Enter your email address" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
      </div>

      {/* --- Bottom Section --- */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <div className="footer-bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/sitemap">Sitemap</Link>
          </div>
          <p className="copyright">© 2025 Techfyrox. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
