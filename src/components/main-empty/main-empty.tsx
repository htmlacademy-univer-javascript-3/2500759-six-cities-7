import { CityName } from '../../const';

type EmptyMainProps = {
  city: CityName;
};

function EmptyMain({city}: EmptyMainProps): JSX.Element {
  return(
    <div className="cities">
      <div className="cities__places-container cities__places-container--empty container">
        <section className="cities__no-places">
          <div className="cities__status-wrapper tabs__content">
            <b className="cities__status">No places to stay available</b>
            <p className="cities__status-description">
              We could not find any property available at the moment in {city}
            </p>
          </div>
        </section>
        <div className="cities__right-section">
          <section className="cities__map map">
            <img
              src="img/no-places.png"
              srcSet="img/no-places@2x.png 2x"
              width="780"
              height="590"
              alt="No places to stay available"
            />
          </section>
        </div>
      </div>
    </div>
  );
}

export default EmptyMain;
