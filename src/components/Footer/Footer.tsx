import React from 'react';
import content from '../../content/content.json';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer__socials">
        <a href="#" className="footer__socials__link">Facebook</a>
        <a href="#" className="footer__socials__link">Twitter</a>
        <a href="#" className="footer__socials__link">LinkedIn</a>
      </div>
      <div className="footer__text">
        &copy; {new Date().getFullYear()} Bright Path Horizon. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
