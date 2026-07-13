import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import Contact from '../Contact';

describe('Contact Page', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders contact details and form elements successfully', () => {
    render(<Contact />);

    expect(screen.getByTestId('contact-hero')).toBeInTheDocument();
    expect(screen.getByTestId('contact-section')).toBeInTheDocument();
    expect(screen.getByText('Get In Touch')).toBeInTheDocument();
    expect(screen.getByText('Call or WhatsApp')).toBeInTheDocument();
    expect(screen.getByText('info@munroeyathra.com')).toBeInTheDocument();

    expect(screen.getByLabelText('Full Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument();
    expect(screen.getByLabelText('Subject')).toBeInTheDocument();
    expect(screen.getByLabelText('Your Message')).toBeInTheDocument();
  });

  it('performs validation checks and alerts users on format requirements', () => {
    render(<Contact />);

    const form = screen.getByTestId('contact-form');
    fireEvent.submit(form);

    expect(screen.getByTestId('error-fullName')).toHaveTextContent('Full Name is required');
    expect(screen.getByTestId('error-email')).toHaveTextContent('Email Address is required');
    expect(screen.getByTestId('error-subject')).toHaveTextContent('Subject is required');
    expect(screen.getByTestId('error-message')).toHaveTextContent('Message is required');

    fireEvent.change(screen.getByLabelText('Full Name'), { target: { value: 'Ab' } });
    fireEvent.change(screen.getByLabelText('Email Address'), { target: { value: 'not-an-email' } });
    fireEvent.change(screen.getByLabelText('Your Message'), { target: { value: 'short' } });

    fireEvent.submit(form);

    expect(screen.getByTestId('error-fullName')).toHaveTextContent('Name must be at least 3 characters long');
    expect(screen.getByTestId('error-email')).toHaveTextContent('Please enter a valid email address');
    expect(screen.getByTestId('error-message')).toHaveTextContent('Message must be at least 10 characters long');
  });

  it('submits form, displays success banner, resets form, and clears banner after timeout', () => {
    render(<Contact />);

    const nameInput = screen.getByLabelText('Full Name');
    const emailInput = screen.getByLabelText('Email Address');
    const subjectInput = screen.getByLabelText('Subject');
    const messageInput = screen.getByLabelText('Your Message');

    fireEvent.change(nameInput, { target: { value: 'Jane Doe' } });
    fireEvent.change(emailInput, { target: { value: 'janedoe@example.com' } });
    fireEvent.change(subjectInput, { target: { value: 'Custom Kayak Cruise' } });
    fireEvent.change(messageInput, { target: { value: 'We would love to reserve a private tour for 10 rowers.' } });

    expect(screen.queryByTestId('success-banner')).not.toBeInTheDocument();

    const form = screen.getByTestId('contact-form');
    fireEvent.submit(form);

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(screen.getByTestId('success-banner')).toBeInTheDocument();
    expect(nameInput.value).toBe('');
    expect(emailInput.value).toBe('');
    expect(subjectInput.value).toBe('');
    expect(messageInput.value).toBe('');

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(screen.queryByTestId('success-banner')).not.toBeInTheDocument();
  });
});
