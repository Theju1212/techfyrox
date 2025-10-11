import React from "react";
import "./styles/Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <h1>
          Shaping Tomorrow’s Success with <br /> Smart, Scalable Solutions
        </h1>
        <p>
          We craft innovative digital solutions that empower businesses to
          adapt, grow, and lead in a dynamic world.
        </p>
        <button className="hero-btn">Schedule a Consultation</button>
      </div>
    </section>
  );
}

export default Hero;
