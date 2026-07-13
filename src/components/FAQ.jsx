import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './FAQ.css';

export const faqData = [
  {
    id: 1,
    question: "How do I reach Munroe Island?",
    answer: "Munroe Island is well-connected by rail and road. The nearest railway station is Munroe Island (MDR), where passenger trains stop. Alternatively, you can take a taxi or bus from Kollam (25 km away) or Trivandrum International Airport (80 km away)."
  },
  {
    id: 2,
    question: "What is the best time to visit for backwater tours?",
    answer: "The best time to visit is from October to March when the weather is pleasant and cool. Sunrise (5:30 AM) and sunset (4:00 PM) are the ideal times for canoe and kayak tours to avoid the midday sun and catch birds and color reflections."
  },
  {
    id: 3,
    question: "Are life jackets provided and is swimming required?",
    answer: "Yes, high-quality life jackets are mandatory and provided for all tours (canoeing, kayaking, and houseboat trips). Swimming is NOT required, as all excursions are accompanied by certified local guides who ensure complete water safety."
  },
  {
    id: 4,
    question: "Can we customize tour timings or book private trips?",
    answer: "Absolutely! We specialize in private canoe and kayak tours. If you want a specific departure time or would like to spend more time taking photos, let us know through our contact form or WhatsApp."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section section" data-testid="faq-section">
      <div className="container faq-container">
        <div className="section-header text-center">
          <span className="section-subtitle">FAQ</span>
          <h2>Frequently Asked Questions</h2>
          <p className="section-desc">
            Got questions? We've got answers. Here are the most common inquiries regarding bookings, safety, and directions.
          </p>
        </div>

        <div className="faq-list">
          {faqData.map((item, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div 
                key={item.id} 
                className={`faq-item ${isOpen ? 'open' : ''}`}
                data-testid={`faq-item-${idx}`}
              >
                <button 
                  className="faq-question" 
                  onClick={() => toggleFAQ(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon-wrapper">
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${idx}`}
                      className="faq-answer-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
