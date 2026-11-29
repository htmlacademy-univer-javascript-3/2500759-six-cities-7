import { createAction } from '@reduxjs/toolkit';
import type { OfferType } from '../../types/offer';
import type { OfferPreviewType } from '../../types/offer-preview';

export const setOffer = createAction<OfferType | null>('offer/set-offer');
export const setNearPlaces = createAction<OfferPreviewType[]>('offer/set-near-places');
export const setOfferLoading = createAction<boolean>('offer/set-offer-loading');
