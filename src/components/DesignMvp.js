import React from "react";
import "./styles/DesignMvp.css";

function DesignMvp() {
  return (
    <div className="designmvp-container">
      {/* Left Side Content */}
      <div className="designmvp-left">
        <h2>FinTech MVP for Startup X</h2>
        <p>
          We helped a FinTech startup define, design, and launch a scalable MVP
          in just 6 weeks — enabling early market entry, live user testing, and
          successful seed funding.
        </p>
        <button className="designmvp-button">How We Did It</button>
      </div>

      {/* Right Side Grid */}
      <div className="designmvp-grid-container">
        <div className="designmvp-item designmvp-bottom-right"></div>
        <div className="designmvp-item designmvp-bottom-left">
          <p className="designmvp-text">MVP launched in 6 weeks</p>
        </div>
        <div className="designmvp-item designmvp-top-left"></div>
        <div className="designmvp-item designmvp-top-right"></div>
      </div>
    </div>
  );
}

export default DesignMvp;
