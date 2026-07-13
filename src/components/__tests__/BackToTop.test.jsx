import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import BackToTop from '../BackToTop';

describe('BackToTop Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.scrollY = 0;
  });

  it('is hidden initially and displays on scroll past threshold', () => {
    render(<BackToTop />);

    expect(screen.queryByTestId('back-to-top')).not.toBeInTheDocument();

    act(() => {
      window.scrollY = 400;
      fireEvent.scroll(window);
    });

    expect(screen.getByTestId('back-to-top')).toBeInTheDocument();

    act(() => {
      window.scrollY = 100;
      fireEvent.scroll(window);
    });

    expect(screen.queryByTestId('back-to-top')).not.toBeInTheDocument();
  });

  it('scrolls window to top on click', () => {
    const scrollToMock = vi.fn();
    window.scrollTo = scrollToMock;

    render(<BackToTop />);

    act(() => {
      window.scrollY = 500;
      fireEvent.scroll(window);
    });

    const button = screen.getByTestId('back-to-top');
    fireEvent.click(button);

    expect(scrollToMock).toHaveBeenCalledWith({
      top: 0,
      behavior: 'smooth'
    });
  });
});
