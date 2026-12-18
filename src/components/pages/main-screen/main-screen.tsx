import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { useState, useMemo } from 'react';
import { changeCity } from '../../../store/city/city-actions';
import CitiesList from '../../cities-list/cities-list';
import { CityName, SortType } from '../../../const';
import OfferList from '../../offer-list/offer-list';
import Map from '../../map/map';
import SortingOptions from '../../sorting-options/sorting-options';
import { sortOffers } from '../../../utils';
import Spinner from '../../spinner/spinner';
import Header from '../../header/header';
import { selectFilteredOffers } from '../../../store/offers/offers-selectors';
import EmptyMain from '../../main-empty/main-empty';

function MainPage(): JSX.Element {
  const dispatch = useAppDispatch();
  const city = useAppSelector((state) => state.city.city);
  const isLoading = useAppSelector((state) => state.offers.isLoading);

  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const [sort, setSort] = useState(SortType.Popular);

  const filteredOffers = useAppSelector(selectFilteredOffers);

  const sortedOffers = useMemo(
    () => sortOffers(filteredOffers, sort),
    [filteredOffers, sort]
  );

  const handleCityChange = (newCity: CityName) => {
    dispatch(changeCity(newCity));
  };

  if (isLoading) {
    return <Spinner />;
  }

  const isEmpty = filteredOffers.length === 0;

  return (
    <div className="page page--gray page--main">
      <Header />

      <main className={`page__main page__main--index${isEmpty ? ' page__main--index-empty' : ''}`}>
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <section className="locations container">
            <CitiesList currentCity={city} onCityChange={handleCityChange} />
          </section>
        </div>
        {isEmpty ? (
          <EmptyMain city={city} />
        ) : (
          <div className="cities">
            <div className="cities__places-container container">
              <section className="cities__places places">
                <h2 className="visually-hidden">Places</h2>
                <b className="places__found">{filteredOffers.length} {filteredOffers.length === 1 ? 'place' : 'places'} to stay in {city}</b>
                <SortingOptions currentSort={sort} onSortChange={setSort} />
                <OfferList offers={sortedOffers} onCardHover={setActiveOfferId}/>
              </section>
              <div className="cities__right-section">
                <Map offers={sortedOffers} activeOfferId={activeOfferId}/>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default MainPage;
