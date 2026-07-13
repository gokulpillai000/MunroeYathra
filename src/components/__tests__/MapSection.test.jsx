import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import MapSection from '../MapSection';

describe('MapSection Component', () => {
  it('renders directions cards and Google Maps iframe correctly', () => {
    render(<MapSection />);

    expect(screen.getByText('Finding Munroe Island')).toBeInTheDocument();
    expect(screen.getByText('By Train')).toBeInTheDocument();
    expect(screen.getByText('By Road')).toBeInTheDocument();
    expect(screen.getByText('By Flight')).toBeInTheDocument();
    expect(screen.getByText('Munroe Island, Kollam District, Kerala, India')).toBeInTheDocument();

    const iframe = screen.getByTitle('Google Map of Munroe Island');
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute('src', expect.stringContaining('google.com/maps/embed'));
  });
});
