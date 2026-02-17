import { call, put, takeEvery,delay } from 'redux-saga/effects';
import {
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,RESET_LOGIN
} from '../../constants/ActionType';
import { LOGIN_SERVICE } from '../../services/LoginService';
import { APPCONFIG } from '../../config/AppConfig';
import { prepareSuccessMessage, prepareErrorMessage ,resetMessage} from '../actions/Common';
function* loginSagaAsync(action) {
  try {
    const response = yield call(LOGIN_SERVICE.LOGIN_REQUEST, action.payload);
    const {  status,data } = response.data;
    

    if (status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({ type: LOGIN_SUCCESS, payload: data }); // real user data
      yield put(prepareSuccessMessage('SET_LOGIN_MESSAGE', "Login successful")); // for message only
    } else if (status === APPCONFIG.API_STATUS.ERROR) {
      yield put({ type: LOGIN_FAILURE, payload: data });
      yield put(prepareErrorMessage('SET_LOGIN_MESSAGE', data.error || "Login failed"));
    }
  } catch (error) {
    const errMsg = error.response?.data?.error || "Something went wrong";
    yield put({ type: LOGIN_FAILURE, payload: { error: errMsg } });
    yield put(prepareErrorMessage('SET_LOGIN_MESSAGE', errMsg));
  }
    yield delay(5000);
    yield put(resetMessage(RESET_LOGIN));
}


export default function* loginSaga() {
  yield takeEvery(LOGIN_REQUEST, loginSagaAsync);
}
