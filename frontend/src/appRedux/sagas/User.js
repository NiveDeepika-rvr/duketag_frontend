import { call, put, takeEvery } from "redux-saga/effects";
import {
  GET_USERS,
  GET_USERS_SUCCESS,
  GET_USERS_ERROR,
  ADD_USER,
  ADD_USER_SUCCESS,
  ADD_USER_ERROR,
} from "../../constants/ActionType";

import { USER_SERVICE } from "../../services/User";
import { APPCONFIG } from "../../config/AppConfig";
import { APICONFIG } from "../../config/ApiConfig";

function* getUsersAsync() {
  try {
    const response = yield call(USER_SERVICE.GET_USERS);
    const { status, data } = response;
    if (status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({ type: GET_USERS_SUCCESS, payload: { data, status } });
    } else {
      yield put({ type: GET_USERS_ERROR, payload: { data, status } });
    }
  } catch (error) {
    yield put({
      type: GET_USERS_ERROR,
      payload: error.response
        ? error.response.data
        : { error: "Something went wrong" },
    });
  }
}

export function* getUsers() {
  yield takeEvery(GET_USERS, getUsersAsync);
}

function* addUsersAsync(action) {
  try {
    const response = yield call(USER_SERVICE.ADD_USER, action.payload);
    const { status, data } = response;
    if (status === APICONFIG.API_STATUS.SUCCESS) {
      yield put({ type: ADD_USER_SUCCESS, payload: { data, status } });
    } else {
      yield put({ type: ADD_USER_ERROR, payload: { data, status } });
    }
  } catch (error) {
    yield put({
      type: ADD_USER_ERROR,
      payload: error.response
        ? error.response.data
        : { error: "Something went wrong" },
    });
  }
}

export function* addUsers() {
  yield takeEvery(ADD_USER, addUsersAsync);
}