import { createAction } from '@reduxjs/toolkit';
import type { ReviewType } from '../../types/review';

export const setReviews = createAction<ReviewType[]>('reviews/set-reviews');
export const addReview = createAction<ReviewType>('reviews/add-review');
