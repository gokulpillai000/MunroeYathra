import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import BookNow from '../BookNow';

describe('BookNow Page', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders booking form, summary block, and pre-populates search parameters', () => {
    render(
      <MemoryRouter initialEntries={['/book?package=sunrise-kayaking-tour&guests=4']}>
        <Routes>
          <Route path="/book" element={<BookNow />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Secure Reservation' })).toBeInTheDocument();
    expect(screen.getByLabelText('Full Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument();
    expect(screen.getByLabelText('Phone Number')).toBeInTheDocument();
    expect(screen.getByLabelText('Select Date')).toBeInTheDocument();

    const select = screen.getByLabelText('Select Tour Package');
    expect(select.value).toBe('sunrise-kayaking-tour');

    const guestsInput = screen.getByLabelText('Number of Guests');
    expect(guestsInput.value).toBe('4');

    expect(screen.getByTestId('summary-total-price')).toHaveTextContent('₹4800');
  });

  it('validates empty inputs and format requirements', () => {
    render(
      <MemoryRouter initialEntries={['/book']}>
        <Routes>
          <Route path="/book" element={<BookNow />} />
        </Routes>
      </MemoryRouter>
    );

    const form = screen.getByTestId('booking-form');
    fireEvent.submit(form);

    expect(screen.getByTestId('error-fullName')).toHaveTextContent('Full Name is required');
    expect(screen.getByTestId('error-email')).toHaveTextContent('Email Address is required');
    expect(screen.getByTestId('error-phone')).toHaveTextContent('Phone Number is required');
    expect(screen.getByTestId('error-tourDate')).toHaveTextContent('Tour Date is required');

    fireEvent.change(screen.getByLabelText('Full Name'), { target: { value: 'Ab' } });
    fireEvent.change(screen.getByLabelText('Email Address'), { target: { value: 'not-an-email' } });
    fireEvent.change(screen.getByLabelText('Phone Number'), { target: { value: '123' } });
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yyyy = yesterday.getFullYear();
    const mm = String(yesterday.getMonth() + 1).padStart(2, '0');
    const dd = String(yesterday.getDate()).padStart(2, '0');
    fireEvent.change(screen.getByLabelText('Select Date'), { target: { value: `${yyyy}-${mm}-${dd}` } });

    fireEvent.change(screen.getByLabelText('Number of Guests'), { target: { value: '-2' } });

    fireEvent.submit(form);

    expect(screen.getByTestId('error-fullName')).toHaveTextContent('Name must be at least 3 characters long');
    expect(screen.getByTestId('error-email')).toHaveTextContent('Please enter a valid email address');
    expect(screen.getByTestId('error-phone')).toHaveTextContent('Please enter a valid 10-digit phone number');
    expect(screen.getByTestId('error-tourDate')).toHaveTextContent('Tour Date cannot be in the past');
    expect(screen.getByTestId('error-guestsCount')).toHaveTextContent('At least 1 guest is required');
  });

  it('submits reservation and redirects on modal completion', async () => {
    render(
      <MemoryRouter initialEntries={['/book']}>
        <Routes>
          <Route path="/book" element={<BookNow />} />
          <Route path="/packages" element={<div>Redirected Packages Catalog</div>} />
        </Routes>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText('Full Name'), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText('Email Address'), { target: { value: 'johndoe@example.com' } });
    fireEvent.change(screen.getByLabelText('Phone Number'), { target: { value: '9876543210' } });

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 2);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    fireEvent.change(screen.getByLabelText('Select Date'), { target: { value: `${yyyy}-${mm}-${dd}` } });

    fireEvent.change(screen.getByLabelText('Number of Guests'), { target: { value: '2' } });

    const form = screen.getByTestId('booking-form');
    fireEvent.submit(form);

    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(screen.getByTestId('success-modal')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByTestId('ref-bold')).toHaveTextContent(/MY-\d{6}/);

    const closeBtn = screen.getByTestId('modal-close-btn');
    fireEvent.click(closeBtn);

    expect(screen.getByText('Redirected Packages Catalog')).toBeInTheDocument();
  });

  it('falls back to defaults when URL query parameters are invalid', () => {
    render(
      <MemoryRouter initialEntries={['/book?package=non-existent-tour&guests=-3']}>
        <Routes>
          <Route path="/book" element={<BookNow />} />
        </Routes>
      </MemoryRouter>
    );

    const select = screen.getByLabelText('Select Tour Package');
    expect(select.value).toBe('sunset-canoe-cruise');

    const guestsInput = screen.getByLabelText('Number of Guests');
    expect(guestsInput.value).toBe('1');
  });
});
