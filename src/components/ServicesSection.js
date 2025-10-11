import React from 'react';
import './styles/ServicesSection.css';

const services = [
  {
    title: 'Product Strategy & Consulting',
    description: 'We help you design and build a useful product with strategic foresight, technical excellence, and market validation.',
    features: [
      'Market-Driven Approach',
      'MVP Planning & Roadmapping',
      'Agile Discovery Workshops',
      'Technical Consulting',
      'Business Model Advisory',
      'Data-Driven Insights',
    ],
    image: '/assets/images/laptop.jpg',
    isImageRight: true,
  },
  {
    title: 'UI/UX Design',
    description: 'Design interfaces that are beautiful, usable, and aligned with your business strategy.',
    features: [
      'User-Centered Research',
      'Brand Integration',
      'Responsive Design',
      'Aesthetic Excellence',
      'Usability Testing',
    ],
    image: '/assets/images/desktop.jpg',
    isImageRight: false,
  },
  {
    title: 'Custom Software Development',
    description: 'Responsive, high-performance web applications built for modern digital experiences.',
    features: [
      'Scalable Infrastructure',
      'Full-Cycle Services',
      'Developer Expert Hub',
      'Cross-browser Compatibility',
      'Ongoing Optimization & Support',
      'Advanced Technology Practices',
    ],
    image: '/assets/images/coding.jpg',
    isImageRight: true,
  },
  {
    title: 'Web Development',
    description: 'Responsive, high-performance web applications built for modern digital experiences.',
    features: [
      'Frontend & Backend Expertise',
      'Security Built-in',
      'Analytics Integration',
      'Cross-Browser Compatibility',
    ],
    image: '/assets/images/webdevelopment.jpg',
    isImageRight: false,
  },
  {
    title: 'Mobile App Development',
    description: 'Deliver slick, high-performing apps on iOS and Android with a focus on UI, UX, and technical strategy.',
    features: [
      'iOS & Android Native Expertise',
      'Cross-platform Mobile UI',
      'Third-Party Integration',
      'Scalable Codebase',
      'App Store Optimization',
      'App Testing & Debugging',
      'Performance Optimization',
    ],
    image: '/assets/images/andriod.jpg',
    isImageRight: true,
  },
  {
    title: 'Cloud & DevOps',
    description: 'Robust, secure, and scalable solutions with scalable, automated, and secure Cloud-native solutions.',
    features: [
      'Multi-Cloud Expertise',
      'Infrastructure as Code',
      'Backup & Disaster Recovery',
      'Cost Optimization',
      'Compliance & Security',
      'Performance Monitoring',
    ],
    image: '/assets/images/machine.jpg',
    isImageRight: false,
  },
];

const ServicesSection = () => {
  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">
          Our Core <span className="highlight-text">Services</span>
        </h2>
        <p className="section-subtitle">
          We deliver agile, scalable solutions that help businesses innovate and grow. Our cross-functional teams bring deep expertise to every stage of your digital journey.
        </p>

        <div className="main-services-container">
          {/* Left Column */}
          <div className="left-column">
            <div className="service-card-full">
              <h3 className="service-title-full">
                Fuel Your Next Big Idea with Techfyrox
              </h3>
              <p className="service-description-full">
                We help businesses turn ideas into scalable digital solutions — powered by deep tech expertise, strategic thinking, and a passion for innovation.
              </p>
              <button className="contact-button">
                Contact Us →
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="right-column">
            {services.map((service, index) => (
              <div
                key={index}
                className={`service-card-wrapper ${index % 2 !== 0 ? 'sky-blue-card' : ''}`}
              >
                <div className={`service-card ${service.isImageRight ? 'image-right' : 'image-left'}`}>
                  <div className="card-content">
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-description">{service.description}</p>
                    <div className="service-features-grid">
                      <ul className="service-features">
                        {service.features.slice(0, Math.ceil(service.features.length / 2)).map((feature, i) => (
                          <li key={i}>{feature}</li>
                        ))}
                      </ul>
                      <ul className="service-features">
                        {service.features.slice(Math.ceil(service.features.length / 2)).map((feature, i) => (
                          <li key={i}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="card-image-container">
                    <img src={service.image} alt={service.title} className="card-image" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
