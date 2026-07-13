import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Send } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col brand-col">
          <Link to="/" className="footer-logo">
            <Compass size={28} className="logo-icon" />
            <span>MunroeYathra</span>
          </Link>
          <p className="footer-desc">
            Experience the pristine waters, rich mangroves, and serene village life of Munroe Island. Crafting memories that float forever.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook size={20} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <Twitter size={20} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/packages">Tour Packages</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/reviews">Reviews</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Our Experiences</h3>
          <ul className="footer-links">
            <li><Link to="/packages">Canoe Cruises</Link></li>
            <li><Link to="/packages">Kayaking Tours</Link></li>
            <li><Link to="/packages">Mangrove Exploration</Link></li>
            <li><Link to="/packages">Village Life Walks</Link></li>
            <li><Link to="/packages">Sunset Houseboats</Link></li>
          </ul>
        </div>

        <div className="footer-col contact-col">
          <h3>Contact Info</h3>
          <ul className="contact-info">
            <li>
              <MapPin size={18} className="info-icon" />
              <span>Munroe Island, Kollam, Kerala, 691502, India</span>
            </li>
            <li>
              <Phone size={18} className="info-icon" />
              <span>+91 98765 43210</span>
            </li>
            <li>
              <Mail size={18} className="info-icon" />
              <span>info@munroeyathra.com</span>
            </li>
          </ul>
          
          <div className="newsletter">
            <h4>Subscribe to Newsletter</h4>
            <form onSubmit={handleSubmit} className="newsletter-form">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address for newsletter"
              />
              <button type="submit" aria-label="Subscribe button">
                <Send size={18} />
              </button>
            </form>
            {submitted && <p className="success-msg">Thank you for subscribing!</p>}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container flex-bottom">
          <p>&copy; {new Date().getFullYear()} MunroeYathra. All Rights Reserved.</p>
          <div className="bottom-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
