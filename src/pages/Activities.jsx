import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Compass, Anchor, Bird, Landmark, Activity, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import './Activities.css';

export const activitiesData = [
  {
    id: 1,
    title: "Canoe Cruises",
    icon: Anchor,
    desc: "Glide silently in hand-rowed wooden canoes through the quietest interior water channels. Perfect for photography, storytelling, and observing village canals under low coconut leaves.",
    difficulty: "Easy",
    duration: "2 - 3 Hours"
  },
  {
    id: 2,
    title: "Kayaking Adventure",
    icon: Compass,
    desc: "For those seeking active exploration. Paddle solo or double through extremely narrow waterways and shallow channels where larger boats cannot enter.",
    difficulty: "Moderate",
    duration: "2 - 3 Hours"
  },
  {
    id: 3,
    title: "Bird Watching",
    icon: Bird,
    desc: "Munroe Island is home to numerous resident and migratory birds. Early morning tours offer sightings of kingfishers, egrets, herons, and birds of prey.",
    difficulty: "Easy",
    duration: "2 Hours"
  },
  {
    id: 4,
    title: "Village Life Walks",
    icon: Landmark,
    desc: "Walk through local pathways to witness coir spinning mills, shrimp farming, coconut plantations, and traditional house building. Discover the authentic rhythm of island life.",
    difficulty: "Easy",
    duration: "3 - 4 Hours"
  },
  {
    id: 5,
    title: "Traditional Fishing",
    icon: Activity,
    desc: "Learn traditional Kerala fishing techniques. Cast nets with local fishermen or sit by the canal banks using simple bamboo rods and local baits.",
    difficulty: "Easy",
    duration: "2 Hours"
  }
];

export default function Activities() {
  return (
    <div className="activities-page">
      <SEO 
        title="Island Activities - MunroeYathra" 
        description="Discover things to do in Munroe Island: kayaking, traditional canoe cruises, bird watching, village walks, and local fishing excursions." 
      />

      <section className="activities-hero flex-center" data-testid="activities-hero">
        <div className="activities-hero-overlay"></div>
        <div className="container activities-hero-container">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Island Experiences
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Immerse yourself in authentic village activities and water adventures.
          </motion.p>
        </div>
      </section>

      <section className="activities-list section" data-testid="activities-list">
        <div className="container">
          <div className="activities-grid">
            {activitiesData.map((activity, idx) => {
              const Icon = activity.icon;
              const isEven = idx % 2 === 0;

              return (
                <motion.div 
                  key={activity.id}
                  className={`activity-card ${isEven ? 'even' : 'odd'}`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  data-testid={`activity-card-${idx}`}
                >
                  <div className="activity-icon-col">
                    <div className="activity-icon-box">
                      <Icon size={32} />
                    </div>
                  </div>
                  <div className="activity-details-col">
                    <span className="activity-meta">
                      Duration: {activity.duration} • Difficulty: {activity.difficulty}
                    </span>
                    <h3>{activity.title}</h3>
                    <p>{activity.desc}</p>
                    <Link to="/book" className="activity-link">
                      Book Experience <ChevronRight size={16} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
