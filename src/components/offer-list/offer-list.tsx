import { useCallback } from 'react';
import type { OfferPreviewType } from '../../types/offer-preview';
import Card from '../pages/card/card';

type OfferListProps = {
  offers: OfferPreviewType[];
  onCardHover: (id: string | null) => void;
};

function OfferList({ offers, onCardHover }: OfferListProps): JSX.Element {
  const handleMouseLeave = useCallback(() => {
    onCardHover(null);
  }, [onCardHover]);

  return (
    <div className="cities__places-list places__list tabs__content">
      {offers.map((offer) => (
        <Card
          key={offer.id}
          offer={offer}
          onMouseEnter={onCardHover}
          onMouseLeave={handleMouseLeave}
        />
      ))}
    </div>
  );
}

export default OfferList;
