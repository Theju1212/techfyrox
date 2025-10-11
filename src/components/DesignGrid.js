import React from "react";
import "./styles/DesignGrid.css";

function DesignGrid() {
  return (
    <div className="design-container">
      {/* Left Side Content */}
      <div className="design-left">
        <h2>FinTech MVP for Startup X</h2>
        <p>
          We helped a FinTech startup define, design, and launch a scalable MVP
          in just 6 weeks — enabling early market entry, live user testing, and
          successful seed funding.
        </p>
        <button className="cta-button">How We Did It</button>
      </div>

      {/* Right Side Grid */}
      <div className="main-grid-container">
        {/* Top row */}
        <div className="grid-item item-top-left"></div>
        <div className="grid-item item-top-right"></div>

        {/* Bottom row */}
        <div className="grid-item item-bottom-left">
          <p className="mvp-text">MVP launched in 6 weeks</p>
        </div>
        <div className="grid-item item-bottom-right"></div>
      </div>
    </div>
  );
}

export default DesignGrid;
