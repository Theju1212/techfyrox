import React from "react";
import "./styles/About.css";
import VisionMission from "../components/VisionMission";
import CoreValues from "../components/CoreValues";
import GetInTouch from "../components/GetInTouch";
import IndustriesWeServe from "../components/IndustriesWeServe";
import WhyChooseUs from "../components/WhyChooseUs";
import MeetTheTeam from "../components/MeetTheTeam";
import Trusted from "../components/Trusted";
import Footer from "../components/Footer";

const AboutUs = () => {
  return (
    <div className="aboutus-page">
      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-content">
          <h1>
            Empowering Digital Transformation with <br />
            <span>Scalable IT Solutions</span>
          </h1>
          <p>
            We build innovative software, secure systems, and cloud-native apps
            to help businesses grow faster and smarter.
          </p>
          <div className="about-image"></div>
        </div>

        {/* SINGLE Watermark */}
        <h1 className="hero-watermark">TECHFYROX</h1>
      </section>

      {/* WHO WE ARE SECTION */}
      <section className="who-we-are">
        <div className="who-container">
          <h2>
            Who <span>We Are</span>
          </h2>
          <p>
            Techfyrox is a cutting-edge IT solutions company based in India,
            delivering customized software, cloud, cybersecurity, and
            data-driven services.
          </p>
          <p>
            Our mission is to empower startups and enterprises with scalable,
            secure, and innovative technology that drives growth and
            transformation. With over 2 years of expertise and a passionate team
            of 30+ professionals, we’re helping businesses reimagine their
            digital presence.
          </p>
        </div>
      </section>

      {/* OTHER COMPONENTS */}
      <VisionMission />
      <CoreValues />
      <GetInTouch />
      <IndustriesWeServe />
      <WhyChooseUs />
      <MeetTheTeam />
      <Trusted />

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default AboutUs;
