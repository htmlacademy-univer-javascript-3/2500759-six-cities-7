import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { createMockStore, mockRootState } from '../../utils/mocks';
import PrivateRoute from './private-route';
import { AppRoute, AuthorizationStatus } from '../../const';

describe('PrivateRoute', () => {
  it('should render Loader when status is Unknown', () => {
    const store = createMockStore({
      ...mockRootState,
      user: { authorizationStatus: AuthorizationStatus.Unknown, user: null },
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <PrivateRoute>
            <div>Protected content</div>
          </PrivateRoute>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  it('should render children when status is Auth', () => {
    const store = createMockStore({
      ...mockRootState,
      user: { authorizationStatus: AuthorizationStatus.Auth, user: null },
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <PrivateRoute>
            <div>Protected content</div>
          </PrivateRoute>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText('Protected content')).toBeInTheDocument();
  });

  it('should redirect to /login when status is NoAuth', () => {
    const store = createMockStore({
      ...mockRootState,
      user: { authorizationStatus: AuthorizationStatus.NoAuth, user: null },
    });
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/favorites']}>
          <Routes>
            <Route
              path="/favorites"
              element={
                <PrivateRoute>
                  <div>Protected content</div>
                </PrivateRoute>
              }
            />
            <Route path={AppRoute.Login} element={<div>Login page</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText('Login page')).toBeInTheDocument();
    expect(screen.queryByText('Protected content')).not.toBeInTheDocument();
  });
});
