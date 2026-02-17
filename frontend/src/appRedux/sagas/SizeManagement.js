
import { takeEvery, call, put } from "redux-saga/effects";
import {
CREATE_SIZE,CREATE_SIZE_FAILURE,LIST_SIZE,LIST_SIZE_SUCCESS,LIST_SIZE_FAILURE,
DELETE_SIZE,DELETE_SIZE_FAILURE,DELETE_SIZE_SUCCESS,
CREATE_SIZE_SUCCESS
} from "../../constants/ActionType";

import { SIZE_SERVICE } from "../../services/SizeManagement";
import { APPCONFIG } from "../../config/AppConfig";
function* createSizeAsync(action) {
  try {
    const response = yield call(SIZE_SERVICE.CREATESIZESERVICE,action.payload);

   
    if (response.status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({
        type: CREATE_SIZE_SUCCESS,
        payload: response.data,
      });
    } else {
      yield put({ type: CREATE_SIZE_FAILURE, payload: {data: response, status: response.status } });
    }
  } catch (error) {
    yield put({
      type: CREATE_SIZE_FAILURE,
      payload: error?.response?.data || { error: "Something went wrong" },
    });
  }
}
export function* createSize() {
  yield takeEvery(CREATE_SIZE, createSizeAsync);
}

function* listSizesSagaAsync() {
  try {
    const response = yield call(SIZE_SERVICE.LISTSIZESERVICE);

    // ✅ response IS the array
    yield put({
      type: LIST_SIZE_SUCCESS,
      payload: response,
    });
  } catch (error) {
    yield put({
      type: LIST_SIZE_FAILURE,
      payload: error.message,
    });
  }
}

export function* listSize() {
  yield takeEvery(LIST_SIZE, listSizesSagaAsync);
}

function* deleteSizeSagaAsync(action) {
  try {
    // action.payload = { value }
    const response = yield call(SIZE_SERVICE.DELETESIZESERVICE, action.payload);
    
     
    yield put({
      type: DELETE_SIZE_SUCCESS,
      payload: response, // send same { value } back
    });
  } catch (error) {
    yield put({
      type: DELETE_SIZE_FAILURE, // ✅ fixed
      payload: error.message,
    });
  }
}

export function* deleteSizeSaga() {
  yield takeEvery(DELETE_SIZE, deleteSizeSagaAsync);
}