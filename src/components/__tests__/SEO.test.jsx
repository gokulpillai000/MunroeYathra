import { render } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import SEO from '../SEO';

describe('SEO Component', () => {
  beforeEach(() => {
    // Reset document head elements
    document.title = '';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.remove();
    }
  });

  it('should update document.title with the title prop', () => {
    render(<SEO title="Test Title" description="Test Description" />);
    expect(document.title).toBe('Test Title');
  });

  it('should create a meta description tag if it does not exist', () => {
    expect(document.querySelector('meta[name="description"]')).toBeNull();
    render(<SEO title="Test Title" description="Test Description" />);
    const meta = document.querySelector('meta[name="description"]');
    expect(meta).not.toBeNull();
    expect(meta.getAttribute('content')).toBe('Test Description');
  });

  it('should update the existing meta description content if it already exists', () => {
    const existingMeta = document.createElement('meta');
    existingMeta.name = 'description';
    existingMeta.setAttribute('content', 'Old Description');
    document.head.appendChild(existingMeta);

    render(<SEO title="Test Title" description="New Description" />);
    const meta = document.querySelector('meta[name="description"]');
    expect(meta).not.toBeNull();
    expect(meta.getAttribute('content')).toBe('New Description');
  });
});
