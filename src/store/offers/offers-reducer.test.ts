import offersReducer from './offers-reducer';
import { loadOffersRequest, loadOffersSuccess, loadOffersError, updateFavorite, setFavoriteOffers } from './offers-actions';
import { mockOffer } from '../../utils/mocks';

describe('offersReducer', () => {
  it('should return initial state with unknown action', () => {
    const result = offersReducer(undefined, {type: 'UNKNOWN'});
    expect(result).toEqual({
      offers: [],
      isLoading: false,
      error: null,
      favoriteOffers: [],
    });
  });

  it('should set isLoading true on loadOffersRequest', () => {
    const result = offersReducer(undefined, loadOffersRequest());
    expect(result.isLoading).toBe(true);
  });

  it('should set offers and isLoading false on loadOffersSuccess', () => {
    const result = offersReducer(undefined, loadOffersSuccess([mockOffer]));
    expect(result.offers).toEqual([mockOffer]);
    expect(result.isLoading).toBe(false);
  });

  it('should set error and isLoading false on loadOffersError', () => {
    const result = offersReducer(undefined, loadOffersError('Error'));
    expect(result.error).toBe('Error');
    expect(result.isLoading).toBe(false);
  });

  it('should update isFavorite in offers on updateFavorite', () => {
    const state = { ...offersReducer(undefined, loadOffersSuccess([mockOffer]))};
    const updated = { ...mockOffer, isFavorite: true};
    const result = offersReducer(state, updateFavorite(updated));
    expect(result.offers[0].isFavorite).toBe(true);
  });

  it('should add to favoriteOffers on updateFavorite with isFavorite true', () => {
    const updated = {...mockOffer, isFavorite: true};
    const result = offersReducer(undefined, updateFavorite(updated));
    expect(result.favoriteOffers).toHaveLength(1);
    expect(result.favoriteOffers[0].id).toBe('1');
  });

  it('should remove from favoriteOffers on updateFavorite with isFavorite false', () => {
    const withFavorite = offersReducer(undefined, updateFavorite({...mockOffer, isFavorite: true}));
    const result = offersReducer(withFavorite, updateFavorite({...mockOffer, isFavorite: false}));
    expect(result.favoriteOffers).toHaveLength(0);
  });

  it('should set favoriteOffers on setFavoriteOffers', () => {
    const result = offersReducer(undefined, setFavoriteOffers([mockOffer]));
    expect(result.favoriteOffers).toEqual([mockOffer]);
  });
});
