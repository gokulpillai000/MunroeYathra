import { motion } from 'framer-motion';
import { Train, Car, Plane, MapPin } from 'lucide-react';
import './MapSection.css';

export default function MapSection() {
  return (
    <section className="map-section section" data-testid="map-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Location Guide</span>
          <h2>Finding Munroe Island</h2>
          <p className="section-desc">
            Nestled between Ashtamudi Lake and the Kallada River, Munroe Island is accessible by rail, water, and road.
          </p>
        </div>

        <div className="map-grid">
          <motion.div 
            className="direction-details"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="location-pin">
              <MapPin size={24} className="pin-icon" />
              <div>
                <h3>Our Location</h3>
                <p>Munroe Island, Kollam District, Kerala, India</p>
              </div>
            </div>

            <div className="travel-modes">
              <div className="travel-mode-card">
                <div className="mode-icon-wrapper" data-testid="train-icon">
                  <Train size={24} />
                </div>
                <div className="mode-text">
                  <h4>By Train</h4>
                  <p>Munroe Island Railway Station (MDR) is on the island itself. Regular passenger trains stop here from Kollam and Trivandrum.</p>
                </div>
              </div>

              <div className="travel-mode-card">
                <div className="mode-icon-wrapper" data-testid="car-icon">
                  <Car size={24} />
                </div>
                <div className="mode-text">
                  <h4>By Road</h4>
                  <p>Connect from NH 66. Drive via Perumon Ferry or take the bridge at Chittumala. The island is 25 km from Kollam city.</p>
                </div>
              </div>

              <div className="travel-mode-card">
                <div className="mode-icon-wrapper" data-testid="plane-icon">
                  <Plane size={24} />
                </div>
                <div className="mode-text">
                  <h4>By Flight</h4>
                  <p>Trivandrum International Airport (TRV) is 80 km away. From there, you can take a pre-paid taxi or train directly to the island.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="map-iframe-container"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <iframe
              title="Google Map of Munroe Island"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3941.341490214227!2d76.61058141478937!3d8.994799093544714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05fd3036020df9%3A0x6cf201b1b11dbf5a!2sMunroe%20Island!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
