import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Gallery, { galleryImages, categories } from '../Gallery';

describe('Gallery Page', () => {
  it('renders filter tabs and image cards successfully', () => {
    render(<Gallery />);

    expect(screen.getByTestId('gallery-hero')).toBeInTheDocument();
    expect(screen.getByTestId('gallery-section')).toBeInTheDocument();

    categories.forEach(cat => {
      expect(screen.getByRole('button', { name: new RegExp(cat, 'i') })).toBeInTheDocument();
    });

    galleryImages.forEach(img => {
      expect(screen.getByAltText(img.caption)).toBeInTheDocument();
    });
  });

  it('filters images when category tabs are clicked', () => {
    render(<Gallery />);

    const sunsetTab = screen.getByRole('button', { name: /sunset/i });
    fireEvent.click(sunsetTab);

    const sunsetImages = galleryImages.filter(img => img.category === 'sunset');
    const nonSunsetImages = galleryImages.filter(img => img.category !== 'sunset');

    sunsetImages.forEach(img => {
      expect(screen.getByAltText(img.caption)).toBeInTheDocument();
    });

    nonSunsetImages.forEach(img => {
      expect(screen.queryByAltText(img.caption)).not.toBeInTheDocument();
    });
  });

  it('launches lightbox when an image card is clicked', () => {
    render(<Gallery />);

    const firstImgCard = screen.getByTestId('gallery-item-0');
    
    expect(screen.queryByTestId('lightbox')).not.toBeInTheDocument();

    fireEvent.click(firstImgCard);

    expect(screen.getByTestId('lightbox')).toBeInTheDocument();
  });

  it('closes lightbox when close button inside lightbox is clicked', () => {
    render(<Gallery />);

    const firstImgCard = screen.getByTestId('gallery-item-0');
    fireEvent.click(firstImgCard);
    
    const lightbox = screen.getByTestId('lightbox');
    expect(lightbox).toBeInTheDocument();

    const closeBtn = screen.getByLabelText('Close lightbox');
    fireEvent.click(closeBtn);

    expect(screen.queryByTestId('lightbox')).not.toBeInTheDocument();
  });
});
