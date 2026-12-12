import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CitiesList from './cities-list';
import { CityName } from '../../const';

describe('CitiesList', () => {
  it('should render all cities', () => {
    render(<CitiesList currentCity={CityName.Paris} onCityChange={vi.fn()} />);
    expect(screen.getByText('Paris')).toBeInTheDocument();
    expect(screen.getByText('Amsterdam')).toBeInTheDocument();
    expect(screen.getByText('Cologne')).toBeInTheDocument();
  });

  it('should mark current city as active', () => {
    render(<CitiesList currentCity={CityName.Paris} onCityChange={vi.fn()} />);
    const activeLink = screen.getByText('Paris').closest('a');
    expect(activeLink).toHaveClass('tabs__item--active');
  });

  it('should not mark other cities as active', () => {
    render(<CitiesList currentCity={CityName.Paris} onCityChange={vi.fn()} />);
    const otherLink = screen.getByText('Amsterdam').closest('a');
    expect(otherLink).not.toHaveClass('tabs__item--active');
  });
});
