import { createReducer } from '@reduxjs/toolkit';
import { CityName } from '../../const';
import { changeCity } from './city-actions';

type CityState = {
  city: CityName;
};

const initialState: CityState = {
  city: CityName.Paris,
};

const cityReducer = createReducer(initialState, (builder) => {
  builder.addCase(changeCity, (state, action) => {
    state.city = action.payload;
  });
});

export default cityReducer;
