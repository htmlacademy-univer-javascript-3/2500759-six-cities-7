import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ReviewList from './review-list';
import { mockReview } from '../../utils/mocks';
import type { ReviewType } from '../../types/review';

const createReview = (id: string, date: string, comment: string): ReviewType => ({
  ...mockReview,
  id,
  date,
  comment,
});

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

  it('should sort reviews from new to old', () => {
    const oldReview = createReview('1', '2019-01-01', 'Old review');
    const newReview = createReview('2', '2023-01-01', 'New review');
    render(<ReviewList reviews={[oldReview, newReview]} />);
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('New review');
    expect(items[1]).toHaveTextContent('Old review');
  });

  it('should show no more than 10 reviews', () => {
    const reviews = Array.from({ length: 15 }, (_, i) =>
      createReview(String(i), `2020-01-${String(i + 1).padStart(2, '0')}`, `Review ${i}`)
    );
    render(<ReviewList reviews={reviews} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(10);
  });
});
