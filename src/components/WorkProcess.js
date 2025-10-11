import React from "react";
import "./styles/WorkProcess.css";
import { FaBullhorn, FaDraftingCompass, FaCubes, FaRocket } from "react-icons/fa";

const steps = [
  {
    icon: <FaBullhorn />,
    number: "01",
    title: "Understanding Your Needs",
    text: "We start by listening — understanding your goals, challenges, and requirements to craft the right strategy.",
  },
  {
    icon: <FaDraftingCompass />,
    number: "02",
    title: "Crafting the Blueprint",
    text: "Our team maps out a tailored solution, designs the user experience, and plans the technology stack.",
  },
  {
    icon: <FaCubes />,
    number: "03",
    title: "Turning Ideas Into Reality",
    text: "We build, test, and integrate your solution with precision, ensuring quality and scalability.",
  },
  {
    icon: <FaRocket />,
    number: "04",
    title: "Launch and Beyond",
    text: "We deploy your solution and provide continuous support, maintenance, and optimization.",
  },
];

const whyItems = [
  { 
    title: "Full-Spectrum Expertise", 
    text: "From development to security, cloud, and AI — all under one roof." 
  },
  { 
    title: "Tailored Solutions", 
    text: "Every service is customized to meet your unique business goals." 
  },
  { 
    title: "24/7 Dedicated Support", 
    text: "Reliable technical assistance to ensure uninterrupted operations." 
  },
  { 
    title: "Scalable & Secure Technology", 
    text: "We design systems that grow with your business while keeping your data safe." 
  },
  { 
    title: "Affordable Excellence", 
    text: "Enterprise-grade quality at competitive pricing." 
  },
  { 
    title: "Proven Track Record", 
    text: "03+ successful projects delivered across 3+ industries." 
  },
];

export default function WorkProcess() {
  return (
    <div className="proven-page">
      {/* Proven Work Process */}
      <section className="proven-process-section">
        <h2 className="proven-process-title">
          Our <span>Proven</span> Work Process
        </h2>
        <p className="proven-process-desc">
          A simple, transparent, and efficient process to bring your vision to life.
        </p>

        <div className="process-steps">
          {steps.map((s, i) => (
            <div className="process-step" key={i}>
              <div className="icon-wrap">
                <div className="icon-circle" aria-hidden>
                  {s.icon}
                </div>
                <div className="step-badge">{s.number}</div>
              </div>

              <h3 className="step-title">{s.title}</h3>
              <p className="step-text">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Work With Us (vertical alternating timeline) */}
      <section className="why-work-section">
        <h2 className="why-work-title">
          Why <span>Work</span> With Us
        </h2>
        <p className="why-work-desc">
          We combine innovation, expertise, and a client-first approach to deliver solutions that truly make an impact.
        </p>

        <div className="vertical-timeline">
          {whyItems.map((item, idx) => (
            <div className={`timeline-row ${idx % 2 === 0 ? "left" : "right"}`} key={idx}>
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <div className="timeline-dot" aria-hidden></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}