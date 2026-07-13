import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import './Testimonials.css';

export const testimonialsData = [
  {
    id: 1,
    name: "Sarah Miller",
    country: "United Kingdom",
    trip: "Sunrise Kayaking Adventure",
    rating: 5,
    text: "Paddling through the narrow mangrove canals at 6 AM was mystical! The water was like glass and our guide was wonderful at explaining the local ecosystem. Highlight of our Kerala trip!"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    country: "Mumbai, India",
    trip: "Sunset Canoe Cruise",
    rating: 5,
    text: "The traditional open canoe tour was super relaxing. We glided under mangrove tunnels and watched the sunset over Ashtamudi Lake. Authentic experience away from crowded houseboats."
  },
  {
    id: 3,
    name: "Elena Rostova",
    country: "Germany",
    trip: "Full-Day Village Life Tour",
    rating: 5,
    text: "Amazing sadhya lunch served on banana leaves! We loved trying coir spinning and fishing with the locals. The guide spoke perfect English and took care of everything."
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  // Auto slide every 6 seconds
  useEffect(() => {
    const timer = setInterval(handleNext, 6000);
    return () => clearInterval(timer);
  }, []);

  const active = testimonialsData[index];

  return (
    <section className="testimonials section" data-testid="testimonials-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Guest Reviews</span>
          <h2>Stories From Our Travelers</h2>
        </div>

        <div className="testimonials-slider-wrapper">
          <button className="slider-btn prev-btn" onClick={handlePrev} aria-label="Previous review">
            <ChevronLeft size={24} />
          </button>

          <div className="slider-container">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active.id}
                className="testimonial-card"
                initial={{ opacity: 0, x: direction * 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 50 }}
                transition={{ duration: 0.4 }}
              >
                <Quote className="quote-icon" size={48} />
                <div className="rating">
                  {Array.from({ length: active.rating }).map((_, i) => (
                    <Star key={i} size={18} className="star-icon" />
                  ))}
                </div>
                <p className="testimonial-text">"{active.text}"</p>
                <div className="testimonial-author">
                  <span className="author-name">{active.name}</span>
                  <span className="author-meta">{active.country} • {active.trip}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button className="slider-btn next-btn" onClick={handleNext} aria-label="Next review">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="slider-dots">
          {testimonialsData.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === index ? 'active' : ''}`}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
