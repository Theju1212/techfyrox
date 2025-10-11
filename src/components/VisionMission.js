import React from "react";
import "./styles/VisionMission.css";

const VisionMission = () => {
  return (
    <div className="visionmission-page">
      {/* OUR VISION SECTION */}
      <section className="vision-section">
        <h2>
          Our <span>Vision</span>
        </h2>
        <p className="vision-text">
          We envision a future where technology seamlessly empowers every
          business to innovate, scale, and lead in their industry. At Techfyrox,
          we strive to be a driving force in that transformation.
        </p>

        <div className="vision-content">
          <div className="vision-box placeholder">
            <div className="placeholder-box">
              Image/Illustration Placeholder
            </div>
          </div>

          <div className="vision-points">
            <ul>
              <li><strong>Be a Trusted Global Tech Partner</strong></li>
              <li><strong>Lead with Innovation & Agility</strong></li>
              <li><strong>Transform Digital Potential into Success</strong></li>
            </ul>
          </div>

          <div className="vision-box placeholder">
            <div className="placeholder-box">
              Image/Illustration Placeholder
            </div>
          </div>
        </div>
      </section>

      {/* OUR MISSION SECTION - FIXED ALIGNMENT */}
      <section className="mission-section">
        <h2>
          Our <span>Mission</span>
        </h2>
        <p className="mission-text">
          At Techfyrox, our mission is to empower businesses by crafting
          intelligent, future-ready IT solutions that simplify operations, drive
          growth, and ensure digital security.
        </p>

        <div className="mission-features">
          <div className="feature">
            <h1 className="feature-number">01</h1>
            <div className="feature-content">
              <h3>Tailored Innovation</h3>
              <p>
                We create customized software and IT services that solve
                real-world problems with precision and creativity.
              </p>
            </div>
          </div>

          <div className="feature">
            <h1 className="feature-number">02</h1>
            <div className="feature-content">
              <h3>Scalable & Secure Technology</h3>
              <p>
                We build platforms that not only grow with your business but
                also protect it through advanced security practices.
              </p>
            </div>
          </div>

          <div className="feature">
            <h1 className="feature-number">03</h1>
            <div className="feature-content">
              <h3>Client-First Approach</h3>
              <p>
                We believe in long-term partnerships, transparent collaboration,
                and delivering consistent value to every client.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VisionMission;