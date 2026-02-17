import {
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  RESET_LOGIN,SET_LOGIN_MESSAGE
} from '../../constants/ActionType';
import { APPCONFIG } from '../../config/AppConfig';

const initialState = {
  loading: false,
  user: null,
  authorisation:null,
  error: null,
  status: null,
  loginMessage: {}
};

const loginReducer = (state = initialState, action) => {
  let nextState = { ...state };
  
  switch (action.type) {
    case LOGIN_REQUEST:
      nextState.loading = true;
      nextState.error = null;
      break;

    case LOGIN_SUCCESS:
     
      nextState.loading = false;
      nextState.user = action.payload;
      nextState.status = "Ok";
      nextState.loginMessage = {
        type:  APPCONFIG.ERROR_MESSAGE_TYPE.SUCCESS,
        message: "Login successful."
      };
      break;

    case LOGIN_FAILURE:
      nextState.loading = false;
      nextState.user = null;
      nextState.status = "Error";
      nextState.loginMessage = {
        type: APPCONFIG.ERROR_MESSAGE_TYPE.ERROR,
        message: action.payload || "Login failed."
      };
      break;

    case RESET_LOGIN:
      nextState.loginMessage = {};
      break;
      case SET_LOGIN_MESSAGE:
  nextState.loginMessage = action.payload;
  break;


    default:
      return state;
  }

  return nextState;
};

export default loginReducer;
