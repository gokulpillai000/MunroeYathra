import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Star, ArrowRight } from 'lucide-react';
import { packagesData } from '../data/packagesData';
import './FeaturedPackages.css';

export default function FeaturedPackages() {
  const featuredTours = packagesData.filter(tour => tour.featured);

  return (
    <section className="featured-packages section" data-testid="featured-packages-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Recommended Experiences</span>
          <h2>Popular Tour Packages</h2>
          <p className="section-desc">
            Handpicked adventures showing the best backwater sights, canal passages, and island vibes.
          </p>
        </div>

        <div className="grid-3">
          {featuredTours.map((tour, idx) => (
            <motion.div 
              key={tour.id}
              className="tour-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="tour-image-wrapper">
                <img src={tour.image} alt={tour.title} className="tour-image" />
                <div className="tour-badge">{tour.category}</div>
              </div>
              <div className="tour-card-body">
                <div className="tour-meta">
                  <span className="tour-duration">
                    <Clock size={16} /> {tour.duration}
                  </span>
                  <span className="tour-rating">
                    <Star size={16} className="star-icon" /> {tour.rating} ({tour.reviewsCount})
                  </span>
                </div>
                <h3>{tour.title}</h3>
                <p className="tour-highlights-preview">
                  {tour.highlights.slice(0, 2).join(' • ')}
                </p>
                <div className="tour-card-footer">
                  <div className="tour-price">
                    <span className="price-label">From</span>
                    <span className="price-amount">₹{tour.price}</span>
                  </div>
                  <Link to={`/packages/${tour.slug}`} className="btn btn-primary tour-btn">
                    Details <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="view-all-wrapper text-center">
          <Link to="/packages" className="btn btn-outline">
            View All Packages
          </Link>
        </div>
      </div>
    </section>
  );
}
