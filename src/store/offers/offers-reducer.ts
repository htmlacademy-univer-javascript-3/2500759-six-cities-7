import { createReducer } from '@reduxjs/toolkit';
import type { OfferType } from '../../types/offer';
import { loadOffersRequest, loadOffersSuccess, loadOffersError, updateFavorite, setFavoriteOffers } from './offers-actions';

type OffersState = {
  offers: OfferType[];
  isLoading: boolean;
  error: string | null;
  favoriteOffers: OfferType[];
};

const initialState: OffersState = {
  offers: [],
  isLoading: false,
  error: null,
  favoriteOffers: [],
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
    })
    .addCase(updateFavorite, (state, action) => {
      const updated = action.payload;
      const offer = state.offers.find((o) => o.id === updated.id);
      if (offer) {
        offer.isFavorite = updated.isFavorite;
      }

      if (updated.isFavorite) {
        const exists = state.favoriteOffers.some((o) => o.id === updated.id);
        if (!exists) {
          state.favoriteOffers.push(updated);
        }
      } else {
        state.favoriteOffers = state.favoriteOffers.filter((o) => o.id !== updated.id);
      }
    })
    .addCase(setFavoriteOffers, (state, action) => {
      state.favoriteOffers = action.payload;
    });
});

export default offersReducer;
