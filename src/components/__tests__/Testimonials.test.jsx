import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import Testimonials, { testimonialsData } from '../Testimonials';

describe('Testimonials Component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders initial testimonial correctly', () => {
    render(<Testimonials />);
    expect(screen.getByText(`"${testimonialsData[0].text}"`)).toBeInTheDocument();
    expect(screen.getByText(testimonialsData[0].name)).toBeInTheDocument();
  });

  it('navigates to next testimonial on clicking next button', () => {
    render(<Testimonials />);
    const nextBtn = screen.getByLabelText('Next review');

    fireEvent.click(nextBtn);
    expect(screen.getByText(`"${testimonialsData[1].text}"`)).toBeInTheDocument();
    expect(screen.getByText(testimonialsData[1].name)).toBeInTheDocument();

    fireEvent.click(nextBtn);
    expect(screen.getByText(`"${testimonialsData[2].text}"`)).toBeInTheDocument();

    fireEvent.click(nextBtn);
    expect(screen.getByText(`"${testimonialsData[0].text}"`)).toBeInTheDocument();
  });

  it('navigates to previous testimonial on clicking prev button', () => {
    render(<Testimonials />);
    const prevBtn = screen.getByLabelText('Previous review');

    fireEvent.click(prevBtn);
    expect(screen.getByText(`"${testimonialsData[2].text}"`)).toBeInTheDocument();

    fireEvent.click(prevBtn);
    expect(screen.getByText(`"${testimonialsData[1].text}"`)).toBeInTheDocument();
  });

  it('navigates to specific testimonial when dot is clicked', () => {
    render(<Testimonials />);
    const dotBtn = screen.getByLabelText('Go to slide 3');

    fireEvent.click(dotBtn);
    expect(screen.getByText(`"${testimonialsData[2].text}"`)).toBeInTheDocument();

    const dotBtnPrev = screen.getByLabelText('Go to slide 1');
    fireEvent.click(dotBtnPrev);
    expect(screen.getByText(`"${testimonialsData[0].text}"`)).toBeInTheDocument();
  });

  it('auto-slides to the next review after 6 seconds', () => {
    render(<Testimonials />);
    expect(screen.getByText(`"${testimonialsData[0].text}"`)).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(6000);
    });

    expect(screen.getByText(`"${testimonialsData[1].text}"`)).toBeInTheDocument();
  });
});
