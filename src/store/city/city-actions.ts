import { createAction } from '@reduxjs/toolkit';
import { CityName } from '../../const';

export const changeCity = createAction<CityName>('city/change');
