import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Activities, { activitiesData } from '../Activities';

describe('Activities Page', () => {
  it('renders activities list details and redirects correctly', () => {
    render(
      <MemoryRouter>
        <Activities />
      </MemoryRouter>
    );

    expect(screen.getByTestId('activities-hero')).toBeInTheDocument();
    expect(screen.getByTestId('activities-list')).toBeInTheDocument();

    activitiesData.forEach(item => {
      expect(screen.getByText(item.title)).toBeInTheDocument();
      expect(screen.getByText(item.desc)).toBeInTheDocument();
    });

    const bookLinks = screen.getAllByRole('link', { name: /Book Experience/i });
    expect(bookLinks.length).toBe(activitiesData.length);
    bookLinks.forEach(link => {
      expect(link).toHaveAttribute('href', '/book');
    });
  });
});
