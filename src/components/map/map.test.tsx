import { render } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Map from './map';
import { mockOffer } from '../../utils/mocks';

vi.mock('leaflet', () => ({
  default: {
    map: vi.fn(() => ({
      setView: vi.fn().mockReturnThis(),
      addTo: vi.fn(),
      remove: vi.fn(),
    })),
    tileLayer: vi.fn(() => ({ addTo: vi.fn() })),
    icon: vi.fn(() => ({})),
    marker: vi.fn(() => ({
      addTo: vi.fn().mockReturnThis(),
      bindPopup: vi.fn().mockReturnThis(),
      setIcon: vi.fn(),
    })),
  },
}));

describe('Map', () => {
  it('should render map container', () => {
    const { container } = render(
      <Map offers={[mockOffer]} activeOfferId={null} />
    );
    expect(container.querySelector('.map')).toBeInTheDocument();
  });

  it('should render offer variant', () => {
    const { container } = render(
      <Map offers={[mockOffer]} variant="offer" activeOfferId={null} currentOfferId="1" />
    );
    expect(container.querySelector('.offer__map')).toBeInTheDocument();
  });
});
