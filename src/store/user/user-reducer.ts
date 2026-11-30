import { createReducer } from '@reduxjs/toolkit';
import { AuthorizationStatus } from '../../const';
import type { AuthInfo } from '../../types/user';
import { setAuthorizationStatus, setUser } from './user-actions';

type UserState = {
  authorizationStatus: AuthorizationStatus;
  user: AuthInfo | null;
};

const initialState: UserState = {
  authorizationStatus: AuthorizationStatus.Unknown,
  user: null,
};

const userReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(setAuthorizationStatus, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setUser, (state, action) => {
      state.user = action.payload;
    });
});

export default userReducer;
