import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const containerRef = useRef(null);

  // Track scroll progress of the 200vh pinned animation block
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Heading split line translations
  const heading1X = useTransform(scrollYProgress, [0, 0.6], [0, -150]);
  const heading2X = useTransform(scrollYProgress, [0, 0.6], [0, 150]);
  
  // Opacities & content scale fades
  const headingOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.95]);

  // Cinematic background card zoom & border radius morphing
  const imageScale = useTransform(scrollYProgress, [0, 0.8], [0.6, 1.0]);
  const imageBorderRadius = useTransform(scrollYProgress, [0, 0.6], [24, 0]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8], [0.85, 1, 1]);

  return (
    <section ref={containerRef} className="hero-scroll-container" data-testid="hero-section">
      <div className="hero-sticky-wrapper" data-testid="hero-sticky-wrapper">
        
        {/* Background Canvas: Premium zoom card */}
        <div className="hero-bg-canvas">
          <motion.div 
            className="hero-image-card"
            style={{
              scale: imageScale,
              borderRadius: imageBorderRadius,
              opacity: imageOpacity
            }}
            data-testid="hero-image-card"
          >
            <img 
              src="/images/hero-bg.jpg" 
              alt="Munroe Island Backwater Sunset Canoe" 
              className="hero-card-img" 
            />
            <div className="hero-card-overlay"></div>
          </motion.div>
        </div>

        {/* Foreground Content: Layered above the background card */}
        <div className="container hero-content-container">
          <motion.div 
            className="hero-animated-content"
            style={{
              opacity: contentOpacity,
              scale: contentScale
            }}
          >
            <span className="hero-subtitle">Welcome to Paradise</span>
            
            <motion.h1 style={{ opacity: headingOpacity }}>
              <motion.span className="heading-line-1" style={{ x: heading1X }}>
                Explore the Hidden
              </motion.span>
              <br />
              <motion.span className="heading-line-2" style={{ x: heading2X }}>
                Backwaters of <span className="accent-text">Munroe Island</span>
              </motion.span>
            </motion.h1>

            <p className="hero-description">
              Glide through narrow mangrove arches, witness daily village life, and experience Kerala's most beautiful sunsets in traditional canoes.
            </p>

            <div className="hero-actions">
              <Link to="/packages" className="btn btn-accent hero-btn">
                Explore Packages <ArrowRight size={18} />
              </Link>
              <Link to="/book" className="btn btn-book-now hero-btn">
                Book Now
              </Link>
            </div>
          </motion.div>
        </div>
        
      </div>
    </section>
  );
}
