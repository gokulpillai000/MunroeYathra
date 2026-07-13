import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import FAQ, { faqData } from '../FAQ';

describe('FAQ Component', () => {
  it('renders all questions correctly', () => {
    render(<FAQ />);
    faqData.forEach(item => {
      expect(screen.getByText(item.question)).toBeInTheDocument();
    });
  });

  it('toggles question open and closed on click', () => {
    render(<FAQ />);

    expect(screen.queryByText(faqData[0].answer)).not.toBeInTheDocument();

    const questionButton = screen.getByText(faqData[0].question);

    fireEvent.click(questionButton);
    expect(screen.getByText(faqData[0].answer)).toBeInTheDocument();

    fireEvent.click(questionButton);
    expect(screen.queryByText(faqData[0].answer)).not.toBeInTheDocument();
  });

  it('closes active question when another question is clicked', () => {
    render(<FAQ />);

    const firstQuestion = screen.getByText(faqData[0].question);
    const secondQuestion = screen.getByText(faqData[1].question);

    fireEvent.click(firstQuestion);
    expect(screen.getByText(faqData[0].answer)).toBeInTheDocument();
    expect(screen.queryByText(faqData[1].answer)).not.toBeInTheDocument();

    fireEvent.click(secondQuestion);
    expect(screen.getByText(faqData[1].answer)).toBeInTheDocument();
    expect(screen.queryByText(faqData[0].answer)).not.toBeInTheDocument();
  });
});
