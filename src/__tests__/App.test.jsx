import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import App from '../App';

describe('App Routing', () => {
  beforeEach(() => {
    // Reset path back to root before each test run
    window.history.pushState({}, '', '/');
  });

  it('renders default home route placeholder', () => {
    render(<App />);
    expect(screen.getByText('Welcome to Paradise')).toBeInTheDocument();
  });

  it('navigates to about page when URL path is changed to /about', () => {
    window.history.pushState({}, '', '/about');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Our Story' })).toBeInTheDocument();
  });

  it('navigates to activities page when URL path is changed to /activities', () => {
    window.history.pushState({}, '', '/activities');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Island Experiences' })).toBeInTheDocument();
  });

  it('navigates to packages page when URL path is changed to /packages', () => {
    window.history.pushState({}, '', '/packages');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Our Tour Packages' })).toBeInTheDocument();
  });

  it('navigates to package details page when URL path is changed to /packages/:slug', () => {
    window.history.pushState({}, '', '/packages/sunset-canoe-cruise');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Sunset Canoe Cruise' })).toBeInTheDocument();
  });

  it('navigates to gallery page when URL path is changed to /gallery', () => {
    window.history.pushState({}, '', '/gallery');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Media Gallery' })).toBeInTheDocument();
  });

  it('navigates to contact page when URL path is changed to /contact', () => {
    window.history.pushState({}, '', '/contact');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Get In Touch' })).toBeInTheDocument();
  });

  it('navigates to book page when URL path is changed to /book', () => {
    window.history.pushState({}, '', '/book');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Secure Reservation' })).toBeInTheDocument();
  });

  it('navigates to blog page when URL path is changed to /blog', () => {
    window.history.pushState({}, '', '/blog');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument();
  });

  it('navigates to reviews page when URL path is changed to /reviews', () => {
    window.history.pushState({}, '', '/reviews');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Reviews' })).toBeInTheDocument();
  });

  it('navigates to admin page when URL path is changed to /admin', () => {
    window.history.pushState({}, '', '/admin');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Admin Panel' })).toBeInTheDocument();
  });

  it('redirects back to home page when route matches an invalid path', () => {
    window.history.pushState({}, '', '/invalid-path-endpoint');
    render(<App />);
    expect(screen.getByText('Welcome to Paradise')).toBeInTheDocument();
  });
});
