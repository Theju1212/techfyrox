import React from "react";
import "./styles/Contact.css";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* Left Side - Contact Info */}
        <div className="contact-info">
          <div className="info-item">
            <div className="icon-circle">
              <FaMapMarkerAlt />
            </div>
            <div>
              <h4>Address</h4>
              <p>Bangalore, Karnataka</p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon-circle">
              <FaPhoneAlt />
            </div>
            <div>
              <h4>Mobile Number</h4>
              <p>+91 88888 88888</p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon-circle">
              <FaEnvelope />
            </div>
            <div>
              <h4>Email</h4>
              <p>techfyrox@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Right Side - Heading + Form */}
        <div className="contact-main">
          <div className="contact-header">
            <h2>
              Let’s <span>Build</span> Something Exceptional
            </h2>
            <p>Our team is here to help you bring your vision to life.</p>
          </div>

          <div className="contact-form">
            <h4 className="contact-subheading">
              Just One message can make huge changes.
            </h4>
            <form>
              <input type="text" placeholder="Name" />
              <input type="email" placeholder="Email" />
              <textarea rows="4" placeholder="Message"></textarea>
              <button type="submit">Connect →</button>
            </form>
          </div>
        </div>
      </div>

      {/* Teal Divider Line */}
      <div className="contact-line"></div>

      {/* Social Icons Centered */}
      <div className="contact-bottom">
        <div className="social-icons">
          <div className="social-circle">
            <FaLinkedinIn />
          </div>
          <div className="social-circle">
            <FaInstagram />
          </div>
          <div className="social-circle">
            <FaFacebookF />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
