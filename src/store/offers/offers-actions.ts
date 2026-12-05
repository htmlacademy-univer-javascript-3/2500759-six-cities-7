import { createAction } from '@reduxjs/toolkit';
import type { OfferType } from '../../types/offer';

export const loadOffersRequest = createAction('offers/load-request');
export const loadOffersSuccess = createAction<OfferType[]>('offers/load-success');
export const loadOffersError = createAction<string>('offers/load-error');
export const updateFavorite = createAction<OfferType>('offers/update-favorite');
export const setFavoriteOffers = createAction<OfferType[]>('offers/set-favorite-offers');
