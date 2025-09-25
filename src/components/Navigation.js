import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isSignUpMode, setIsSignUpMode] = useState(false);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleAuthModal = () => {
    setShowAuthModal(!showAuthModal);
  };

  const toggleAuthMode = () => {
    setIsSignUpMode(!isSignUpMode);
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would handle authentication
    setIsLoggedIn(true);
    setShowAuthModal(false);
    alert(`Successfully ${isSignUpMode ? 'signed up' : 'signed in'}!`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    alert('Successfully logged out!');
  };

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">ClothingStore</Link>
        <nav className="nav-menu">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Shop</Link></li>
            <li><button onClick={() => scrollToSection('features')} className="nav-link">Features</button></li>
            <li><Link to="/cart">Cart</Link></li>
            <li className="auth-buttons">
              {isLoggedIn ? (
                <>
                  <span className="user-welcome">Welcome, User!</span>
                  <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
                </>
              ) : (
                <button onClick={toggleAuthModal} className="btn">Sign In</button>
              )}
            </li>
          </ul>
        </nav>
      </div>

      {/* Authentication Modal */}
      {showAuthModal && (
        <div className="auth-modal">
          <div className="auth-modal-content">
            <span className="close-modal" onClick={toggleAuthModal}>&times;</span>
            <h2>{isSignUpMode ? 'Sign Up' : 'Sign In'}</h2>
            <form onSubmit={handleAuthSubmit}>
              {isSignUpMode && (
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" required />
                </div>
              )}
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input type="password" id="password" required />
              </div>
              {isSignUpMode && (
                <div className="form-group">
                  <label htmlFor="confirm-password">Confirm Password</label>
                  <input type="password" id="confirm-password" required />
                </div>
              )}
              <button type="submit" className="btn">
                {isSignUpMode ? 'Sign Up' : 'Sign In'}
              </button>
            </form>
            <p className="auth-toggle">
              {isSignUpMode
                ? 'Already have an account? '
                : "Don't have an account? "}
              <button onClick={toggleAuthMode} className="link-button">
                {isSignUpMode ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;