import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Lightbox from '../Lightbox';

const mockImages = [
  { src: 'img1.jpg', caption: 'Caption 1' },
  { src: 'img2.jpg', caption: 'Caption 2' },
  { src: 'img3.jpg', caption: 'Caption 3' }
];

describe('Lightbox Component', () => {
  const setActiveIndex = vi.fn();
  const onClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders nothing when activeIndex is null', () => {
    const { container } = render(
      <Lightbox 
        images={mockImages} 
        activeIndex={null} 
        setActiveIndex={setActiveIndex} 
        onClose={onClose} 
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders active image and navigation controls', () => {
    render(
      <Lightbox 
        images={mockImages} 
        activeIndex={1} 
        setActiveIndex={setActiveIndex} 
        onClose={onClose} 
      />
    );

    expect(screen.getByAltText('Caption 2')).toBeInTheDocument();
    expect(screen.getByText('Caption 2')).toBeInTheDocument();
    expect(screen.getByLabelText('Close lightbox')).toBeInTheDocument();
    expect(screen.getByLabelText('Previous image')).toBeInTheDocument();
    expect(screen.getByLabelText('Next image')).toBeInTheDocument();
  });

  it('triggers onClose when close button or background overlay is clicked', () => {
    const { getByTestId } = render(
      <Lightbox 
        images={mockImages} 
        activeIndex={0} 
        setActiveIndex={setActiveIndex} 
        onClose={onClose} 
      />
    );

    fireEvent.click(screen.getByLabelText('Close lightbox'));
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.click(getByTestId('lightbox'));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('triggers setActiveIndex when next/prev arrows are clicked', () => {
    render(
      <Lightbox 
        images={mockImages} 
        activeIndex={1} 
        setActiveIndex={setActiveIndex} 
        onClose={onClose} 
      />
    );

    fireEvent.click(screen.getByLabelText('Next image'));
    expect(setActiveIndex).toHaveBeenCalledWith(expect.any(Function));
    const updaterNext = setActiveIndex.mock.calls[0][0];
    expect(updaterNext(1)).toBe(2);

    fireEvent.click(screen.getByLabelText('Previous image'));
    const updaterPrev = setActiveIndex.mock.calls[1][0];
    expect(updaterPrev(1)).toBe(0);
  });

  it('triggers keyboard events', () => {
    render(
      <Lightbox 
        images={mockImages} 
        activeIndex={1} 
        setActiveIndex={setActiveIndex} 
        onClose={onClose} 
      />
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(setActiveIndex).toHaveBeenCalled();
    const updaterRight = setActiveIndex.mock.calls[0][0];
    expect(updaterRight(1)).toBe(2);

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    const updaterLeft = setActiveIndex.mock.calls[1][0];
    expect(updaterLeft(1)).toBe(0);
  });

  it('uses default alt text when image caption is missing', () => {
    const noCaptionImages = [{ src: 'img.jpg' }];
    render(
      <Lightbox 
        images={noCaptionImages} 
        activeIndex={0} 
        setActiveIndex={setActiveIndex} 
        onClose={onClose} 
      />
    );
    expect(screen.getByAltText('Gallery visual')).toBeInTheDocument();
  });
});
