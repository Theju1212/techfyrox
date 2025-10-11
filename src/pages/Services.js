import React from "react";
import "./styles/Services.css";
import WorkProcess from "../components/WorkProcess";
import GetInTouch from "../components/GetInTouch";
import Footer from "../components/Footer";

const Services = () => {
  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="hero-content">
          <h1>Welcome to Our Services</h1>
        </div>
      </section>

      {/* Stats Section */}
      <section className="services-stats">
        {[
          { number: "10+", label: "Skilled Experts" },
          { number: "03+", label: "Industries Served" },
          { number: "2+", label: "Years of Innovation" },
          { number: "03+", label: "Successful Projects" },
        ].map((stat, index) => (
          <div className="stat-box" key={index}>
            <h2>{stat.number}</h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Hero Text Section */}
      <section className="services-hero-text">
        <h1>
          Comprehensive <span>IT Solutions</span>, Tailored for Your Needs
        </h1>
        <p>
          From infrastructure management to cutting-edge software and AI
          solutions — Techfyrox delivers end-to-end technology services that
          help businesses innovate, scale, and stay secure.
        </p>
      </section>

      {/* Services Grid */}
      <section className="services-grid">
        {[
          {
            img: "/assets/images/laptop.jpg",
            title: "Product Strategy & Consulting",
            desc: "Turn your ideas into successful products with strategic planning, technical guidance, and market validation.",
            points: [
              "Market-Driven Approach",
              "Agile Discovery Workshops",
              "Business Model Advisory",
              "MVP Planning & Roadmapping",
              "Technical Consulting",
              "Data-Driven Insights",
            ],
          },
          {
            img: "/assets/images/desktop.jpg",
            title: "UI/UX Design",
            desc: "Design interfaces that are beautiful, usable, and aligned with your brand identity.",
            points: [
              "User-Centered Research",
              "Aesthetic Excellence",
              "Brand Integration",
              "Usability Testing",
              "Responsive Design",
            ],
          },
          {
            img: "/assets/images/coding.jpg",
            title: "Custom Software Development",
            desc: "Build scalable, secure, and high-performing software for your business needs.",
            points: [
              "Scalable Infrastructure",
              "Domain Expertise",
              "QA & Testing Lifecycle",
              "Security Best Practices",
              "Maintenance & Support",
            ],
          },
          {
            img: "/assets/images/webdevelopment.jpg",
            title: "Web Development",
            desc: "Build responsive, scalable, and secure web platforms to power your digital growth.",
            points: [
              "Full-Stack Development",
              "Analytics Integration",
              "Cross-Browser Compatibility",
              "SEO & Security Optimization",
            ],
          },
          {
            img: "/assets/images/andriod.jpg",
            title: "Mobile App Development",
            desc: "Deliver sleek, high-performing mobile apps with seamless UX across all platforms.",
            points: [
              "Native & Cross-Platform",
              "Backend Integration",
              "Performance Optimization",
              "App Testing & Launch Support",
            ],
          },
          {
            img: "/assets/images/machine.jpg",
            title: "Cloud & DevOps",
            desc: "Modernize your infrastructure with scalable, automated, and secure cloud-native solutions.",
            points: [
              "Multi-Cloud Expertise",
              "Infrastructure as Code",
              "Security & Compliance",
              "Performance Monitoring",
            ],
          },
        ].map((service, i) => (
          <div className="service-card" key={i}>
            <div className="image-container">
              <img src={service.img} alt={service.title} />
            </div>
            <div className="card-content">
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <ul>
                {service.points.map((point, j) => (
                  <li key={j}>
                    <span className="tick-circle">✔</span> {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <WorkProcess />
      <GetInTouch />
      <Footer />
    </div>
  );
};

export default Services;
