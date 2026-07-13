import '@testing-library/jest-dom';
import { vi } from 'vitest';
import React from 'react';

// Mock window.scrollTo since jsdom doesn't implement it
window.scrollTo = vi.fn();

// Mock IntersectionObserver since it's commonly used by animations/lazy-loading libraries but not implemented in jsdom
global.IntersectionObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}));

// Mock framer-motion using React.createElement to avoid JSX parse errors in .js files
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => {
      const { initial, animate, exit, transition, whileInView, viewport, ...rest } = props;
      return React.createElement('div', rest, children);
    },
    span: ({ children, ...props }) => {
      const { initial, animate, exit, transition, whileInView, viewport, ...rest } = props;
      return React.createElement('span', rest, children);
    },
    h1: ({ children, ...props }) => {
      const { initial, animate, exit, transition, whileInView, viewport, ...rest } = props;
      return React.createElement('h1', rest, children);
    },
    p: ({ children, ...props }) => {
      const { initial, animate, exit, transition, whileInView, viewport, ...rest } = props;
      return React.createElement('p', rest, children);
    },
    section: ({ children, ...props }) => {
      const { initial, animate, exit, transition, whileInView, viewport, ...rest } = props;
      return React.createElement('section', rest, children);
    }
  },
  AnimatePresence: ({ children }) => children
}));
