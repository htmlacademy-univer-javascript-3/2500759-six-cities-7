import { configureStore } from '@reduxjs/toolkit';
import type { ThunkAction } from '@reduxjs/toolkit';
import type { AnyAction } from 'redux';
import type { AxiosInstance } from 'axios';
import cityReducer from './city/city-reducer';
import offersReducer from './offers/offers-reducer';
import offerReducer from './offer/offer-reducer';
import reviewsReducer from './reviews/reviews-reducer';
import userReducer from './user/user-reducer';
import { api } from '../api';

export const store = configureStore({
  reducer: {
    city: cityReducer,
    offers: offersReducer,
    offer: offerReducer,
    reviews: reviewsReducer,
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: { extraArgument: api },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  AxiosInstance,
  AnyAction
>;
