import offerReducer from './offer-reducer';
import { setOffer, setNearPlaces, setOfferLoading } from './offer-actions';
import { updateFavorite } from '../offers/offers-actions';
import type { OfferType } from '../../types/offer';
import { mockOffer } from '../../utils/mocks';

describe('offerReducer', () => {
  it('should return initial state', () => {
    const result = offerReducer(undefined, {type: 'UNKNOWN'});
    expect(result).toEqual({offer: null, nearPlaces: [], isOfferLoading: false});
  });

  it('should set offer on setOffer', () => {
    const result = offerReducer(undefined, setOffer(mockOffer));
    expect(result.offer).toEqual(mockOffer);
  });

  it('should set nearPlaces on setNearPlaces', () => {
    const result = offerReducer(undefined, setNearPlaces([mockOffer]));
    expect(result.nearPlaces).toEqual([mockOffer]);
  });

  it('should set isOfferLoading on setOfferLoading', () => {
    const result = offerReducer(undefined, setOfferLoading(true));
    expect(result.isOfferLoading).toBe(true);
  });

  it('should update isFavorite in offer on updateFavorite', () => {
    const state = offerReducer(undefined, setOffer(mockOffer));
    const result = offerReducer(state, updateFavorite({...mockOffer, isFavorite: true}));
    expect(result.offer?.isFavorite).toBe(true);
  });

  it('should update isFavorite in nearPlaces on updateFavorite', () => {
    const state = offerReducer(undefined, setNearPlaces([mockOffer]));
    const result = offerReducer(state, updateFavorite({...mockOffer, isFavorite: true} as OfferType));
    expect(result.nearPlaces[0].isFavorite).toBe(true);
  });
});
