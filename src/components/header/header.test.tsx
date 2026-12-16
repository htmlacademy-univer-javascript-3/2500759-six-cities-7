import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import userEvent from '@testing-library/user-event';
import { createMockStore, mockRootState, mockUser, mockOffer } from '../../utils/mocks';
import Header from './header';
import { AuthorizationStatus } from '../../const';

describe('Header', () => {
  it('should render Sign in for guest', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText(/Sign in/i)).toBeInTheDocument();
  });

  it('should render user email for authorized user', () => {
    const store = createMockStore({
      ...mockRootState,
      user: { authorizationStatus: AuthorizationStatus.Auth, user: mockUser },
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText(mockUser.email)).toBeInTheDocument();
  });

  it('should call sign out on Sign out click', async () => {
    const store = createMockStore({
      ...mockRootState,
      user: { authorizationStatus: AuthorizationStatus.Auth, user: mockUser },
    });
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );

    await act(async () => {
      await user.click(screen.getByText(/Sign out/i));
    });

    expect(store.getState().user.authorizationStatus).toBe(AuthorizationStatus.NoAuth);
  });

  it('should clear favoriteOffers on sign out', async () => {
    const store = createMockStore({
      ...mockRootState,
      user: { authorizationStatus: AuthorizationStatus.Auth, user: mockUser },
      offers: { ...mockRootState.offers, favoriteOffers: [mockOffer] },
    });
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );

    await act(async () => {
      await user.click(screen.getByText(/Sign out/i));
    });

    expect(store.getState().offers.favoriteOffers).toHaveLength(0);
  });

  it('should remove six-cities-token from localStorage on sign out', async () => {
    localStorage.setItem('six-cities-token', 'test-token');
    const store = createMockStore({
      ...mockRootState,
      user: { authorizationStatus: AuthorizationStatus.Auth, user: mockUser },
    });
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );

    await act(async () => {
      await user.click(screen.getByText(/Sign out/i));
    });

    expect(localStorage.getItem('six-cities-token')).toBeNull();
  });
});
