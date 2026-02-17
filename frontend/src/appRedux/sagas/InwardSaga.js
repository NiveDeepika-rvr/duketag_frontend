// src/appRedux/sagas/inward.js
import { takeEvery, call, put } from "redux-saga/effects";
import {
  PROCESS_SCAN_INWARD_REQUEST,
  PROCESS_SCAN_INWARD_SUCCESS,
  PROCESS_SCAN_INWARD_FAILURE,
  GET_ITEMS_REQUEST,
  GET_ITEMS_SUCCESS,
  GET_ITEMS_FAILURE,
  ADD_ITEM_REQUEST,
  ADD_ITEM_SUCCESS,
  ADD_ITEM_FAILURE,
  DELETE_ITEM_REQUEST,
  DELETE_ITEM_SUCCESS,
  DELETE_ITEM_FAILURE,
  GET_ITEMS_FROM_DESKTOP_REQUEST,
  GET_ITEMS_FROM_DESKTOP_SUCCESS,
  GET_ITEMS_FROM_DESKTOP_FAILURE
} from "../../constants/ActionType";

import { INWARD_SERVICE } from "../../services/InwardService";

//
// 👉 Worker + Watcher: Process Scan Inward
//
function* processScanInwardWorker() {
  try {
    const response = yield call(INWARD_SERVICE.PROCESS_SCAN_INWARDSERVICE);
    yield put({ type: PROCESS_SCAN_INWARD_SUCCESS, payload: response });
  } catch (error) {
    yield put({
      type: PROCESS_SCAN_INWARD_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}
export function* processScanInward() {
  yield takeEvery(PROCESS_SCAN_INWARD_REQUEST, processScanInwardWorker);
}

//
// 👉 Worker + Watcher: Get Items
//
function* getItemsWorker() {
  try {
    const response = yield call(INWARD_SERVICE.GET_ITEM_SERVICE);
    yield put({ type: GET_ITEMS_SUCCESS, payload: response });
  } catch (error) {
    yield put({
      type: GET_ITEMS_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}
export function* getItems() {
  yield takeEvery(GET_ITEMS_REQUEST, getItemsWorker);
}

//
// 👉 Worker + Watcher: Add Item
//
function* addItemWorker(action) {
  try {
    const response = yield call(INWARD_SERVICE.ADD_ITEM_SERVICE, action.payload);
    yield put({ type: ADD_ITEM_SUCCESS, payload: response });
  } catch (error) {
    yield put({
      type: ADD_ITEM_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}
export function* addItem() {
  yield takeEvery(ADD_ITEM_REQUEST, addItemWorker);
}

//
// 👉 Worker + Watcher: Delete Item
//
function* deleteItemWorker(action) {
  try {
    const response = yield call(INWARD_SERVICE.DELETE_ITEM_SERVICE, action.payload);
    yield put({ type: DELETE_ITEM_SUCCESS, payload: response });
  } catch (error) {
    yield put({
      type: DELETE_ITEM_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}
export function* deleteIteminward() {
  yield takeEvery(DELETE_ITEM_REQUEST, deleteItemWorker);
}
function* getItemsFromDesktopWorker() {
  try {
    const response = yield call(INWARD_SERVICE.GET_ITEM_FROM_DESKTOP_SERVICE);
    yield put({ type: GET_ITEMS_FROM_DESKTOP_SUCCESS, payload: response });
  } catch (error) {
    yield put({
      type: GET_ITEMS_FROM_DESKTOP_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}
export function* getItemsFromDesktop() {
  yield takeEvery(GET_ITEMS_FROM_DESKTOP_REQUEST, getItemsFromDesktopWorker);
}