import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { createMockStore, mockOffer, mockRootState } from '../../../utils/mocks';
import OfferPage from './offer-screen';
import { AppRoute, AuthorizationStatus } from '../../../const';

vi.mock('../../../store/api-actions', () => ({
  fetchOffer: vi.fn(() => () => Promise.resolve()),
  fetchNearPlaces: vi.fn(() => () => Promise.resolve()),
  fetchReviews: vi.fn(() => () => Promise.resolve()),
  toggleFavorite: vi.fn(() => () => Promise.resolve(true)),
}));

const offerWithData = {
  ...mockOffer,
  type: 'apartment',
  bedrooms: 1,
  maxAdults: 1,
  images: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg', '8.jpg'],
};

describe('OfferPage', () => {
  it('should render capitalized type', () => {
    const store = createMockStore({
      ...mockRootState,
      offer: { offer: offerWithData, nearPlaces: [], isOfferLoading: false },
      user: { authorizationStatus: AuthorizationStatus.NoAuth, user: null },
    });
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/offer/1']}>
          <Routes>
            <Route path={AppRoute.Offer} element={<OfferPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText('Apartment')).toBeInTheDocument();
  });

  it('should render singular bedroom and adult', () => {
    const store = createMockStore({
      ...mockRootState,
      offer: { offer: offerWithData, nearPlaces: [], isOfferLoading: false },
      user: { authorizationStatus: AuthorizationStatus.NoAuth, user: null },
    });
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/offer/1']}>
          <Routes>
            <Route path={AppRoute.Offer} element={<OfferPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText('1 Bedroom')).toBeInTheDocument();
    expect(screen.getByText('Max 1 adult')).toBeInTheDocument();
  });

  it('should render plural bedrooms and adults', () => {
    const store = createMockStore({
      ...mockRootState,
      offer: { offer: { ...offerWithData, bedrooms: 3, maxAdults: 4 }, nearPlaces: [], isOfferLoading: false },
      user: { authorizationStatus: AuthorizationStatus.NoAuth, user: null },
    });
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/offer/1']}>
          <Routes>
            <Route path={AppRoute.Offer} element={<OfferPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText('3 Bedrooms')).toBeInTheDocument();
    expect(screen.getByText('Max 4 adults')).toBeInTheDocument();
  });

  it('should render no more than 6 images', () => {
    const store = createMockStore({
      ...mockRootState,
      offer: { offer: offerWithData, nearPlaces: [], isOfferLoading: false },
      user: { authorizationStatus: AuthorizationStatus.NoAuth, user: null },
    });
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/offer/1']}>
          <Routes>
            <Route path={AppRoute.Offer} element={<OfferPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(document.querySelectorAll('.offer__image')).toHaveLength(6);
  });
});
