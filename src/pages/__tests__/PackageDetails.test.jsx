import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import PackageDetails from '../PackageDetails';
import { packagesData } from '../../data/packagesData';

describe('PackageDetails Page', () => {
  it('redirects to packages list page when slug is invalid', () => {
    render(
      <MemoryRouter initialEntries={['/packages/invalid-slug']}>
        <Routes>
          <Route path="/packages" element={<div>Packages List Page Redirect</div>} />
          <Route path="/packages/:slug" element={<PackageDetails />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Packages List Page Redirect')).toBeInTheDocument();
  });

  it('renders package content details and interactive guest selection counters', () => {
    const tour = packagesData[0]; // Sunset Canoe Cruise (1000 INR)
    render(
      <MemoryRouter initialEntries={[`/packages/${tour.slug}`]}>
        <Routes>
          <Route path="/packages/:slug" element={<PackageDetails />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1, name: tour.title })).toBeInTheDocument();
    expect(screen.getByText(`${tour.rating} (${tour.reviewsCount} reviews)`)).toBeInTheDocument();
    expect(screen.getByText(tour.duration)).toBeInTheDocument();

    expect(screen.getByTestId('highlights-block')).toBeInTheDocument();
    expect(screen.getByTestId('itinerary-block')).toBeInTheDocument();
    expect(screen.getByTestId('inc-exc-block')).toBeInTheDocument();
    expect(screen.getByTestId('safety-block')).toBeInTheDocument();
    expect(screen.getByTestId('cancellation-block')).toBeInTheDocument();

    const countElement = screen.getByTestId('guest-count');
    const totalElement = screen.getByTestId('total-amount');
    const bookBtn = screen.getByRole('link', { name: /Proceed to Book/i });

    expect(countElement).toHaveTextContent('1');
    expect(totalElement).toHaveTextContent('₹1000');
    expect(bookBtn).toHaveAttribute('href', `/book?package=${tour.slug}&guests=1`);

    const incrementBtn = screen.getByLabelText('Increase guest count');
    fireEvent.click(incrementBtn);

    expect(countElement).toHaveTextContent('2');
    expect(totalElement).toHaveTextContent('₹2000');
    expect(bookBtn).toHaveAttribute('href', `/book?package=${tour.slug}&guests=2`);

    const decrementBtn = screen.getByLabelText('Decrease guest count');
    fireEvent.click(decrementBtn);

    expect(countElement).toHaveTextContent('1');
    expect(totalElement).toHaveTextContent('₹1000');
    expect(bookBtn).toHaveAttribute('href', `/book?package=${tour.slug}&guests=1`);

    fireEvent.click(decrementBtn);
    expect(countElement).toHaveTextContent('1');
    expect(totalElement).toHaveTextContent('₹1000');
  });
});
