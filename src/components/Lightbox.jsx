import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import './Lightbox.css';

export default function Lightbox({ images, activeIndex, setActiveIndex, onClose }) {
  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % images.length);
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, setActiveIndex, images.length]);

  if (activeIndex === null) return null;
  const currentImage = images[activeIndex];

  return (
    <div className="lightbox-overlay" onClick={onClose} data-testid="lightbox">
      <button className="lightbox-close" onClick={(e) => { e.stopPropagation(); onClose(); }} aria-label="Close lightbox">
        <X size={30} />
      </button>

      <button className="lightbox-nav lightbox-prev" onClick={handlePrev} aria-label="Previous image">
        <ChevronLeft size={36} />
      </button>

      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img src={currentImage.src} alt={currentImage.caption || "Gallery visual"} className="lightbox-img" />
        {currentImage.caption && <p className="lightbox-caption">{currentImage.caption}</p>}
      </div>

      <button className="lightbox-nav lightbox-next" onClick={handleNext} aria-label="Next image">
        <ChevronRight size={36} />
      </button>
    </div>
  );
}
