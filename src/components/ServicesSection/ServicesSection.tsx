import React from 'react';
import content from '../../content/content.json';
import './ServicesSection.css';

const ServicesSection: React.FC = () => {
  const services = content.servicesPage;

  return (
    <section className="services" id="services">
      <h2>Our Services</h2>
      <div className="services-list">
        {services.map((service, index) => (
          <div className="service-item" key={index}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
