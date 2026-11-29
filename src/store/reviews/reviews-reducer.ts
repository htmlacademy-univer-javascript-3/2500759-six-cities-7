import { createReducer } from '@reduxjs/toolkit';
import type { ReviewType } from '../../types/review';
import { setReviews, addReview } from './reviews-actions';

type ReviewsState = {
  reviews: ReviewType[];
};

const initialState: ReviewsState = {
  reviews: [],
};

const reviewsReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(setReviews, (state, action) => {
      state.reviews = action.payload;
    })
    .addCase(addReview, (state, action) => {
      state.reviews.push(action.payload);
    });
});

export default reviewsReducer;
