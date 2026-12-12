import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ReviewList from './review-list';
import { mockReview } from '../../utils/mocks';

describe('ReviewList', () => {
  it('should render reviews title with count', () => {
    render(<ReviewList reviews={[mockReview]} />);
    expect(screen.getByText(/Reviews/)).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('should render empty list', () => {
    render(<ReviewList reviews={[]} />);
    expect(screen.getByText(/Reviews/)).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('should render each review', () => {
    render(<ReviewList reviews={[mockReview]} />);
    expect(screen.getByText('Max')).toBeInTheDocument();
    expect(screen.getByText('Great!')).toBeInTheDocument();
  });
});
