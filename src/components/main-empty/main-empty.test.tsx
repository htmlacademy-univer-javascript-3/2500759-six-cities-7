import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import EmptyMain from './main-empty';
import { CityName } from '../../const';

describe('EmptyMain', () => {
  it('should render empty message', () => {
    render(<EmptyMain city={CityName.Paris} />);
    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
  });

  it('should render city name in description', () => {
    render(<EmptyMain city={CityName.Amsterdam} />);
    expect(screen.getByText(/Amsterdam/)).toBeInTheDocument();
  });
});
