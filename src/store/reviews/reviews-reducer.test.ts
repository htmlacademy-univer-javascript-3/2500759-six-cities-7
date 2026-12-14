import reviewsReducer from './reviews-reducer';
import { setReviews, addReview } from './reviews-actions';
import { mockReview } from '../../utils/mocks';

describe('reviewsReducer', () => {
  it('should return initial state', () => {
    const result = reviewsReducer(undefined, {type: 'UNKNOWN'});
    expect(result).toEqual({ reviews: [] });
  });

  it('should set reviews on setReviews', () => {
    const result = reviewsReducer(undefined, setReviews([mockReview]));
    expect(result.reviews).toEqual([mockReview]);
  });

  it('should add review on addReview', () => {
    const state = reviewsReducer(undefined, setReviews([]));
    const result = reviewsReducer(state, addReview(mockReview));
    expect(result.reviews).toHaveLength(1);
    expect(result.reviews[0]).toEqual(mockReview);
  });
});
