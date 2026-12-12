import userReducer from './user-reducer';
import { setAuthorizationStatus, setUser } from './user-actions';
import { AuthorizationStatus } from '../../const';
import { mockUser } from '../../utils/mocks';

describe('userReducer', () => {
  it('should return initial state', () => {
    const result = userReducer(undefined, { type: 'UNKNOWN' });
    expect(result).toEqual({
      authorizationStatus: AuthorizationStatus.Unknown,
      user: null,
    });
  });

  it('should set authorizationStatus on setAuthorizationStatus', () => {
    const result = userReducer(undefined, setAuthorizationStatus(AuthorizationStatus.Auth));
    expect(result.authorizationStatus).toBe(AuthorizationStatus.Auth);
  });

  it('should set user on setUser', () => {
    const result = userReducer(undefined, setUser(mockUser));
    expect(result.user).toEqual(mockUser);
  });
});
