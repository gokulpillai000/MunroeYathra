import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import FeaturedPackages from '../FeaturedPackages';
import { packagesData } from '../../data/packagesData';

describe('FeaturedPackages Component', () => {
  it('renders only the featured tour cards', () => {
    render(
      <MemoryRouter>
        <FeaturedPackages />
      </MemoryRouter>
    );

    const featuredCount = packagesData.filter(p => p.featured).length;
    const detailsButtons = screen.getAllByRole('link', { name: /Details/i });

    expect(detailsButtons.length).toBe(featuredCount);

    const sunsetTour = packagesData.find(p => p.id === 'sunset-canoe-cruise');
    expect(screen.getByText(sunsetTour.title)).toBeInTheDocument();
    expect(screen.getByText(`₹${sunsetTour.price}`)).toBeInTheDocument();

    const viewAllBtn = screen.getByRole('link', { name: /View All Packages/i });
    expect(viewAllBtn).toHaveAttribute('href', '/packages');
  });
});
