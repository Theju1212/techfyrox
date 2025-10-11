import React from "react";
import "./styles/WhyChooseUs.css";

const WhyChooseUs = () => {
  const items = [
    {
      id: "01",
      title: "Customized Solutions",
      desc: "We craft tailored IT strategies aligned with your business goals.",
    },
    {
      id: "02",
      title: "Full-Spectrum Services",
      desc: "From software and cloud to cybersecurity and data — all under one roof.",
    },
    {
      id: "03",
      title: "Scalable & Future-Proof Technology",
      desc: "Our solutions are built to grow with your business.",
    },
    {
      id: "04",
      title: "24/7 Customer Support",
      desc: "Reliable, real-time support for smooth operations.",
    },
    {
      id: "05",
      title: "Affordable Pricing with High Value",
      desc: "We deliver enterprise-grade services at startup-friendly prices.",
    },
    {
      id: "06",
      title: "Experienced Team",
      desc: "30+ tech experts with proven domain knowledge and passion.",
    },
  ];

  return (
    <section className="whychoose-section">
      <div className="whychoose-container">
        <h4 className="whychoose-subtitle">SOME REASONS</h4>
        <h2 className="whychoose-title">
          Why to <span>Choose</span> Us?
        </h2>
        <p className="whychoose-desc">
          We’re not just another IT company — we’re your long-term tech partner,
          committed to building solutions that scale, secure, and succeed.
        </p>

        <div className="whychoose-grid">
          {items.map((item) => (
            <div key={item.id} className="whychoose-item">
              <h3>
                <span>{item.id}</span>
                <div className="title-line"></div>
                {item.title}
              </h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
