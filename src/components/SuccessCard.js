// SuccessCard.js
import React from "react";
import "./styles/SuccessCard.css";

const SuccessCard = () => {
  return (
    <div className="success-cards">
      {/* Left Column */}
      <div className="left-cols">
        <div className="metrics-boxs">
          <ul>
            <li>+25% Conversion Rates</li>
            <li>+45% Page Load Time</li>
            <li>-25% Abandonment Rate</li>
            <li>Faster Content Updates</li>
          </ul>
        </div>
        <div className="phone-img"></div>
      </div>

      {/* Middle Column (images) */}
      <div className="images-cols">
        <div className="top-img"></div>
        <div className="bottom-img"></div>
      </div>

      {/* Right Column */}
      <div className="right-cols">
        <div className="text-col">
          <h3>
            E-commerce Optimization for Global Retail <span>Brand</span>
          </h3>
          <p>
            We redesigned and optimized a global retail brand’s e-commerce
            platform by improving UX, implementing a headless CMS, and boosting
            site performance — resulting in faster load times and higher
            conversion rates.
          </p>
          <button className="success-btns">How We Did It</button>
        </div>
      </div>
    </div>
  );
};

export default SuccessCard;
