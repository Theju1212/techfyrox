import React from "react";
import "./styles/MeetTheTeam.css";
import { FaLinkedin } from "react-icons/fa";

const MeetTheTeam = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Rajeev Ranjan",
      role: "CEO & Founder",
      image: "/pictures/images/nrks.png",
      linkedin: "#",
    },
    {
      id: 2,
      name: "Rajeev Ranjan",
      role: "CEO & Founder",
      image: "/pictures/images/nrks.png",
      linkedin: "#",
    },
    {
      id: 3,
      name: "Rajeev Ranjan",
      role: "CEO & Founder",
      image: "/pictures/images/nrks.png",
      linkedin: "#",
    },
  ];

  return (
    <section className="meet-the-team">
      <div className="team-header">
        <h2>
          Meet the <span>Team</span>
        </h2>
        <p>
          Behind every line of code and strategy at Techfyrox is a passionate,
          talented team of tech enthusiasts, designers, and innovators committed
          to making a difference.
        </p>
      </div>

      <div className="team-grid">
        {teamMembers.map((member) => (
          <div key={member.id} className="team-card">
            <img src={member.image} alt={member.name} />
            <div className="team-info">
              <div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="linkedin-icon"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MeetTheTeam;
