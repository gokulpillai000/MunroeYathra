import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Hero from '../Hero';

describe('Hero Component', () => {
  it('renders title, subtitle, description, and CTA actions', () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>
    );

    expect(screen.getByText('Welcome to Paradise')).toBeInTheDocument();
    expect(screen.getByText(/Explore the Hidden Backwaters of/)).toBeInTheDocument();
    expect(screen.getByText('Munroe Island')).toBeInTheDocument();
    expect(screen.getByText(/Glide through narrow mangrove arches/)).toBeInTheDocument();

    const exploreBtn = screen.getByRole('link', { name: /Explore Packages/i });
    const bookBtn = screen.getByRole('link', { name: /Book Now/i });

    expect(exploreBtn).toHaveAttribute('href', '/packages');
    expect(bookBtn).toHaveAttribute('href', '/book');
  });
});
