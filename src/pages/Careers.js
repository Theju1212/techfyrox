import React, { useState } from "react";
import OpenPositions from "../components/OpenPositions";
import GetInTouch from "../components/GetInTouch";
import "./styles/Careers.css";
import {
  FaChartLine,
  FaRocket,
  FaUsers,
  FaGlobe,
  FaAward,
} from "react-icons/fa";

const Careers = () => {
  return (
    <div className="careers-page">
      {/* Hero Section */}
      <section className="careers-hero">
        <div className="hero-overlay">
          <h1>
            Shaping Tomorrow’s Success with <br /> Smart, Scalable Solutions
          </h1>
          <p>
            We craft innovative digital solutions that empower businesses to
            adapt, grow, and lead in a dynamic world.
          </p>
          <button className="btn-primary">Schedule a Consultation</button>
        </div>
      </section>

      {/* Join Section */}
      <section className="join-section">
        <h2>
          Join the Future of Technology at <span>Techfyrox</span>
        </h2>
        <p>
          Be part of a passionate team creating innovative, scalable, and secure
          solutions for clients worldwide.
        </p>
        <button className="btn-orange">View Open Positions →</button>
      </section>

      {/* Why Work Section */}
      <section className="why-work-section">
        <h2>
          Why <span>Work</span> at Techfyrox?
        </h2>
        <p className="why-desc">
          At Techfyrox, we believe that great technology starts with great
          people. Our culture is built on collaboration, continuous learning,
          and innovation. We empower our team to explore new ideas, challenge
          boundaries, and grow both professionally and personally — all while
          working on impactful projects that shape the future of technology.
        </p>

        <div className="why-work-grid">
          <div className="why-card">
            <FaChartLine className="why-icon" />
            <h3>Growth & Learning</h3>
            <p>
              We invest in your growth through training programs, workshops,
              and hands-on project experience.
            </p>
          </div>

          <div className="why-card">
            <FaRocket className="why-icon" />
            <h3>Driven Environment</h3>
            <p>
              We encourage creativity and experimentation that drive real-world
              impact.
            </p>
          </div>

          <div className="why-card">
            <FaUsers className="why-icon" />
            <h3>Flexible Work Culture</h3>
            <p>
              Enjoy flexibility in how and where you work, with a focus on
              productivity and well-being.
            </p>
          </div>

          <div className="why-card">
            <FaGlobe className="why-icon" />
            <h3>Global Project Exposure</h3>
            <p>
              Collaborate with clients and teams across industries and
              geographies, expanding your skills and perspectives.
            </p>
          </div>

          <div className="why-card">
            <FaAward className="why-icon" />
            <h3>Employee Recognition</h3>
            <p>
              We acknowledge hard work with rewards, bonuses, and career
              advancement opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Open Positions + Contact */}
      <OpenPositions />
      <GetInTouch />
    </div>
  );
};

export default Careers;
