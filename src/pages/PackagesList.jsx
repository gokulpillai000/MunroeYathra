import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Star, ArrowRight, Search } from 'lucide-react';
import { packagesData } from '../data/packagesData';
import SEO from '../components/SEO';
import './PackagesList.css';

export default function PackagesList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(7000);

  const categories = ['all', 'canoe', 'kayak', 'village', 'houseboat'];

  const filteredPackages = packagesData.filter((pkg) => {
    const matchesSearch = pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          pkg.highlights.some(h => h.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || pkg.category === selectedCategory;
    const matchesPrice = pkg.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="packages-list-page">
      <SEO 
        title="Our Tour Packages - MunroeYathra" 
        description="Book the best Munroe Island tours: canoeing, kayaking, village life experiences, and lake cruises with pricing and reviews." 
      />

      <section className="packages-hero flex-center" data-testid="packages-hero">
        <div className="packages-hero-overlay"></div>
        <div className="container packages-hero-container">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Tour Packages
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Choose your perfect adventure in the backwaters of Kollam.
          </motion.p>
        </div>
      </section>

      <section className="packages-content section" data-testid="packages-section">
        <div className="container">
          <div className="filters-container">
            <div className="search-bar">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search packages or highlights..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search tour packages"
              />
            </div>

            <div className="filter-controls">
              <div className="category-select">
                <label htmlFor="category-select-input">Category:</label>
                <select
                  id="category-select-input"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat.toUpperCase()}</option>
                  ))}
                </select>
              </div>

              <div className="price-slider">
                <div className="slider-labels">
                  <span>Price Range:</span>
                  <span className="price-value" data-testid="price-value">Up to ₹{maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="800"
                  max="7000"
                  step="100"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  aria-label="Filter packages by maximum price"
                />
              </div>
            </div>
          </div>

          <div className="packages-grid-wrapper">
            <AnimatePresence mode="popLayout">
              {filteredPackages.length > 0 ? (
                <div className="grid-3" data-testid="packages-grid">
                  {filteredPackages.map((tour) => (
                    <motion.div
                      key={tour.id}
                      className="tour-card"
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      data-testid={`tour-card-${tour.id}`}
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
                          {tour.highlights.join(' • ')}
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
              ) : (
                <motion.div 
                  className="no-results text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  data-testid="no-results"
                >
                  <h3>No Packages Found</h3>
                  <p>Try adjusting your filters or search term to discover other tours.</p>
                  <button 
                    className="btn btn-primary"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('all');
                      setMaxPrice(7000);
                    }}
                  >
                    Reset Filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
