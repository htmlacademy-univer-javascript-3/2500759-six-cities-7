import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import classNames from 'classnames';
import type { OfferPreviewType } from '../../types/offer-preview';

type MapVariant = 'main' | 'offer';

type MapProps = {
  offers: OfferPreviewType[];
  variant?: MapVariant;
  activeOfferId: string | null;
  currentOfferId?: string | null;
};

const createDefaultIcon = () =>
  L.icon({
    iconUrl: 'img/pin.svg',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });

const createActiveIcon = () =>
  L.icon({
    iconUrl: 'img/pin-active.svg',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });

function Map({ offers, variant = 'main', activeOfferId, currentOfferId = null }: MapProps): JSX.Element {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<globalThis.Map<string, L.Marker>>(
    new globalThis.Map<string, L.Marker>()
  );

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) {
      return;
    }

    const map = L.map(mapRef.current).setView([52.37454, 4.897976], 13);
    const markers = markersRef.current;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markers.clear();
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) {
      return;
    }

    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current.clear();

    const firstOffer = offers[0];
    if (firstOffer) {
      map.setView(
        [firstOffer.city.location.latitude, firstOffer.city.location.longitude],
        firstOffer.city.location.zoom ?? 13
      );
    }

    const defaultIcon = createDefaultIcon();
    const activeIcon = createActiveIcon();

    offers.forEach((offer) => {
      const isActive = variant === 'offer'
        ? offer.id === currentOfferId
        : offer.id === activeOfferId;

      const marker = L.marker([offer.location.latitude, offer.location.longitude], {
        icon: isActive ? activeIcon : defaultIcon,
      })
        .addTo(map)
        .bindPopup(`<b>${offer.title}</b><br/>€${offer.price} / night`);

      markersRef.current.set(offer.id, marker);
    });
  }, [offers, variant, currentOfferId, activeOfferId]);

  useEffect(() => {
    if (variant !== 'main') {
      return;
    }

    const defaultIcon = createDefaultIcon();
    const activeIcon = createActiveIcon();

    markersRef.current.forEach((marker, id) => {
      marker.setIcon(id === activeOfferId ? activeIcon : defaultIcon);
    });
  }, [activeOfferId, variant]);

  return (
    <div
      ref={mapRef}
      className={classNames('map', {
        'cities__map': variant === 'main',
        'offer__map': variant === 'offer',
      })}
    />
  );
}

export default Map;
