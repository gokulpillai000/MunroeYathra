import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import SEO from './components/SEO';
import Home from './pages/Home';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Activities from './pages/Activities';
import PackagesList from './pages/PackagesList';
import PackageDetails from './pages/PackageDetails';
import BookNow from './pages/BookNow';
import Contact from './pages/Contact';
import BackToTop from './components/BackToTop';
import './App.css';

// Temporary placeholder components for routing verification











export const BlogPlaceholder = () => (
  <div className="container section">
    <SEO title="Travel Blog - MunroeYathra" description="Read travel guides, tips, and stories about Munroe Island." />
    <h1>Blog</h1>
    <p>Latest stories and travel tips.</p>
  </div>
);

export const ReviewsPlaceholder = () => (
  <div className="container section">
    <SEO title="Customer Reviews - MunroeYathra" description="See testimonials and reviews from tourists who toured with us." />
    <h1>Reviews</h1>
    <p>What our guests say.</p>
  </div>
);

export const AdminPlaceholder = () => (
  <div className="container section">
    <SEO title="Admin Dashboard - MunroeYathra" description="Manage bookings, inquires, and site configurations." />
    <h1>Admin Panel</h1>
    <p>Dashboard statistics and database access.</p>
  </div>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/packages" element={<PackagesList />} />
            <Route path="/packages/:slug" element={<PackageDetails />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book" element={<BookNow />} />
            <Route path="/blog" element={<BlogPlaceholder />} />
            <Route path="/reviews" element={<ReviewsPlaceholder />} />
            <Route path="/admin" element={<AdminPlaceholder />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <BackToTop />
      </div>
    </Router>
  );
}

export default App;
