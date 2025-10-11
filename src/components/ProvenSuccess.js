import React, { useState } from "react";
import "./styles/ProvenSuccess.css";
import DesignMvp from "./DesignMvp";
import SuccessCard from "./SuccessCard";
import DesignGrid from "./DesignGrid";

const ProvenSuccess = () => {
  const components = [
    <div className="success-card" key="custom-success">
      <div className="card-left">
        <div className="image-grid">
          <div className="col">
            <div className="img-wrapper mockup"></div>
            <div className="img-wrapper addtocart"></div>
          </div>

          <div className="col">
            <div className="metrics-box">
              <ul>
                <li>+25% Conversion Rates</li>
                <li>+45% Page Load Time</li>
                <li>-25% Abandonment Rate</li>
                <li>Faster Content Updates</li>
              </ul>
            </div>
            <div className="img-wrapper phoneapp"></div>
          </div>
        </div>
      </div>

      <div className="card-right">
        <h3>
          E-commerce Optimization for Global Retail{" "}
          <span className="highlight">Brand</span>
        </h3>
        <p>
          We redesigned and optimized a global retail brand’s e-commerce
          platform by improving UX, implementing a headless CMS, and boosting
          site performance — resulting in faster load times and higher
          conversion rates.
        </p>
        <button className="btn-primary">How We Did It</button>
      </div>
    </div>,

    <DesignMvp key="design-mvp" />,
    <SuccessCard key="success-card" />,
    <DesignGrid key="design-grid" />,
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + components.length) % components.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % components.length);
  };

  return (
    <section className="proven-success">
      <div className="container">
        <h2 className="section-title">
          Proven <span>Success</span> Across Projects
        </h2>
        <p className="section-subtitle">
          Explore how Techfyrox has helped startups, enterprises, and agencies
          overcome challenges, streamline operations, and launch powerful
          digital products that drive measurable growth.
        </p>

        <div className="carousel-wrapper">
          <button className="arrow left-arrow" onClick={handlePrev}>
            &#10094;
          </button>

          <div className="carousel-content">{components[currentIndex]}</div>

          <button className="arrow right-arrow" onClick={handleNext}>
            &#10095;
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProvenSuccess;
