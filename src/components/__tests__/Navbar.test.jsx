import { render, fireEvent, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Navbar from '../Navbar';
import userEvent from '@testing-library/user-event';

describe('Navbar Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset window scroll position
    window.scrollY = 0;
  });

  it('renders navbar logo and links successfully', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText('MunroeYathra')).toBeInTheDocument();
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Packages')).toBeInTheDocument();
    expect(screen.getByText('Book Now')).toBeInTheDocument();
  });

  it('adds scrolled class when window is scrolled past 20px', () => {
    const { container } = render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const nav = container.querySelector('nav');
    expect(nav).not.toHaveClass('scrolled');

    // Mock scrolling
    window.scrollY = 50;
    fireEvent.scroll(window);

    expect(nav).toHaveClass('scrolled');

    // Mock scroll back up
    window.scrollY = 10;
    fireEvent.scroll(window);
    expect(nav).not.toHaveClass('scrolled');
  });

  it('toggles mobile menu active status when hamburger icon is clicked', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const toggleButton = screen.getByLabelText('Toggle navigation menu');
    const linksList = container.querySelector('.navbar-links');

    expect(linksList).not.toHaveClass('active');
    expect(toggleButton.getAttribute('aria-expanded')).toBe('false');

    await user.click(toggleButton);
    expect(linksList).toHaveClass('active');
    expect(toggleButton.getAttribute('aria-expanded')).toBe('true');

    await user.click(toggleButton);
    expect(linksList).not.toHaveClass('active');
    expect(toggleButton.getAttribute('aria-expanded')).toBe('false');
  });

  it('closes mobile menu when any nav link is clicked', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const toggleButton = screen.getByLabelText('Toggle navigation menu');
    const linksList = container.querySelector('.navbar-links');

    // Open drawer
    await user.click(toggleButton);
    expect(linksList).toHaveClass('active');

    // Click on link
    const aboutLink = screen.getByText('About');
    await user.click(aboutLink);

    expect(linksList).not.toHaveClass('active');
  });
});
