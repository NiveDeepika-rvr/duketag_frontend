import { call, put, takeEvery } from "redux-saga/effects";
import {
  OUTWARD_REPORT_GET,
  OUTWARD_REPORT_GET_SUCCESS,
  OUTWARD_REPORT_GET_ERROR,
  SALES_GET,
  SALES_GET_SUCCESS,
  SALES_GET_ERROR,
  OUTWARD_ENTRIES_ALL_GET,
  OUTWARD_ENTRIES_ALL_GET_SUCCESS,
  OUTWARD_ENTRIES_ALL_GET_ERROR,
  OUTWARD_REPORT_ALL_GET,
  OUTWARD_REPORT_ALL_GET_SUCCESS,
  OUTWARD_REPORT_ALL_GET_ERROR,
} from "../../constants/ActionType";

import { OUTWARDREPORT_SERVICE } from "../../services/Outwardreport"; // Adjust path if needed
import { APPCONFIG } from "../../config/AppConfig";

function* outwardReportAsync(action) {
  try {
    const response = yield call(OUTWARDREPORT_SERVICE.OUTWARDREPORT,action.payload);


    if (response.status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({
        type: OUTWARD_REPORT_GET_SUCCESS,
        payload: response.data,
      });
    } else {
      yield put({ type: OUTWARD_REPORT_GET_ERROR, payload: {data: response, status: response.status } });
    }
  } catch (error) {
    yield put({
      type: OUTWARD_REPORT_GET_ERROR,
      payload: error?.response?.data || { error: "Something went wrong" },
    });
  }
}

export function* outwardReport() {
  yield takeEvery(OUTWARD_REPORT_GET, outwardReportAsync);
}

function* getSalesAsync(action) {
  try {
    const response = yield call(OUTWARDREPORT_SERVICE.OUTWARDSALES, action.payload);

    const status=response.status;
    const data=response
  
    if (status === "success") {
    
      yield put({
        type: SALES_GET_SUCCESS,
        payload: data,
      });
    } else {
      yield put({ type: SALES_GET_ERROR, payload: data });
    }
  } catch (error) {
    yield put({
      type: SALES_GET_ERROR,
      payload: error?.response?.data || { error: "Something went wrong" },
    });
  }
}

export function* salesSaga() {
  yield takeEvery(SALES_GET, getSalesAsync);
}



function* getOutwardEntriesAllAsync(action) {
  try {
    const response = yield call(OUTWARDREPORT_SERVICE.OUTWARDENTRIESALL, action.payload);
    if (response.status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({ type: OUTWARD_ENTRIES_ALL_GET_SUCCESS, payload: response.data });
    } else {
      yield put({ type: OUTWARD_ENTRIES_ALL_GET_ERROR, payload: response });
    }
  } catch (error) {
    yield put({
      type: OUTWARD_ENTRIES_ALL_GET_ERROR,
      payload: error?.response?.data || { error: "Something went wrong" },
    });
  }
}


export function* getOutwardSaga() {
  yield takeEvery(OUTWARD_ENTRIES_ALL_GET, getOutwardEntriesAllAsync);
}
// Outward Reports All
function* getOutwardReportsAllAsync(action) {
  try {
    const response = yield call(OUTWARDREPORT_SERVICE.OUTWARDREPORTALL, action.payload);

    if (response.status === "success") {

      yield put({ type: OUTWARD_REPORT_ALL_GET_SUCCESS, payload: response.data });
    } else {
      yield put({ type: OUTWARD_REPORT_ALL_GET_ERROR, payload: response });
    }
  } catch (error) {
    yield put({
      type: OUTWARD_REPORT_ALL_GET_ERROR,
      payload: error?.response?.data || { error: "Something went wrong" },
    });
  }
}

export function* getSalesSaga() {
  yield takeEvery(OUTWARD_REPORT_ALL_GET, getOutwardReportsAllAsync);
}