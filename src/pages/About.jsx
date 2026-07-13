import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <SEO 
        title="About Us - MunroeYathra" 
        description="Learn about MunroeYathra, our mission to support community-based eco-tourism, and our conservation efforts on Munroe Island." 
      />
      
      <section className="about-hero flex-center" data-testid="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="container about-hero-container">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Preserving the tranquility of Kerala's backwater crown jewel.
          </motion.p>
        </div>
      </section>

      <section className="about-content section" data-testid="about-content">
        <div className="container about-grid">
          <motion.div 
            className="about-text-col"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">Heritage & Community</span>
            <h2>Who We Are</h2>
            <p>
              MunroeYathra was founded by local guides and residents of Munroe Island. Our goal is simple: to share the spectacular natural beauty of our backwater home with the world, while preserving its fragile ecosystem for generations to come.
            </p>
            <p>
              Rather than using noisy, polluting motorboats, we focus entirely on traditional hand-paddled canoes, kayaks, and walking tours. This community-based approach ensures that 100% of your tourism spending directly supports local guides, craftsmen, fishermen, and families on the island.
            </p>
          </motion.div>
          <motion.div 
            className="about-image-col"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img src="/images/about-story.jpg" alt="Munroe Island backwater sunset canoe" className="about-img" />
          </motion.div>
        </div>
      </section>

      <section className="about-values section" data-testid="about-values">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-subtitle">Our Philosophy</span>
            <h2>Core Values We Stand By</h2>
          </div>

          <div className="grid-3 values-grid">
            <div className="value-card">
              <div className="value-number">01</div>
              <h3>Eco-Tourism First</h3>
              <p>We commit to low-impact travel. Our canoe and kayaking tours generate zero carbon footprint, protecting backwater flora and fauna.</p>
            </div>
            <div className="value-card">
              <div className="value-number">02</div>
              <h3>Local Empowerment</h3>
              <p>We source all rowers, tour guides, and ingredients locally. By choosing us, you support the sustainable livelihood of Munroe Island's residents.</p>
            </div>
            <div className="value-card">
              <div className="value-number">03</div>
              <h3>Cultural Integrity</h3>
              <p>We offer raw, uncommercialized tours showing traditional coir spinning, agriculture groves, and backwater fishing exactly as they are.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
