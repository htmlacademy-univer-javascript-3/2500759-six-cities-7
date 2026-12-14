import { configureStore } from '@reduxjs/toolkit';
import { CityName, AuthorizationStatus } from '../const';
import cityReducer from '../store/city/city-reducer';
import offersReducer from '../store/offers/offers-reducer';
import offerReducer from '../store/offer/offer-reducer';
import reviewsReducer from '../store/reviews/reviews-reducer';
import userReducer from '../store/user/user-reducer';
import type { OfferType } from '../types/offer';
import type { ReviewType } from '../types/review';
import type { AuthInfo } from '../types/user';
import type { RootState } from '../store';

export const mockOffer: OfferType = {
  id: '1',
  title: 'Test',
  type: 'apartment',
  price: 100,
  city: {
    name: CityName.Paris,
    location: { latitude: 0, longitude: 0, zoom: 10 },
  },
  location: { latitude: 0, longitude: 0, zoom: 10 },
  isFavorite: false,
  isPremium: false,
  rating: 4,
  previewImage: 'img.jpg',
  bedrooms: 2,
  maxAdults: 3,
  description: 'Test',
  goods: [],
  host: { name: 'Host', avatarUrl: 'img.jpg', isPro: false },
  images: [],
};

export const mockReview: ReviewType = {
  id: '1',
  user: { name: 'Max', avatarUrl: 'img.jpg', isPro: false },
  rating: 4,
  comment: 'Great!',
  date: '2019-04-24',
};

export const mockUser: AuthInfo = {
  email: 'test@test.com',
  token: 'token',
  name: 'Test',
  avatarUrl: 'img.jpg',
  isPro: false,
};

export const mockRootState: RootState = {
  city: { city: CityName.Paris },
  offers: { offers: [], isLoading: false, error: null, favoriteOffers: [] },
  offer: { offer: null, nearPlaces: [], isOfferLoading: false },
  reviews: { reviews: [] },
  user: { authorizationStatus: AuthorizationStatus.Unknown, user: null },
};

export const createMockStore = (preloadedState = mockRootState) =>
  configureStore({
    reducer: {
      city: cityReducer,
      offers: offersReducer,
      offer: offerReducer,
      reviews: reviewsReducer,
      user: userReducer,
    },
    preloadedState,
  });
