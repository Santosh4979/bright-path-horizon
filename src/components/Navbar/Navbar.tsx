import React from 'react';
import content from '../../content/content.json';
import logo from '../../assets/BPHEEElogo.png';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { links } = content.navbar;

  return (
    <header className="navbar">
      <div className="navbar__logo"><img height={150} width={200} src={logo} alt="Logo" />
      </div>
      <nav className="navbar__menu">
        {links.map((link, index) => (
          <a key={index} href={link.href} className="navbar__link">
            {link.label}
          </a>
        ))}
      </nav>
      <button className="navbar__button">Get Started</button>
    </header>
  );
};

export default Navbar;
