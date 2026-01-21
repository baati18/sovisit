import React, { useState, useEffect } from 'react';

export default function Header({ onNavigate, activePage }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState('EN');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'EN' ? 'SO' : 'EN');
  };

  const handleNavClick = (page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <>
      <div className="flag-stripe"></div>
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <nav className="navbar">
          <div className="logo" onClick={() => handleNavClick('home')}>
            <div className="somali-flag"></div>
            <h2>Soomaaliya<span>Tourism</span></h2>
          </div>

          <button
            className="hamburger"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className="fas fa-bars"></i>
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li className="nav-item">
              <button
                className={`nav-link ${activePage === 'home' ? 'active' : ''}`}
                onClick={() => handleNavClick('home')}
              >
                <i className="fas fa-home"></i> Home
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activePage === 'destinations' ? 'active' : ''}`}
                onClick={() => handleNavClick('destinations')}
              >
                <i className="fas fa-map-marked-alt"></i> Destinations
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activePage === 'activities' ? 'active' : ''}`}
                onClick={() => handleNavClick('activities')}
              >
                <i className="fas fa-hiking"></i> Activities
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activePage === 'about' ? 'active' : ''}`}
                onClick={() => handleNavClick('about')}
              >
                <i className="fas fa-info-circle"></i> About
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activePage === 'booking' ? 'active' : ''}`}
                onClick={() => handleNavClick('booking')}
              >
                <i className="fas fa-calendar-check"></i> Booking
              </button>
            </li>

            <div className="language-selector">
              <button className="language-btn" onClick={toggleLanguage}>
                <i className="fas fa-globe"></i>
                {language}
              </button>
            </div>

          
          </ul>
        </nav>
      </header>
    </>
  );
}
