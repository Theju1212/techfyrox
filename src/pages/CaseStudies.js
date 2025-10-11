import React from "react";
import "./styles/CaseStudies.css";
import GetInTouch from "../components/GetInTouch";
import Footer from "../components/Footer";

const CaseStudies = () => {
  return (
    <div className="casestudies-page">
      {/* Hero Section */}
      <section className="casestudies-hero"></section>

      {/* Heading & Context */}
      <section className="casestudies-intro">
        <h1>
          Turning <span className="highlight">Challenges</span> Into Opportunities
        </h1>
        <p>
          At Techfyrox, every project is a partnership. We work closely with our
          clients to understand their challenges, craft innovative solutions,
          and deliver measurable results. Our case studies highlight real-world
          success stories, complete with objectives, processes, and outcomes.
        </p>
      </section>

      {/* Case Studies Stack (one big card per row) */}
      <section className="casestudies-grid">
        <div className="case-card">
          <img src="/assets/images/casestudy1.jpg" alt="Case Study 1" />
        </div>

        <div className="case-card">
          <img src="/assets/images/casestudy2.jpg" alt="Case Study 2" />
        </div>

        <div className="case-card">
          <img src="/assets/images/casestudy3.jpg" alt="Case Study 3" />
        </div>

        <div className="case-card">
          <img src="/assets/images/casestudy4.jpg" alt="Case Study 4" />
        </div>
      </section>

      <GetInTouch />
      <Footer />
    </div>
  );
};

export default CaseStudies;
