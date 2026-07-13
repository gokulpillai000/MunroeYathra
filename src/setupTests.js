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
    div: ({ children, style, ...props }) => {
      const { initial, animate, exit, transition, whileInView, viewport, ...rest } = props;
      return React.createElement('div', { ...rest, style }, children);
    },
    span: ({ children, style, ...props }) => {
      const { initial, animate, exit, transition, whileInView, viewport, ...rest } = props;
      return React.createElement('span', { ...rest, style }, children);
    },
    h1: ({ children, style, ...props }) => {
      const { initial, animate, exit, transition, whileInView, viewport, ...rest } = props;
      return React.createElement('h1', { ...rest, style }, children);
    },
    p: ({ children, style, ...props }) => {
      const { initial, animate, exit, transition, whileInView, viewport, ...rest } = props;
      return React.createElement('p', { ...rest, style }, children);
    },
    section: ({ children, style, ...props }) => {
      const { initial, animate, exit, transition, whileInView, viewport, ...rest } = props;
      return React.createElement('section', { ...rest, style }, children);
    }
  },
  AnimatePresence: ({ children }) => children,
  useScroll: () => ({
    scrollYProgress: {
      get: () => 0,
      onChange: () => () => {},
      on: () => () => {},
      clearListeners: () => {}
    }
  }),
  useTransform: (value, range, output) => {
    return {
      get: () => output[0],
      onChange: () => () => {},
      on: () => () => {}
    };
  }
}));
