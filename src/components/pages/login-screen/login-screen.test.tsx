import { act, render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import userEvent from '@testing-library/user-event';
import { createMockStore, mockRootState, mockUser } from '../../../utils/mocks';
import LoginPage from './login-screen';
import { AppRoute, AuthorizationStatus, CityName } from '../../../const';

vi.mock('../../../store/api-actions', () => ({login: vi.fn(() => () => Promise.resolve(false)),}));

describe('LoginPage', () => {
  it('should render form fields', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
  });

  it('should show error on failed login', async () => {
    const store = createMockStore();
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    );

    await act(async () => {
      await user.type(screen.getByPlaceholderText('Email'), 'test@test.com');
      await user.type(screen.getByPlaceholderText('Password'), 'password1');
      await user.click(screen.getByRole('button', { name: /sign in/i }));
    });

    expect(screen.getByText(/Неверный email или пароль/i)).toBeInTheDocument();
  });

  it('should redirect to main when authorized', () => {
    const store = createMockStore({
      ...mockRootState,
      user: { authorizationStatus: AuthorizationStatus.Auth, user: mockUser },
    });
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/login']}>
          <Routes>
            <Route path={AppRoute.Login} element={<LoginPage />} />
            <Route path={AppRoute.Main} element={<div>Main page</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText('Main page')).toBeInTheDocument();
  });

  it('should disable submit when password is invalid', async () => {
    const store = createMockStore();
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    );

    await act(async () => {
      await user.type(screen.getByPlaceholderText('Email'), 'test@test.com');
      await user.type(screen.getByPlaceholderText('Password'), 'password');
    });
    expect(screen.getByRole('button', { name: /sign in/i })).toBeDisabled();
  });

  it('should enable submit when password is valid', async () => {
    const store = createMockStore();
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    );

    await act(async () => {
      await user.type(screen.getByPlaceholderText('Email'), 'test@test.com');
      await user.type(screen.getByPlaceholderText('Password'), 'password1');
    });
    expect(screen.getByRole('button', { name: /sign in/i })).toBeEnabled();
  });

  it('should render random city and navigate to main on click', async () => {
    const store = createMockStore();
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/login']}>
          <Routes>
            <Route path={AppRoute.Login} element={<LoginPage />} />
            <Route path={AppRoute.Main} element={<div>Main page</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    const cityNames = Object.values(CityName);
    const cityLink = screen.getByText((content) => cityNames.includes(content as CityName));
    const chosenCity = cityLink.textContent as CityName;

    await act(async () => {
      await user.click(cityLink);
    });

    expect(screen.getByText('Main page')).toBeInTheDocument();
    expect(store.getState().city.city).toBe(chosenCity);
  });
});
