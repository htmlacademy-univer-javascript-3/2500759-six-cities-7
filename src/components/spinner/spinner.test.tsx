import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Spinner from './spinner';

describe('Spinner', () => {
  it('should render loading text', () => {
    render(<Spinner />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });
});
