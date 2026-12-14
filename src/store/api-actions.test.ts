import { describe, it, expect, vi } from 'vitest';
import { loadOffers, fetchOffer, fetchNearPlaces, fetchReviews, postReview, fetchFavoriteOffers, toggleFavorite } from './api-actions';
import { loadOffersRequest, loadOffersSuccess, loadOffersError, setFavoriteOffers, updateFavorite } from './offers/offers-actions';
import { setOffer, setOfferLoading, setNearPlaces } from './offer/offer-actions';
import { setReviews, addReview } from './reviews/reviews-actions';
import { mockOffer, mockReview, mockRootState } from '../utils/mocks';

describe('loadOffers', () => {
  it('should dispatch loadOffersRequest and loadOffersSuccess on success', async () => {
    const api = { get: vi.fn().mockResolvedValue({ data: [mockOffer] }) };
    const dispatch = vi.fn();

    loadOffers()(dispatch, () => mockRootState, api as never);

    await vi.waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(loadOffersRequest());
      expect(dispatch).toHaveBeenCalledWith(loadOffersSuccess([mockOffer]));
    });
  });

  it('should dispatch loadOffersError on failure', async () => {
    const api = { get: vi.fn().mockRejectedValue(new Error('Network error')) };
    const dispatch = vi.fn();

    loadOffers()(dispatch, () => mockRootState, api as never);

    await vi.waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(loadOffersRequest());
      expect(dispatch).toHaveBeenCalledWith(loadOffersError('Network error'));
    });
  });
});

describe('fetchOffer', () => {
  it('should dispatch setOffer on success', async () => {
    const api = { get: vi.fn().mockResolvedValue({ data: mockOffer }) };
    const dispatch = vi.fn();

    fetchOffer('1')(dispatch, () => mockRootState, api as never);

    await vi.waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(setOfferLoading(true));
      expect(dispatch).toHaveBeenCalledWith(setOffer(mockOffer));
      expect(dispatch).toHaveBeenCalledWith(setOfferLoading(false));
    });
  });

  it('should dispatch setOffer(null) on failure', async () => {
    const api = { get: vi.fn().mockRejectedValue(new Error('404')) };
    const dispatch = vi.fn();

    fetchOffer('1')(dispatch, () => mockRootState, api as never);

    await vi.waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(setOfferLoading(true));
      expect(dispatch).toHaveBeenCalledWith(setOffer(null));
      expect(dispatch).toHaveBeenCalledWith(setOfferLoading(false));
    });
  });
});

describe('fetchNearPlaces', () => {
  it('should dispatch setNearPlaces on success', async () => {
    const api = { get: vi.fn().mockResolvedValue({ data: [mockOffer] }) };
    const dispatch = vi.fn();

    fetchNearPlaces('1')(dispatch, () => mockRootState, api as never);

    await vi.waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(setNearPlaces([mockOffer]));
    });
  });

  it('should dispatch setNearPlaces([]) on failure', async () => {
    const api = { get: vi.fn().mockRejectedValue(new Error('Error')) };
    const dispatch = vi.fn();

    fetchNearPlaces('1')(dispatch, () => mockRootState, api as never);

    await vi.waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(setNearPlaces([]));
    });
  });
});

describe('fetchReviews', () => {
  it('should dispatch setReviews on success', async () => {
    const api = { get: vi.fn().mockResolvedValue({ data: [mockReview] }) };
    const dispatch = vi.fn();

    fetchReviews('1')(dispatch, () => mockRootState, api as never);

    await vi.waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(setReviews([mockReview]));
    });
  });

  it('should dispatch setReviews([]) on failure', async () => {
    const api = { get: vi.fn().mockRejectedValue(new Error('Error')) };
    const dispatch = vi.fn();

    fetchReviews('1')(dispatch, () => mockRootState, api as never);

    await vi.waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(setReviews([]));
    });
  });
});

describe('postReview', () => {
  it('should dispatch addReview on success and return true', async () => {
    const api = { post: vi.fn().mockResolvedValue({ data: mockReview }) };
    const dispatch = vi.fn();

    const result = await postReview({ offerId: '1', comment: 'Great!', rating: 4 })(
      dispatch,
      () => mockRootState,
      api as never
    );

    expect(dispatch).toHaveBeenCalledWith(addReview(mockReview));
    expect(result).toBe(true);
  });

  it('should return false on failure', async () => {
    const api = { post: vi.fn().mockRejectedValue(new Error('Error')) };
    const dispatch = vi.fn();

    const result = await postReview({ offerId: '1', comment: 'Great!', rating: 4 })(
      dispatch,
      () => mockRootState,
      api as never
    );

    expect(result).toBe(false);
  });
});

describe('fetchFavoriteOffers', () => {
  it('should dispatch setFavoriteOffers on success', async () => {
    const api = { get: vi.fn().mockResolvedValue({ data: [mockOffer] }) };
    const dispatch = vi.fn();

    fetchFavoriteOffers()(dispatch, () => mockRootState, api as never);

    await vi.waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(setFavoriteOffers([mockOffer]));
    });
  });

  it('should dispatch setFavoriteOffers([]) on failure', async () => {
    const api = { get: vi.fn().mockRejectedValue(new Error('Error')) };
    const dispatch = vi.fn();

    fetchFavoriteOffers()(dispatch, () => mockRootState, api as never);

    await vi.waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(setFavoriteOffers([]));
    });
  });
});

describe('toggleFavorite', () => {
  it('should dispatch updateFavorite on success and return true', async () => {
    const updatedOffer = { ...mockOffer, isFavorite: true };
    const api = { post: vi.fn().mockResolvedValue({ data: updatedOffer }) };
    const dispatch = vi.fn();

    const result = await toggleFavorite('1', true)(
      dispatch,
      () => mockRootState,
      api as never
    );

    expect(dispatch).toHaveBeenCalledWith(updateFavorite(updatedOffer));
    expect(result).toBe(true);
  });

  it('should return false on failure', async () => {
    const api = { post: vi.fn().mockRejectedValue(new Error('Error')) };
    const dispatch = vi.fn();

    const result = await toggleFavorite('1', true)(
      dispatch,
      () => mockRootState,
      api as never
    );

    expect(result).toBe(false);
  });
});
