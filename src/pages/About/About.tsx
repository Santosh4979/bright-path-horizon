import React from 'react';
import content from '../../content/content.json';
import './About.css';

const About: React.FC = () => {
  const { title, description, mission, vision, image, values } = content.aboutPage;

  return (
    <div className="about-page" id="about">
      <header className="about-header">
        <h1 className="about-title">{title}</h1>
      </header>
      <section className="about-section">
        <div className="about-image-container">
          <img src={image} alt="About Us" className="about-image" />
        </div>
        <div className="about-content">
          <p className="about-description">{description}</p>
          <h2 className="about-subtitle">Our Mission</h2>
          <p className="about-text">{mission}</p>
          <h2 className="about-subtitle">Our Vision</h2>
          <p className="about-text">{vision}</p>
          <h2 className="about-subtitle">Our Values</h2>
          <ul className="about-value-list">
            {values.map((value, index) => (
              <li key={index} className="about-value-item">
                {value}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default About;
