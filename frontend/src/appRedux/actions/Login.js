import { LOGIN_REQUEST, LOGIN_SUCCESS, LOGIN_FAILURE } from '../../constants/ActionType';
import { LOGIN_SERVICE } from '../../services/LoginService';

export const loginUser = (userDetails) => ({
  type: LOGIN_REQUEST,
  payload: userDetails,
});
