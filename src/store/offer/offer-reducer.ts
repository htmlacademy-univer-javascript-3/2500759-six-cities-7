import { createReducer } from '@reduxjs/toolkit';
import type { OfferType } from '../../types/offer';
import type { OfferPreviewType } from '../../types/offer-preview';
import { setOffer, setNearPlaces, setOfferLoading } from './offer-actions';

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
    });
});

export default offerReducer;
