import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { createMockStore, mockRootState, mockUser, mockOffer } from '../../utils/mocks';
import MainPage from '../pages/main-screen/main-screen';
import NotFoundPage from '../pages/not-found-screen/not-found-screen';
import LoginPage from '../pages/login-screen/login-screen';
import FavoritesPage from '../pages/favorites-screen/favorites-screen';
import OfferPage from '../pages/offer-screen/offer-screen';
import { AppRoute, AuthorizationStatus } from '../../const';

vi.mock('../../store/api-actions', () => ({
  fetchFavoriteOffers: () => () => Promise.resolve(),
  toggleFavorite: () => () => Promise.resolve(true),
  loadOffers: () => () => Promise.resolve(),
  checkAuth: () => () => Promise.resolve(),
  fetchOffer: () => () => Promise.resolve(),
  fetchNearPlaces: () => () => Promise.resolve(),
  fetchReviews: () => () => Promise.resolve(),
  postReview: () => () => Promise.resolve(),
  login: () => () => Promise.resolve(false),
}));

describe('Routing', () => {
  it('should render MainPage on /', () => {
    const store = createMockStore({
      ...mockRootState,
      offers: { ...mockRootState.offers, offers: [mockOffer] },
    });
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/']}>
          <Routes>
            <Route path={AppRoute.Main} element={<MainPage />} />
            <Route path={AppRoute.NotFound} element={<NotFoundPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText(/place to stay/i)).toBeInTheDocument();
  });

  it('should render LoginPage on /login', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/login']}>
          <Routes>
            <Route path={AppRoute.Login} element={<LoginPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();
  });

  it('should render FavoritesPage on /favorites for authorized user', () => {
    const store = createMockStore({
      ...mockRootState,
      user: { authorizationStatus: AuthorizationStatus.Auth, user: mockUser },
      offers: { ...mockRootState.offers, favoriteOffers: [mockOffer] },
    });
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/favorites']}>
          <Routes>
            <Route path={AppRoute.Favorites} element={<FavoritesPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText(/Saved listing/i)).toBeInTheDocument();
  });

  it('should render OfferPage on /offer/:id', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/offer/1']}>
          <Routes>
            <Route path={AppRoute.Offer} element={<OfferPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
  });

  it('should render NotFoundPage on unknown route', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/unknown']}>
          <Routes>
            <Route path={AppRoute.NotFound} element={<NotFoundPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText(/404 Not Found/)).toBeInTheDocument();
  });
});
