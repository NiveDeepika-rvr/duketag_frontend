import { takeEvery, call, put } from "redux-saga/effects";
import {
  PROCESS_SCAN_REQUEST,
  PROCESS_SCAN_SUCCESS,
  PROCESS_SCAN_FAILURE,
  FETCH_COMPANIES_REQUEST,
  FETCH_COMPANIES_SUCCESS,
  FETCH_COMPANIES_FAILURE,
  ADD_COMPANY_REQUEST,
  ADD_COMPANY_SUCCESS,
  ADD_COMPANY_FAILURE,
  COLLECTION_TIME_REQUEST,
  COLLECTION_TIME_FAILURE,
  COLLECTION_TIME_SUCCESS,
  COLLECTION_GET_TIME_FAILURE,
  COLLECTION_TIME_FETCH,
  COLLECTION_GET_TIME_SUCCESS,
  GET_DEVICE_CONFIG,
  GET_DEVICE_CONFIG_SUCCESS,
  GET_DEVICE_CONFIG_FAILURE,
  UPDATE_DEVICE_CONFIG,
  UPDATE_DEVICE_CONFIG_SUCCESS,
  UPDATE_DEVICE_CONFIG_FAILURE,
  UPDATE_PARTITION_CONFIG,
  UPDATE_PARTITION_CONFIG_FAILURE,
  UPDATE_PARTITION_CONFIG_SUCCESS,
  TOGGLE_WEIGHT,TOGGLE_WEIGHT_SUCCESS,
  TOGGLE_WEIGHT_FAILURE
} from "../../constants/ActionType";
import { APPCONFIG } from "../../config/AppConfig";

import { COMPANY_SERVICE } from "../../services/CompanyService";

//
// 👉 Worker + Watcher: Process Scan
//
function* processScanWorker() {
  try {
    const response = yield call(COMPANY_SERVICE.PROCESS_SCAN_SERVICE);
    yield put({ type: PROCESS_SCAN_SUCCESS, payload: response });
  } catch (error) {
    yield put({
      type: PROCESS_SCAN_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}
export function* processScanWatcher() {
  yield takeEvery(PROCESS_SCAN_REQUEST, processScanWorker);
}

//
// 👉 Worker + Watcher: Fetch Companies
//
function* fetchCompaniesWorker() {
  try {
    const response = yield call(COMPANY_SERVICE.FETCH_COMPANIES_SERVICE);
    yield put({ type: FETCH_COMPANIES_SUCCESS, payload: response });
  } catch (error) {
    yield put({
      type: FETCH_COMPANIES_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}
export function* fetchCompaniesWatcher() {
  yield takeEvery(FETCH_COMPANIES_REQUEST, fetchCompaniesWorker);
}

//
// 👉 Worker + Watcher: Add Company
//
function* addCompanyWorker(action) {
  try {
    const response = yield call(COMPANY_SERVICE.ADD_COMPANY_SERVICE, action.payload);
    yield put({ type: ADD_COMPANY_SUCCESS, payload: response });
  } catch (error) {
    yield put({
      type: ADD_COMPANY_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}
export function* addCompanyWatcher() {
  yield takeEvery(ADD_COMPANY_REQUEST, addCompanyWorker);
}



function* addTimeWorker(action) {
  try {
    const response = yield call(COMPANY_SERVICE.ADD_COLLECTIONTIME, action.payload);
    yield put({ type: COLLECTION_TIME_SUCCESS, payload: response });
  } catch (error) {
    yield put({
      type: COLLECTION_TIME_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}

export function* addTimeWatcher() {
  yield takeEvery(COLLECTION_TIME_REQUEST, addTimeWorker);
}


function* fetchTimeWorker() {
  try {
    const response = yield call(COMPANY_SERVICE.GET_COLLECTION_TIME);
    yield put({ type: COLLECTION_GET_TIME_SUCCESS, payload: response });
  } catch (error) {
    yield put({
      type: COLLECTION_GET_TIME_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}

export function* fetchTimeWatcher() {
  yield takeEvery(COLLECTION_TIME_FETCH, fetchTimeWorker);
}


function* getDeviceConfigAsync() {
  try {
    const response = yield call(COMPANY_SERVICE.GET_DEVICE_CONFIG);
    yield put({ type: GET_DEVICE_CONFIG_SUCCESS, payload: response });
  } catch (error) {
    yield put({
      type: GET_DEVICE_CONFIG_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}
export function* getDeviceConfig() {
  yield takeEvery(GET_DEVICE_CONFIG, getDeviceConfigAsync);
}

function* addDeviceConfigAsync(action) {
  try {
    const response = yield call(COMPANY_SERVICE.UPDATE_DEVICE_CONFIG,action.payload);
    const { status, data } = response;
   
    if (status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({ type: UPDATE_DEVICE_CONFIG_SUCCESS, payload: { data, status } });
    } else {
      yield put({ type: UPDATE_DEVICE_CONFIG_FAILURE, payload: { data, status } });
    }
  } catch (error) {
    yield put({
      type: UPDATE_DEVICE_CONFIG_FAILURE,
      payload: error.response
        ? error.response.data
        : { error: "Something went wrong" },
    });
  }
}

export function* addDeviceConfig() {
  yield takeEvery(UPDATE_DEVICE_CONFIG, addDeviceConfigAsync);
}


function* addParttionConfigAsync(action) {
  try {
    const response = yield call(COMPANY_SERVICE.UPDATE_PARTTION,action.payload);
    const { status, data } = response;
   
    if (status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({ type: UPDATE_PARTITION_CONFIG_SUCCESS, payload: { data, status } });
    } else {
      yield put({ type: UPDATE_PARTITION_CONFIG_FAILURE, payload: { data, status } });
    }
  } catch (error) {
    yield put({
      type: UPDATE_PARTITION_CONFIG_FAILURE,
      payload: error.response
        ? error.response.data
        : { error: "Something went wrong" },
    });
  }
}

export function* addPartitionConfig() {
  yield takeEvery(UPDATE_PARTITION_CONFIG, addParttionConfigAsync);
}


function* toggleWeightAsync() {
  try {
    const response = yield call(COMPANY_SERVICE.TOGGLE_WEIGHT);
    console.log(response,"respnse")
    yield put({ type: TOGGLE_WEIGHT_SUCCESS, payload: response });
     yield put({ type: GET_DEVICE_CONFIG });
  } catch (error) {
    yield put({
      type: TOGGLE_WEIGHT_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
 
  
}

export function* toggleWeight() {
  yield takeEvery(TOGGLE_WEIGHT, toggleWeightAsync);
}