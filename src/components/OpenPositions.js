import React, { useState } from "react";
import "./styles/OpenPositions.css";
import { ChevronDown, Linkedin, Facebook, Instagram } from "lucide-react";

const positionsData = [
  {
    title: "UI UX Designer",
    experience: "1+ Years",
    mode: "Remote",
    type: "Full Time",
    question: "What are the key responsibilities of a UI/UX Designer?",
    answer:
      "A UI/UX Designer focuses on user-centered design, creating intuitive interfaces, conducting usability tests, and collaborating with developers to ensure design consistency across platforms."
  },
  {
    title: "UI UX Designer",
    experience: "1+ Years",
    mode: "Remote",
    type: "Full Time",
    question: "What tools are commonly used in UI/UX design?",
    answer:
      "Popular tools include Figma, Adobe XD, Sketch, InVision, and usability testing tools like Maze and Hotjar."
  },
  {
    title: "UI UX Designer",
    experience: "1+ Years",
    mode: "Remote",
    type: "Full Time",
    question: "What makes a great user experience?",
    answer:
      "A great UX is simple, intuitive, accessible, visually appealing, and focused on solving the user’s problems efficiently."
  },
  {
    title: "UI UX Designer",
    experience: "1+ Years",
    mode: "Remote",
    type: "Full Time",
    question: "How do designers ensure accessibility in designs?",
    answer:
      "Designers follow WCAG guidelines, use sufficient color contrast, add alt text for images, and design for keyboard navigation."
  },
  {
    title: "UI UX Designer",
    experience: "1+ Years",
    mode: "Remote",
    type: "Full Time",
    question: "How do you handle design feedback?",
    answer:
      "Constructive feedback is analyzed, validated with data or user testing, and implemented iteratively to refine the design."
  },
  {
    title: "UI UX Designer",
    experience: "1+ Years",
    mode: "Remote",
    type: "Full Time",
    question: "What’s the difference between UX and UI design?",
    answer:
      "UX design focuses on user journey and experience, while UI design focuses on the visual interface and interaction."
  },
  {
    title: "UI UX Designer",
    experience: "1+ Years",
    mode: "Remote",
    type: "Full Time",
    question: "Why is prototyping important?",
    answer:
      "Prototyping helps visualize concepts, validate usability early, and gather feedback before full-scale development."
  }
];

const OpenPositions = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleDropdown = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="open-positions-container">
      {/* Left Side: Open Positions List */}
      <div className="positions-left">
        <h2>
          Open <span>Positions</span>
        </h2>
        <p className="subtitle">
          Choose your job that meets your passion.
        </p>
        
        <div className="positions-list">
          {positionsData.map((pos, index) => (
            <div className={`position-card ${openIndex === index ? "open" : ""}`} key={index}>
              <div className="position-title" onClick={() => toggleDropdown(index)}>
                <div>
                  <h3>{pos.title}</h3>
                  <p className="position-info">
                    • {pos.experience} &nbsp; • {pos.mode} &nbsp; • {pos.type}
                  </p>
                </div>
                <ChevronDown className={`chevron ${openIndex === index ? "rotate" : ""}`} />
              </div>

              <div className="dropdown-content">
                <div className="dropdown-inner">
                  <h4>{pos.question}</h4>
                  <p>{pos.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side: Info and Reach Us Card */}
      <div className="positions-right">
        <p className="intro-text-block">
          We’re always looking for talented, driven individuals to join our team. 
          Explore our current openings and find a role where your skills and passion can make a difference.
        </p>
        <div className="reach-us-card">
          <h2>Reach Us</h2>
          <p>We’re here to answer your questions and discuss your next project.</p>
          {/* No import – image handled in CSS */}
          <div className="contact-img"></div>
          <h4>Mail Us</h4>
          <p className="email">Contact@techfyrox.com</p>
          <div className="social-icons">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={20} strokeWidth={1.5}/>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <Facebook size={20} strokeWidth={1.5}/>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram size={20} strokeWidth={1.5}/>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpenPositions;
