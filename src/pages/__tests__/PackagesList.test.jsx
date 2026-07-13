import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import PackagesList from '../PackagesList';
import { packagesData } from '../../data/packagesData';

describe('PackagesList Page', () => {
  it('renders filters and all package cards on mount', () => {
    render(
      <MemoryRouter>
        <PackagesList />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Our Tour Packages' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search packages or highlights...')).toBeInTheDocument();
    expect(screen.getByLabelText('Category:')).toBeInTheDocument();

    packagesData.forEach(tour => {
      expect(screen.getByText(tour.title)).toBeInTheDocument();
    });
  });

  it('filters packages by typing in search bar', () => {
    render(
      <MemoryRouter>
        <PackagesList />
      </MemoryRouter>
    );

    const searchInput = screen.getByPlaceholderText('Search packages or highlights...');
    
    fireEvent.change(searchInput, { target: { value: 'kayak' } });

    expect(screen.getByText('Sunrise Kayaking Adventure')).toBeInTheDocument();
    expect(screen.queryByText('Sunset Canoe Cruise')).not.toBeInTheDocument();
  });

  it('filters packages by selecting category', () => {
    render(
      <MemoryRouter>
        <PackagesList />
      </MemoryRouter>
    );

    const select = screen.getByLabelText('Category:');
    
    fireEvent.change(select, { target: { value: 'kayak' } });

    expect(screen.getByText('Sunrise Kayaking Adventure')).toBeInTheDocument();
    expect(screen.queryByText('Sunset Canoe Cruise')).not.toBeInTheDocument();
  });

  it('filters packages by dragging price range slider', () => {
    render(
      <MemoryRouter>
        <PackagesList />
      </MemoryRouter>
    );

    const slider = screen.getByLabelText('Filter packages by maximum price');
    const priceText = screen.getByTestId('price-value');

    fireEvent.change(slider, { target: { value: 1100 } });
    expect(priceText).toHaveTextContent('Up to ₹1100');

    expect(screen.getByText('Sunset Canoe Cruise')).toBeInTheDocument();
    expect(screen.queryByText('Sunrise Kayaking Adventure')).not.toBeInTheDocument();
  });

  it('shows no results and resets filters when no package matches', () => {
    render(
      <MemoryRouter>
        <PackagesList />
      </MemoryRouter>
    );

    const searchInput = screen.getByPlaceholderText('Search packages or highlights...');
    fireEvent.change(searchInput, { target: { value: 'some-imaginary-tour-slug' } });

    expect(screen.getByTestId('no-results')).toBeInTheDocument();
    expect(screen.getByText('No Packages Found')).toBeInTheDocument();

    const resetBtn = screen.getByRole('button', { name: /Reset Filters/i });
    fireEvent.click(resetBtn);

    expect(searchInput.value).toBe('');
    expect(screen.getByText('Sunset Canoe Cruise')).toBeInTheDocument();
  });
});
