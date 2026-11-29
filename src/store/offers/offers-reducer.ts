import { createReducer } from '@reduxjs/toolkit';
import type { OfferType } from '../../types/offer';
import { loadOffersRequest, loadOffersSuccess, loadOffersError } from './offers-actions';

type OffersState = {
  offers: OfferType[];
  isLoading: boolean;
  error: string | null;
};

const initialState: OffersState = {
  offers: [],
  isLoading: false,
  error: null,
};

const offersReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(loadOffersRequest, (state) => {
      state.isLoading = true;
    })
    .addCase(loadOffersSuccess, (state, action) => {
      state.offers = action.payload;
      state.isLoading = false;
    })
    .addCase(loadOffersError, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
});

export default offersReducer;
