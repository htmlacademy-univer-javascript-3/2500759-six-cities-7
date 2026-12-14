import cityReducer from './city-reducer';
import { changeCity } from './city-actions';
import { CityName } from '../../const';

describe('cityReducer', () => {
  it('should return initial state with unknown action', () => {
    const result = cityReducer(undefined, {type: 'UNKNOWN'});
    expect(result).toEqual({city: CityName.Paris});
  });

  it('should change city', () => {
    const result = cityReducer({city: CityName.Paris}, changeCity(CityName.Amsterdam));
    expect(result.city).toBe(CityName.Amsterdam);
  });
});
