import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';
import Lightbox from '../components/Lightbox';
import './Gallery.css';

export const galleryImages = [
  { id: 1, category: "canoeing", src: "/images/canoe.jpg", caption: "Sunset Canoe Cruise on Interior Canals" },
  { id: 2, category: "kayak", src: "/images/kayak.jpg", caption: "Sunrise Kayak Exploration" },
  { id: 3, category: "village", src: "/images/village.jpg", caption: "Traditional Village Coir Spinning Unit" },
  { id: 4, category: "houseboat", src: "/images/houseboat.jpg", caption: "Houseboat Day Cruise Sailing" },
  { id: 5, category: "sunset", src: "/images/hero-bg.jpg", caption: "Serene sunset reflections over Ashtamudi Lake" },
  { id: 6, category: "canoeing", src: "/images/canoe-tunnel.jpg", caption: "Navigating the Dense Mangrove Tunnel" }
];

export const categories = ["all", "canoeing", "kayak", "village", "sunset"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredImages = activeCategory === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div className="gallery-page">
      <SEO 
        title="Media Gallery - MunroeYathra" 
        description="Browse high-resolution photographs of Munroe Island backwater sights, canoeing tours, mangrove channels, and local village life." 
      />

      <section className="gallery-hero flex-center" data-testid="gallery-hero">
        <div className="gallery-hero-overlay"></div>
        <div className="container gallery-hero-container">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Media Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            A visual glimpse into backwater paradise.
          </motion.p>
        </div>
      </section>

      <section className="gallery-content section" data-testid="gallery-section">
        <div className="container">
          <div className="gallery-filters flex-center">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-tab btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
                aria-label={`Filter by ${cat}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div className="gallery-grid" layout>
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img, idx) => (
                <motion.div
                  key={img.id}
                  className="gallery-item-card"
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightboxIndex(idx)}
                  data-testid={`gallery-item-${idx}`}
                >
                  <img src={img.src} alt={img.caption} className="gallery-item-img" />
                  <div className="gallery-item-hover">
                    <p className="item-caption">{img.caption}</p>
                    <span className="item-zoom-label">View Image</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <Lightbox 
        images={filteredImages}
        activeIndex={lightboxIndex}
        setActiveIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}
