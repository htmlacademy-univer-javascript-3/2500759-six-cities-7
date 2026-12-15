import { act, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import userEvent from '@testing-library/user-event';
import { createMockStore } from '../../utils/mocks';
import ReviewForm from './review-form';

vi.mock('../../store/api-actions', () => ({postReview: vi.fn(() => () => Promise.resolve(true)),}));

describe('ReviewForm', () => {
  it('should render form', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <ReviewForm offerId="1" />
      </Provider>
    );
    expect(screen.getByText(/Your review/i)).toBeInTheDocument();
  });

  it('should disable submit button initially', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <ReviewForm offerId="1" />
      </Provider>
    );
    expect(screen.getByRole('button', { name: /submit/i })).toBeDisabled();
  });

  it('should enable submit button when form is valid', async () => {
    const store = createMockStore();
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <ReviewForm offerId="1" />
      </Provider>
    );

    await act(async () => {
      await user.click(screen.getAllByRole('radio')[0]);
      await user.type(screen.getByRole('textbox'), 'a'.repeat(50));
    });

    expect(screen.getByRole('button', { name: /submit/i })).toBeEnabled();
  });
});
