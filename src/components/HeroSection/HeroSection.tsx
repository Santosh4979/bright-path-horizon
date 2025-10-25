import React from 'react';
import content from '../../content/content.json';
import './HeroSection.css';

const HeroSection: React.FC = () => {
  const { title, description, buttonText } = content.heroSection;

  return (
    <section className="hero">
      <h1>{title}</h1>
      <p>{description}</p>
      <button className="btn">{buttonText}</button>
    </section>
  );
};

export default HeroSection;
