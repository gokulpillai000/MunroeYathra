import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Compass, Calendar, Users, Phone, Mail, User, ShieldCheck, Check } from 'lucide-react';
import { packagesData } from '../data/packagesData';
import SEO from '../components/SEO';
import './BookNow.css';

export default function BookNow() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialPackage = searchParams.get('package') || '';
  const parsedGuests = parseInt(searchParams.get('guests'), 10);
  const initialGuests = isNaN(parsedGuests) || parsedGuests < 1 ? 1 : parsedGuests;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [tourDate, setTourDate] = useState('');
  const [selectedTourSlug, setSelectedTourSlug] = useState(initialPackage || packagesData[0].slug);
  const [guestsCount, setGuestsCount] = useState(initialGuests);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const activeTour = packagesData.find(p => p.slug === selectedTourSlug) || packagesData[0];

  useEffect(() => {
    if (initialPackage && packagesData.some(p => p.slug === initialPackage)) {
      setSelectedTourSlug(initialPackage);
    }
    setGuestsCount(initialGuests);
  }, [initialPackage, initialGuests]);

  const getTodayDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const validateForm = () => {
    const newErrors = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    } else if (fullName.trim().length < 3) {
      newErrors.fullName = 'Name must be at least 3 characters long';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      newErrors.email = 'Email Address is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    const phoneRegex = /^\d{10}$/;
    if (!phone) {
      newErrors.phone = 'Phone Number is required';
    } else if (!phoneRegex.test(phone.replace(/[-+ ]/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    const today = getTodayDateString();
    if (!tourDate) {
      newErrors.tourDate = 'Tour Date is required';
    } else if (tourDate < today) {
      newErrors.tourDate = 'Tour Date cannot be in the past';
    }

    if (guestsCount < 1 || isNaN(guestsCount)) {
      newErrors.guestsCount = 'At least 1 guest is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      
      setTimeout(() => {
        const randId = Math.floor(100000 + Math.random() * 900000);
        setBookingRef(`MY-${randId}`);
        setIsSubmitting(false);
        setShowSuccessModal(true);
      }, 200);
    }
  };

  return (
    <div className="book-now-page">
      <SEO 
        title="Book Tour - MunroeYathra" 
        description="Book your kayaking, canoe, or village tour on Munroe Island. Fill out our secure checkout form for instant reservations." 
      />

      <section className="booking-hero flex-center" data-testid="booking-hero">
        <div className="booking-hero-overlay"></div>
        <div className="container booking-hero-container">
          <h1>Secure Reservation</h1>
          <p>Book your backwater experience instantly. No deposit required.</p>
        </div>
      </section>

      <section className="booking-content section" data-testid="booking-section">
        <div className="container booking-grid">
          <div className="booking-form-card">
            <h2>Contact & Details</h2>
            <form onSubmit={handleSubmit} noValidate data-testid="booking-form">
              <div className="form-group">
                <label htmlFor="fullName-input">Full Name</label>
                <div className="input-wrapper">
                  <User size={18} className="input-icon" />
                  <input
                    type="text"
                    id="fullName-input"
                    placeholder="Enter your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={errors.fullName ? 'input-error' : ''}
                    required
                  />
                </div>
                {errors.fullName && <span className="error-text" data-testid="error-fullName">{errors.fullName}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email-input">Email Address</label>
                  <div className="input-wrapper">
                    <Mail size={18} className="input-icon" />
                    <input
                      type="email"
                      id="email-input"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={errors.email ? 'input-error' : ''}
                      required
                    />
                  </div>
                  {errors.email && <span className="error-text" data-testid="error-email">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone-input">Phone Number</label>
                  <div className="input-wrapper">
                    <Phone size={18} className="input-icon" />
                    <input
                      type="tel"
                      id="phone-input"
                      placeholder="10-digit number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={errors.phone ? 'input-error' : ''}
                      required
                    />
                  </div>
                  {errors.phone && <span className="error-text" data-testid="error-phone">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="tourDate-input">Select Date</label>
                  <div className="input-wrapper">
                    <Calendar size={18} className="input-icon" />
                    <input
                      type="date"
                      id="tourDate-input"
                      min={getTodayDateString()}
                      value={tourDate}
                      onChange={(e) => setTourDate(e.target.value)}
                      className={errors.tourDate ? 'input-error' : ''}
                      required
                    />
                  </div>
                  {errors.tourDate && <span className="error-text" data-testid="error-tourDate">{errors.tourDate}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="guests-input">Number of Guests</label>
                  <div className="input-wrapper">
                    <Users size={18} className="input-icon" />
                    <input
                      type="number"
                      id="guests-input"
                      min="1"
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(parseInt(e.target.value, 10))}
                      className={errors.guestsCount ? 'input-error' : ''}
                      required
                    />
                  </div>
                  {errors.guestsCount && <span className="error-text" data-testid="error-guestsCount">{errors.guestsCount}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="selectedTour-input">Select Tour Package</label>
                <div className="input-wrapper">
                  <Compass size={18} className="input-icon" />
                  <select
                    id="selectedTour-input"
                    value={selectedTourSlug}
                    onChange={(e) => setSelectedTourSlug(e.target.value)}
                    required
                  >
                    {packagesData.map(tour => (
                      <option key={tour.id} value={tour.slug}>
                        {tour.title} (₹{tour.price}/person)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary submit-booking-btn"
                disabled={isSubmitting}
                data-testid="submit-btn"
              >
                {isSubmitting ? 'Processing reservation...' : 'Confirm Reservation'}
              </button>
            </form>
          </div>

          <div className="booking-summary-card" data-testid="booking-summary">
            <h2>Price Breakdown</h2>
            {activeTour && (
              <div className="summary-details">
                <div className="summary-row">
                  <span>Selected Tour:</span>
                  <span className="summary-bold">{activeTour.title}</span>
                </div>
                <div className="summary-row">
                  <span>Duration:</span>
                  <span>{activeTour.duration}</span>
                </div>
                <div className="summary-row">
                  <span>Rate:</span>
                  <span>₹{activeTour.price} / person</span>
                </div>
                <div className="summary-row">
                  <span>Total Guests:</span>
                  <span>{isNaN(guestsCount) || guestsCount < 1 ? 1 : guestsCount}</span>
                </div>

                <div className="summary-total-box">
                  <span>Grand Total:</span>
                  <span className="summary-total-price" data-testid="summary-total-price">
                    ₹{activeTour.price * (isNaN(guestsCount) || guestsCount < 1 ? 1 : guestsCount)}
                  </span>
                </div>

                <div className="booking-promise">
                  <ShieldCheck size={20} className="promise-icon" />
                  <div>
                    <h4>Sustainable Guarantee</h4>
                    <p>100% of receipts go to local community guides & rowers on Munroe Island.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {showSuccessModal && (
        <div className="modal-overlay" data-testid="success-modal">
          <div className="modal-card">
            <div className="modal-icon flex-center">
              <Check size={40} />
            </div>
            <h2>Reservation Confirmed!</h2>
            <p className="modal-ref">Booking Ref: <span className="ref-bold" data-testid="ref-bold">{bookingRef}</span></p>

            <div className="modal-summary-grid">
              <div className="modal-summary-item">
                <span>Guest Name:</span>
                <strong>{fullName}</strong>
              </div>
              <div className="modal-summary-item">
                <span>Selected Tour:</span>
                <strong>{activeTour.title}</strong>
              </div>
              <div className="modal-summary-item">
                <span>Tour Date:</span>
                <strong>{tourDate}</strong>
              </div>
              <div className="modal-summary-item">
                <span>Total Amount:</span>
                <strong>₹{activeTour.price * guestsCount}</strong>
              </div>
            </div>

            <p className="modal-next-steps">
              A confirmation email has been sent to <strong>{email}</strong>. Our local guide will contact you on <strong>{phone}</strong> to coordinate pick-up.
            </p>

            <button 
              className="btn btn-primary modal-close-btn"
              onClick={() => {
                setShowSuccessModal(false);
                navigate('/packages');
              }}
              data-testid="modal-close-btn"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
