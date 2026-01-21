import React, { useState } from 'react';
import { api } from '../api';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState(null);

  const handleNewsletterSubmit = async (e) => {
    e && e.preventDefault && e.preventDefault();
    if (!newsletterEmail) {
      setNewsletterMsg('Please enter an email');
      setTimeout(() => setNewsletterMsg(null), 3000);
      return;
    }
    try {
      const res = await api.post('/newsletter/subscribe', { email: newsletterEmail });
      if (res.status === 201) {
        setNewsletterMsg('Subscribed successfully');
        setNewsletterEmail('');
      } else {
        setNewsletterMsg(res.data?.message || 'Subscription failed');
      }
    } catch (err) {
      console.error('Newsletter error', err);
      setNewsletterMsg(err?.response?.data?.message || 'Server error');
    }
    setTimeout(() => setNewsletterMsg(null), 4000);
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Soomaaliya Tourism</h3>
          <p>
            Your trusted partner for authentic Somali travel experiences since 2012. 
            We specialize in creating unforgettable journeys that showcase the true 
            beauty and culture of Somalia.
          </p>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-youtube"></i></a>
            <a href="#"><i className="fab fa-tiktok"></i></a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#"><i className="fas fa-chevron-right"></i> Home</a></li>
            <li><a href="#"><i className="fas fa-chevron-right"></i> Destinations</a></li>
            <li><a href="#"><i className="fas fa-chevron-right"></i> Activities</a></li>
            <li><a href="#"><i className="fas fa-chevron-right"></i> About Us</a></li>
            <li><a href="#"><i className="fas fa-chevron-right"></i> Travel Information</a></li>
            <li><a href="#"><i className="fas fa-chevron-right"></i> Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Info</h3>
          <ul className="contact-info">
            <li>
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <strong>Head Office</strong>
                <p>Mogadishu, Somalia</p>
              </div>
            </li>
            <li>
              <i className="fas fa-phone"></i>
              <div>
                <strong>Phone</strong>
                <p>+252 61 123 4567</p>
              </div>
            </li>
            <li>
              <i className="fas fa-envelope"></i>
              <div>
                <strong>Email</strong>
                <p>info@somaliatourism.so</p>
              </div>
            </li>
            <li>
              <i className="fas fa-clock"></i>
              <div>
                <strong>Business Hours</strong>
                <p>24/7 Emergency Support</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Newsletter</h3>
          <p>Subscribe to get updates on new destinations and special offers</p>
          <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
            <input type="email" placeholder="Your email address" value={newsletterEmail} onChange={e => setNewsletterEmail(e.target.value)} />
            <button type="submit">
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
          {newsletterMsg && <p style={{color: 'white', marginTop: '0.5rem'}}>{newsletterMsg}</p>}
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Soomaaliya Tourism. All rights reserved. | Designed with ❤️ for Somalia</p>
        <p>Waad ku mahadsan tahay booqashadaada • Thank you for visiting</p>
      </div>
    </footer>
  );
}
