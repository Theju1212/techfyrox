import React from "react";
import "./styles/IndustriesWeServe.css";
import {
  FaShoppingBag,
  FaHeartbeat,
  FaTruckMoving,
  FaBuilding,
  FaRocket,
  FaBriefcase,
  FaGraduationCap,
  FaChartLine,
} from "react-icons/fa";

const IndustriesWeServe = () => {
  return (
    <section className="industries-section">
      <div className="industries-container">
        {/* LEFT IMAGE */}
        <div className="industries-image">
          <div className="industries-image-bg"></div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="industries-content">
          <h2>
            Industries We <span>Serve</span>
          </h2>
          <p>
            Techfyrox delivers tailored IT solutions to a wide spectrum of
            industries. Whether you’re a startup or an enterprise, we understand
            your domain and bring industry-specific tech to the table.
          </p>

          <div className="industries-list">
            <ul>
              <li>
                <FaShoppingBag className="icon ecommerce" />
                E-commerce & Retail
              </li>
              <li>
                <FaChartLine className="icon fintech" />
                FinTech Applications
              </li>
              <li>
                <FaGraduationCap className="icon edtech" />
                Education & EdTech
              </li>
              <li>
                <FaHeartbeat className="icon healthtech" />
                HealthTech
              </li>
            </ul>

            <ul>
              <li>
                <FaRocket className="icon startups" />
                Startups
              </li>
              <li>
                <FaBuilding className="icon smbusiness" />
                Small & Medium Businesses
              </li>
              <li>
                <FaBriefcase className="icon enterprise" />
                Enterprise Solutions
              </li>
              <li>
                <FaTruckMoving className="icon logistics" />
                Logistics & Supply Chain
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesWeServe;
