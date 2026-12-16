export const MIN_COMMENT_LENGTH = 50;
export const MAX_COMMENT_LENGTH = 300;

export const PASSWORD_PATTERN = /(?=.*[a-zA-Z])(?=.*\d)/;

export const MAX_REVIEWS = 10;


export enum AppRoute {
  Main = '/',
  Login = '/login',
  Favorites = '/favorites',
  Offer = '/offer/:id',
  NotFound = '*'
}

export const getOfferRoute = (id: string): string => AppRoute.Offer.replace(':id', id);

export enum AuthorizationStatus {
  Auth = 'AUTH',
  NoAuth = 'NO_AUTH',
  Unknown = 'UNKNOWN'
}

export enum CityName {
  Paris = 'Paris',
  Brussels = 'Brussels',
  Cologne = 'Cologne',
  Amsterdam = 'Amsterdam',
  Hamburg = 'Hamburg',
  Dusseldorf = 'Dusseldorf',
}

export const CITIES = Object.values(CityName);

export enum SortType {
  Popular = 'popular',
  PriceLowToHigh = 'price-low-to-high',
  PriceHighToLow = 'price-high-to-low',
  TopRatedFirst = 'top-rated-first',
}
