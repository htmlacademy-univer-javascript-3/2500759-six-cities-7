import { act, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import userEvent from '@testing-library/user-event';
import { createMockStore, mockOffer, mockRootState } from '../../../utils/mocks';
import Card from './card';
import { AppRoute, AuthorizationStatus } from '../../../const';

vi.mock('../../../store/api-actions', () => ({toggleFavorite: vi.fn(() => () => Promise.resolve(true)),}));

describe('Card', () => {
  it('should render offer title and price', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Card offer={mockOffer} />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText(mockOffer.title)).toBeInTheDocument();
    expect(screen.getByText(`€${mockOffer.price}`)).toBeInTheDocument();
  });

  it('should render Premium mark for premium offer', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Card offer={{ ...mockOffer, isPremium: true }} />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText('Premium')).toBeInTheDocument();
  });

  it('should call toggleFavorite on bookmark click (Auth)', async () => {
    const store = createMockStore({
      ...mockRootState,
      user: { authorizationStatus: AuthorizationStatus.Auth, user: null },
    });
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Card offer={mockOffer} />
        </MemoryRouter>
      </Provider>
    );

    await user.click(screen.getByRole('button'));
  });

  it('should redirect to /login on bookmark click (NoAuth)', async () => {
    const store = createMockStore({
      ...mockRootState,
      user: { authorizationStatus: AuthorizationStatus.NoAuth, user: null },
    });
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/']}>
          <Routes>
            <Route path="/" element={<Card offer={mockOffer} />} />
            <Route path={AppRoute.Login} element={<div>Login page</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    await act(async () => {
      await user.click(screen.getByRole('button'));
    });

    expect(screen.getByText('Login page')).toBeInTheDocument();
  });

  it('should round rating in stars', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Card offer={{ ...mockOffer, rating: 3.1 }} />
        </MemoryRouter>
      </Provider>
    );
    const stars = document.querySelector('.place-card__stars span') as HTMLElement;
    expect(stars.style.width).toBe('60%');
  });
});
