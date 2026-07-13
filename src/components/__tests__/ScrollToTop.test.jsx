import { render } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route, Link } from 'react-router-dom';
import ScrollToTop from '../ScrollToTop';
import userEvent from '@testing-library/user-event';

describe('ScrollToTop Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should call window.scrollTo(0, 0) on initial render', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <ScrollToTop />
      </MemoryRouter>
    );

    expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
    expect(window.scrollTo).toHaveBeenCalledTimes(1);
  });

  it('should call window.scrollTo(0, 0) when the route pathname changes', async () => {
    const user = userEvent.setup();
    const { getByText } = render(
      <MemoryRouter initialEntries={['/']}>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Link to="/other">Go to Other</Link>} />
          <Route path="/other" element={<div>Other Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
    expect(window.scrollTo).toHaveBeenCalledTimes(1);

    const link = getByText('Go to Other');
    await user.click(link);

    expect(window.scrollTo).toHaveBeenCalledTimes(2);
  });
});
