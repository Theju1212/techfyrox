// import React, { useState } from "react";
// import "./styles/Visionaries.css";

// function Visionaries() {
//   const [activeCard, setActiveCard] = useState(null);

//   const cards = [
//     {
//       id: 1,
//       title: "Startups",
//       desc: "We empower startups to bring their ideas to life with flexible, cost-effective development and strategic guidance.",
//     },
//     {
//       id: 2,
//       title: "Enterprises",
//       desc: "We help enterprises streamline operations, enhance customer experiences, and future-proof systems.",
//     },
//     {
//       id: 3,
//       title: "Agencies",
//       desc: "We act as your extended tech arm, delivering white-label or integrated solutions tailored to your clients.",
//     },
//   ];

//   return (
//     <section className="visionaries">
//       {/* Orange line */}
//       <div className="vision-top-line"></div>

//       <div className="vision-content">
//         {/* Left side */}
//         <div className="vision-left">
//           <h2>
//             We Work <span>With</span> Visionaries at Every Level
//           </h2>
//           <p>
//             We collaborate with forward-thinking startups, established
//             enterprises, and growing agencies to deliver impactful, scalable
//             tech solutions that align with their goals.
//           </p>

//           <div className="vision-grid">
//             {cards.map((card) => (
//               <div
//                 key={card.id}
//                 className={`vision-card ${
//                   activeCard === card.id ? "active" : ""
//                 }`}
//                 onClick={() => setActiveCard(card.id)}
//               >
//                 <h3>{card.title}</h3>
//                 <p>{card.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Right side */}
//         <div className="vision-right">
//           <img src="/assets/images/vision1.png" alt="Business Consultant" />
//           {/* <div className="tag tag1">MVP Development</div>
//           <div className="tag tag2">Product Discovery</div>
//           <div className="tag tag3">
//             Product Development <br /> CTO as a Service
//           </div>, */}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Visionaries;


import React, { useState } from "react";
import "./styles/Visionaries.css";

function Visionaries() {
  const [activeCard, setActiveCard] = useState(null);

  const cards = [
    {
      id: 1,
      title: "Startups",
      desc: "We empower startups to bring their ideas to life with flexible, cost-effective development and strategic guidance.",
    },
    {
      id: 2,
      title: "Enterprises",
      desc: "We help enterprises streamline operations, enhance customer experiences, and future-proof systems.",
    },
    {
      id: 3,
      title: "Agencies",
      desc: "We act as your extended tech arm, delivering white-label or integrated solutions tailored to your clients.",
    },
  ];

  return (
    <section className="visionaries">
      {/* Top gradient line */}
      <div className="vision-top-line"></div>

      <div className="vision-content">
        {/* Left side - unchanged */}
        <div className="vision-left">
          <h2>
            We Work <span>With</span> Visionaries at Every Level
          </h2>
          <p>
            We collaborate with forward-thinking startups, established
            enterprises, and growing agencies to deliver impactful, scalable
            tech solutions that align with their goals.
          </p>

          <div className="vision-grid">
            {cards.map((card) => (
              <div
                key={card.id}
                className={`vision-card ${
                  activeCard === card.id ? "active" : ""
                }`}
                onClick={() => setActiveCard(card.id)}
              >
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right side - image and floating boxes */}
        <div className="vision-right">
          <div className="vision-image-wrapper">
            <img
              src="/assets/images/vision2.jpg"
              alt="Business Consultant"
              className="vision-image"
            />
            <div className="tag tag1">MVP Development</div>
            <div className="tag tag2">Product Discovery</div>
            <div className="tag tag3">
              Product Development <br /> CTO as a Service
            </div>
          <div className="vision-line"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Visionaries;
