import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import About from '../About';

describe('About Page', () => {
  it('renders hero title, content story, and values sections', () => {
    render(<About />);

    expect(screen.getByTestId('about-hero')).toBeInTheDocument();
    expect(screen.getByTestId('about-content')).toBeInTheDocument();
    expect(screen.getByTestId('about-values')).toBeInTheDocument();

    expect(screen.getByText('Who We Are')).toBeInTheDocument();
    expect(screen.getByText('Eco-Tourism First')).toBeInTheDocument();
    expect(screen.getByText('Local Empowerment')).toBeInTheDocument();
    expect(screen.getByText('Cultural Integrity')).toBeInTheDocument();
  });
});
