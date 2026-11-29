import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../index';

const selectOffers = (state: RootState) => state.offers.offers;
const selectCity = (state: RootState) => state.city.city;

export const selectFilteredOffers = createSelector(
  [selectOffers, selectCity],
  (offers, city) => offers.filter((offer) => offer.city.name === city)
);

export const selectFavoriteOffers = createSelector(
  [selectOffers],
  (offers) => offers.filter((offer) => offer.isFavorite)
);

export const selectFavoriteCount = createSelector(
  [selectFavoriteOffers],
  (favorites) => favorites.length
);
