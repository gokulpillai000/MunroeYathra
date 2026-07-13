import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Footer from '../Footer';

describe('Footer Component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders footer contents correctly', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    expect(screen.getByText('MunroeYathra')).toBeInTheDocument();
    expect(screen.getByText('Quick Links')).toBeInTheDocument();
    expect(screen.getByText('Our Experiences')).toBeInTheDocument();
    expect(screen.getByText('Contact Info')).toBeInTheDocument();
    expect(screen.getByText('Subscribe to Newsletter')).toBeInTheDocument();
  });

  it('submits newsletter subscription successfully', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    const emailInput = screen.getByPlaceholderText('Your email address');
    const submitButton = screen.getByLabelText('Subscribe button');

    expect(screen.queryByText('Thank you for subscribing!')).not.toBeInTheDocument();

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.click(submitButton);

    expect(screen.getByText('Thank you for subscribing!')).toBeInTheDocument();
    expect(emailInput.value).toBe('');

    // Wait 5 seconds
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.queryByText('Thank you for subscribing!')).not.toBeInTheDocument();
  });

  it('does not trigger submission if input has only spaces', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    const emailInput = screen.getByPlaceholderText('Your email address');
    const submitButton = screen.getByLabelText('Subscribe button');

    fireEvent.change(emailInput, { target: { value: '   ' } });
    fireEvent.click(submitButton);

    expect(screen.queryByText('Thank you for subscribing!')).not.toBeInTheDocument();
  });
});
