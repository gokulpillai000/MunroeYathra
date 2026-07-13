import Hero from '../components/Hero';
import FeaturedPackages from '../components/FeaturedPackages';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import MapSection from '../components/MapSection';
import SEO from '../components/SEO';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <SEO 
        title="MunroeYathra - Explore Munroe Island Backwater Tourism" 
        description="Discover the beauty of Munroe Island in Kollam, Kerala. Book canoeing cruises, kayaking tours, mangrove canal explorations, and authentic village experiences." 
      />
      <Hero />
      <FeaturedPackages />
      <Testimonials />
      <FAQ />
      <MapSection />
    </div>
  );
}
