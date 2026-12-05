import { createReducer } from '@reduxjs/toolkit';
import type { OfferType } from '../../types/offer';
import type { OfferPreviewType } from '../../types/offer-preview';
import { setOffer, setNearPlaces, setOfferLoading } from './offer-actions';
import { updateFavorite } from '../offers/offers-actions';

type OfferState = {
  offer: OfferType | null;
  nearPlaces: OfferPreviewType[];
  isOfferLoading: boolean;
};

const initialState: OfferState = {
  offer: null,
  nearPlaces: [],
  isOfferLoading: false,
};

const offerReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(setOffer, (state, action) => {
      state.offer = action.payload;
    })
    .addCase(setNearPlaces, (state, action) => {
      state.nearPlaces = action.payload;
    })
    .addCase(setOfferLoading, (state, action) => {
      state.isOfferLoading = action.payload;
    })
    .addCase(updateFavorite, (state, action) => {
      const updated = action.payload;

      if (state.offer && state.offer.id === updated.id) {
        state.offer.isFavorite = updated.isFavorite;
      }

      const near = state.nearPlaces.find((o) => o.id === updated.id);
      if (near) {
        near.isFavorite = updated.isFavorite;
      }
    });
});

export default offerReducer;
