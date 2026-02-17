import { call, put, takeEvery } from "redux-saga/effects";
import {
    GET_ADDRESS,
    GET_ADDRESS_SUCCESS,
    GET_ADDRESS_ERROR,
    ADD_ADDRESS,
    ADD_ADDRESS_SUCCESS,
    ADD_ADDRESS_ERROR,
} from "../../constants/ActionType";

import { ADDRESS_SERVICE } from "../../services/Addressbook";
import { APPCONFIG } from "../../config/AppConfig";
import { APICONFIG } from "../../config/ApiConfig";

function* getAddressAsync() {
  try {
    const response = yield call(ADDRESS_SERVICE.GET_ADDRESS);
    const { status, data } = response;
   
    if (status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({ type: GET_ADDRESS_SUCCESS, payload: { data, status } });
    } else {
      yield put({ type: GET_ADDRESS_ERROR, payload: { data, status } });
    }
  } catch (error) {
    yield put({
      type: GET_ADDRESS_ERROR,
      payload: error.response
        ? error.response.data
        : { error: "Something went wrong" },
    });
  }
}

export function* getAddress() {
  yield takeEvery(GET_ADDRESS, getAddressAsync);
}

function* addAddressAsync(action) {
  try {
    const response = yield call(ADDRESS_SERVICE.ADD_ADDRESS,action.payload);
    const { status, data } = response;
    
    if (status === APICONFIG.API_STATUS.SUCCESS) {
      yield put({ type: ADD_ADDRESS_SUCCESS, payload: { data, status } });
    } else {
      yield put({ type: ADD_ADDRESS_ERROR, payload: { data, status } });
    }
  } catch (error) {
    yield put({
      type: ADD_ADDRESS_ERROR,
      payload: error.response
        ? error.response.data
        : { error: "Something went wrong" },
    });
  }
}

export function* addAddress() {
  yield takeEvery(ADD_ADDRESS, addAddressAsync);
}