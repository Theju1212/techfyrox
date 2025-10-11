import React from "react";
import styles from "./styles/CoreValues.module.css";

const valuesData = [
  { type: "teal", title: "Innovation-Driven", description: "We embrace change and continuously explore new technologies..." },
  { type: "teal", title: "Integrity & Transparency", description: "We build honest, trust-based relationships with clients..." },
  { type: "teal", title: "Customer-Centricity", description: "Client success is our top priority. We listen, adapt..." },
  { type: "orange", title: "Collaboration & Respect", description: "We grow together — through teamwork, empathy..." },
  { type: "orange", title: "Excellence in Execution", description: "We focus on quality, performance, and precision..." },
  { type: "orange", title: "Continuous Learning", description: "We believe in learning, evolving, and improving..." },
];

const slugify = (text) =>
  text.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-").replace(/[^\w-]+/g, "");

const CoreValues = () => {
  return (
    <section className={styles.coreValuesContainer}>
      <div className={styles.valuesHeader}>
        <h2>
          Our Core <span className={styles.highlight}>Values</span>
        </h2>
        <p>
          At Techfyrox, our values guide every solution we build and every relationship we nurture.
          They define how we think, create, and grow — together.
        </p>
      </div>

      <div className={styles.valuesLayout}>
        {valuesData.map((value, index) => (
          <div
            key={index}
            className={`${styles.valueCardWrapper} ${styles[slugify(value.title)]}`}
          >
            <div className={`${styles.valueCard} ${styles[value.type]}`}>
              <div className={styles.cardContent}>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CoreValues;
