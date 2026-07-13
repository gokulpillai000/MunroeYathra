import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Clock, Star, MapPin, CheckCircle, XCircle, ArrowLeft, ShieldAlert, CalendarRange, UserMinus, UserPlus } from 'lucide-react';
import { packagesData } from '../data/packagesData';
import SEO from '../components/SEO';
import './PackageDetails.css';

export default function PackageDetails() {
  const { slug } = useParams();
  const tour = packagesData.find(p => p.slug === slug);

  const [guestCount, setGuestCount] = useState(1);

  if (!tour) {
    return <Navigate to="/packages" replace />;
  }

  const handleIncrement = () => setGuestCount(prev => prev + 1);
  const handleDecrement = () => setGuestCount(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="package-details-page">
      <SEO 
        title={`${tour.title} - MunroeYathra`} 
        description={`Book the ${tour.title} (${tour.duration}) on Munroe Island backwaters.`}
      />

      <section className="details-header section" data-testid="details-header">
        <div className="container">
          <Link to="/packages" className="back-link">
            <ArrowLeft size={16} /> Back to Packages
          </Link>

          <div className="details-header-grid">
            <div className="header-text-col">
              <span className="tour-badge">{tour.category}</span>
              <h1>{tour.title}</h1>
              <div className="tour-quick-meta">
                <span className="meta-item">
                  <Clock size={18} /> {tour.duration}
                </span>
                <span className="meta-item">
                  <Star size={18} className="star-icon" /> {tour.rating} ({tour.reviewsCount} reviews)
                </span>
                <span className="meta-item">
                  <MapPin size={18} /> Munroe Island, Kerala
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="details-content-section" data-testid="details-section">
        <div className="container details-grid">
          <div className="main-info-col">
            <div className="details-image-wrapper">
              <img src={tour.image} alt={tour.title} className="details-main-img" />
            </div>

            <div className="details-block" data-testid="highlights-block">
              <h2>Tour Highlights</h2>
              <ul className="highlights-list">
                {tour.highlights.map((item, i) => (
                  <li key={i}>
                    <CheckCircle size={18} className="highlight-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="details-block" data-testid="itinerary-block">
              <h2>Itinerary Timeline</h2>
              <div className="itinerary-timeline">
                {tour.itinerary.map((step, i) => (
                  <div key={i} className="timeline-step">
                    <div className="step-marker">
                      <div className="marker-dot"></div>
                    </div>
                    <div className="step-content">
                      <span className="step-time">{step.time}</span>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="details-block inclusions-exclusions-grid" data-testid="inc-exc-block">
              <div>
                <h2>Inclusions</h2>
                <ul className="inc-exc-list">
                  {tour.inclusions.map((item, i) => (
                    <li key={i}>
                      <CheckCircle size={18} className="inc-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Exclusions</h2>
                <ul className="inc-exc-list">
                  {tour.exclusions.map((item, i) => (
                    <li key={i}>
                      <XCircle size={18} className="exc-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="details-block safety-block" data-testid="safety-block">
              <h2>
                <ShieldAlert size={22} className="block-icon" /> Safety Guidelines
              </h2>
              <ul>
                {tour.safety.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="details-block cancellation-block" data-testid="cancellation-block">
              <h2>
                <CalendarRange size={22} className="block-icon" /> Cancellation Policy
              </h2>
              <p>{tour.cancellation}</p>
            </div>
          </div>

          <div className="booking-sidebar" data-testid="booking-sidebar">
            <div className="booking-sticky-card">
              <h3>Secure Booking</h3>
              <div className="sidebar-price">
                <span className="price-label">Price per person</span>
                <span className="price-value">₹{tour.price}</span>
              </div>

              <div className="guest-selector-container">
                <label>Select Guests:</label>
                <div className="guest-selector">
                  <button onClick={handleDecrement} aria-label="Decrease guest count">
                    <UserMinus size={18} />
                  </button>
                  <span className="guest-count" data-testid="guest-count">{guestCount}</span>
                  <button onClick={handleIncrement} aria-label="Increase guest count">
                    <UserPlus size={18} />
                  </button>
                </div>
              </div>

              <div className="total-price-box">
                <span>Total Amount:</span>
                <span className="total-amount" data-testid="total-amount">₹{tour.price * guestCount}</span>
              </div>

              <Link 
                to={`/book?package=${tour.slug}&guests=${guestCount}`} 
                className="btn btn-primary book-now-btn"
              >
                Proceed to Book
              </Link>

              <p className="sidebar-note">Zero booking fees • Instant reservation</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
