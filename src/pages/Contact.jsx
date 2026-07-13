import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import './Contact.css';

export default function Contact() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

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

    if (!subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!message.trim()) {
      newErrors.message = 'Message is required';
    } else if (message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFullName('');
        setEmail('');
        setSubject('');
        setMessage('');

        setTimeout(() => setSubmitSuccess(false), 5000);
      }, 300);
    }
  };

  return (
    <div className="contact-page">
      <SEO 
        title="Contact Us - MunroeYathra" 
        description="Have questions about our canoe, kayak, or village packages? Get in touch with us via phone, email, or send us a message." 
      />

      <section className="contact-hero flex-center" data-testid="contact-hero">
        <div className="contact-hero-overlay"></div>
        <div className="container contact-hero-container">
          <h1>Get In Touch</h1>
          <p>We are here to answer your questions and customize your backwater tour.</p>
        </div>
      </section>

      <section className="contact-content section" data-testid="contact-section">
        <div className="container contact-grid">
          <div className="contact-info-col">
            <h2>Contact Information</h2>
            <p className="contact-desc">
              Have a special request, looking for a customized group booking, or need support? Reach out directly through the options below or submit the inquiry form.
            </p>

            <div className="info-list">
              <div className="info-item">
                <div className="info-icon flex-center">
                  <Phone size={20} />
                </div>
                <div>
                  <h3>Call or WhatsApp</h3>
                  <p>+91 98765 43210</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon flex-center">
                  <Mail size={20} />
                </div>
                <div>
                  <h3>Email Address</h3>
                  <p>info@munroeyathra.com</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon flex-center">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3>Our Office Location</h3>
                  <p>Jetty Road, Munroe Island, Kollam, Kerala 691502, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-col">
            <div className="contact-form-card">
              <h2>Send an Inquiry</h2>

              {submitSuccess && (
                <div className="success-banner" data-testid="success-banner">
                  <CheckCircle2 size={20} className="success-banner-icon" />
                  <span>Your message was sent successfully! We will reply within 24 hours.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate data-testid="contact-form">
                <div className="form-group">
                  <label htmlFor="fullName-input">Full Name</label>
                  <input
                    type="text"
                    id="fullName-input"
                    placeholder="John Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={errors.fullName ? 'input-error' : ''}
                    required
                  />
                  {errors.fullName && <span className="error-text" data-testid="error-fullName">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email-input">Email Address</label>
                  <input
                    type="email"
                    id="email-input"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={errors.email ? 'input-error' : ''}
                    required
                  />
                  {errors.email && <span className="error-text" data-testid="error-email">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="subject-input">Subject</label>
                  <input
                    type="text"
                    id="subject-input"
                    placeholder="Custom Tour Inquiry, feedback..."
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={errors.subject ? 'input-error' : ''}
                    required
                  />
                  {errors.subject && <span className="error-text" data-testid="error-subject">{errors.subject}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="message-input">Your Message</label>
                  <textarea
                    id="message-input"
                    rows="5"
                    placeholder="Tell us details about your group size, preferred timings, and custom requirements..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={errors.message ? 'input-error' : ''}
                    required
                  ></textarea>
                  {errors.message && <span className="error-text" data-testid="error-message">{errors.message}</span>}
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary submit-inquiry-btn"
                  disabled={isSubmitting}
                  data-testid="submit-btn"
                >
                  <Send size={16} className="btn-icon" />
                  {isSubmitting ? 'Sending inquiry...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
