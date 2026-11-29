import { createAction } from '@reduxjs/toolkit';
import { AuthorizationStatus } from '../../const';
import type { AuthInfo } from '../../types/user';

export const setAuthorizationStatus = createAction<AuthorizationStatus>(
  'user/set-authorization-status'
);
export const setUser = createAction<AuthInfo | null>('user/set-user');
