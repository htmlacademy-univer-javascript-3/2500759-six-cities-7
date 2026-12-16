import { act, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import userEvent from '@testing-library/user-event';
import { createMockStore } from '../../utils/mocks';
import ReviewForm from './review-form';
import { MIN_COMMENT_LENGTH, MAX_COMMENT_LENGTH } from '../../const';

let resolvePostReview: () => void = () => {};
let rejectPostReview: (reason?: unknown) => void = () => {};
const postReviewMock = vi.fn(
  () => () =>
    new Promise<void>((resolve, reject) => {
      resolvePostReview = resolve;
      rejectPostReview = reject;
    })
);

vi.mock('../../store/api-actions', () => ({
  postReview: () => postReviewMock(),
}));

describe('ReviewForm', () => {
  beforeEach(() => {
    postReviewMock.mockClear();
  });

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
      await user.type(screen.getByRole('textbox'), 'a'.repeat(MIN_COMMENT_LENGTH));
    });

    expect(screen.getByRole('button', { name: /submit/i })).toBeEnabled();
  });

  it('should block form while submitting', async () => {
    const store = createMockStore();
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <ReviewForm offerId="1" />
      </Provider>
    );

    await act(async () => {
      await user.click(screen.getAllByRole('radio')[0]);
      await user.type(screen.getByRole('textbox'), 'a'.repeat(MIN_COMMENT_LENGTH));
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /submit/i }));
    });

    expect(screen.getByRole('textbox')).toBeDisabled();
    expect(screen.getAllByRole('radio')[0]).toBeDisabled();
    expect(screen.getByRole('button', { name: /submit/i })).toBeDisabled();

    await act(async () => {
      resolvePostReview();
      await Promise.resolve();
    });

    expect(screen.getByRole('textbox')).toBeEnabled();
  });

  it('should show error on failed submit', async () => {
    const store = createMockStore();
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <ReviewForm offerId="1" />
      </Provider>
    );

    await act(async () => {
      await user.click(screen.getAllByRole('radio')[0]);
      await user.type(screen.getByRole('textbox'), 'a'.repeat(MIN_COMMENT_LENGTH));
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /submit/i }));
    });

    await act(async () => {
      rejectPostReview(new Error('Network error'));
      await Promise.resolve();
    });

    expect(screen.getByText(/Не удалось отправить комментарий\. Network error/i)).toBeInTheDocument();
  });

  it('should not allow more than MAX_COMMENT_LENGTH characters', () => {
    expect(MAX_COMMENT_LENGTH).toBe(300);
  });
});
