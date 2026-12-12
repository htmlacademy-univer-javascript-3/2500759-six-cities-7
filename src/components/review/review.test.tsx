import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Review from './review';
import { mockReview } from '../../utils/mocks';

describe('Review', () => {
  it('should render user name', () => {
    render(<Review review={mockReview} />);
    expect(screen.getByText('Max')).toBeInTheDocument();
  });

  it('should render comment text', () => {
    render(<Review review={mockReview} />);
    expect(screen.getByText('Great!')).toBeInTheDocument();
  });

  it('should render rating', () => {
    render(<Review review={mockReview} />);
    expect(screen.getByText('Rating')).toBeInTheDocument();
  });
});
