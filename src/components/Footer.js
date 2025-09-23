import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h3>About Us</h3>
          <p>We are a clothing store dedicated to providing high-quality fashion at affordable prices.</p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/">Products</a></li>
            <li><a href="/">About</a></li>
            <li><a href="/">Contact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Customer Service</h3>
          <ul>
            <li><a href="/">FAQ</a></li>
            <li><a href="/">Shipping Policy</a></li>
            <li><a href="/">Returns & Exchanges</a></li>
            <li><a href="/">Privacy Policy</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact Us</h3>
          <ul>
            <li>Email: info@clothingstore.com</li>
            <li>Phone: (123) 456-7890</li>
            <li>Address: 123 Fashion St, Style City</li>
          </ul>
        </div>
      </div>
      <div className="container">
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} ClothingStore. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;