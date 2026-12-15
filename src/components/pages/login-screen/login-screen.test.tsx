import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import userEvent from '@testing-library/user-event';
import { createMockStore } from '../../../utils/mocks';
import LoginPage from './login-screen';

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
      await user.type(screen.getByPlaceholderText('Password'), 'password');
      await user.click(screen.getByRole('button', { name: /sign in/i }));
    });

    expect(screen.getByText(/Неверный email или пароль/i)).toBeInTheDocument();
  });
});
