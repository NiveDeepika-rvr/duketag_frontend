// src/appRedux/sagas/purchaseOrder.js
import { takeEvery, call, put } from "redux-saga/effects";
import {
  CREATE_PO_REQUEST,
  CREATE_PO_SUCCESS,
  CREATE_PO_FAILURE,
  LIST_PO_REQUEST,
  LIST_PO_SUCCESS,
  LIST_PO_FAILURE,
  GET_PO_REQUEST,
  GET_PO_SUCCESS,
  GET_PO_FAILURE,
  UPDATE_PO_REQUEST,
  UPDATE_PO_SUCCESS,
  UPDATE_PO_FAILURE,
  DELETE_PO_REQUEST,
  DELETE_PO_SUCCESS,
  DELETE_PO_FAILURE,
  CLOSE_PO_REQUEST,
  CLOSE_PO_SUCCESS,
  CLOSE_PO_FAILURE,
  UPDATE_SOLID_PO,
  UPDATE_SOLID_PO_SUCCESS,
  UPDATE_SOLID_PO_FAILURE,
  GET_POITEM_EDIT,
  GET_POITEM_EDIT_SUCCESS,
  GET_POITEM_EDIT_FAILURE,
  EDIT_PO_SUCCESS,
  EDIT_PO_FAILURE,
  EDIT_PO,
  PENDING_EDIT_PO_SUCCESS,
  PENDING_EDIT_PO_FAILURE,
  PENDING_EDIT_PO
} from "../../constants/ActionType";

import { PO_SERVICE } from "../../services/PurchaseOrder";
import { APPCONFIG } from "../../config/AppConfig";

// -------------------- CREATE PO --------------------
function* createPOWorker(action) {
  try {
    const formData = action.payload;

    const response = yield call(PO_SERVICE.CREATEPOSERVICE, formData);
    
     if (response.status==="SUCCESS"){
    yield put({ type: CREATE_PO_SUCCESS, payload: response.data });
    
     }
     else {
           yield put({ type: CREATE_PO_FAILURE, payload: {data: response, status: response.status } });
         }
    yield put({
      type: LIST_PO_REQUEST,
      payload: {}, 
    });
  } catch (error) {
    yield put({
      type: CREATE_PO_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}

export function* createpo() {
  yield takeEvery(CREATE_PO_REQUEST, createPOWorker);
}

// -------------------- LIST PO --------------------
function* getPOWorker(action) {
  try {
    const po_number = action.payload?.po_number;
    const search=action.payload?.search;

    const response = yield call(PO_SERVICE.GETPOSERVICE, { po_number,search });
   

    // Send only the data array/object to reducer
    yield put({ type: GET_PO_SUCCESS, payload: response.data });
  } catch (error) {
    yield put({
      type: GET_PO_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}

export function* getpo() {
  yield takeEvery(GET_PO_REQUEST, getPOWorker);
}

// -------------------- LIST ALL POs --------------------
function* listPOWorker(action) {
  try {
    const { page, page_size, search, from_date, to_date } =
      action.payload || {};

    const response = yield call(
      PO_SERVICE.LISTPOSERVICE,
      page,
      page_size,
      search,
      from_date,
      to_date
    );

    

    yield put({
      type: LIST_PO_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: LIST_PO_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}
export function* listpo() {
  yield takeEvery(LIST_PO_REQUEST, listPOWorker);
}
// -------------------- UPDATE PO --------------------
function* updatePOWorker(action) {
  try {
    const response = yield call(PO_SERVICE.UPDATEPOSERVICE, action.payload);
    yield put({ type: UPDATE_PO_SUCCESS, payload: response });
  } catch (error) {
    yield put({
      type: UPDATE_PO_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}

export function* updatepo() {
  yield takeEvery(UPDATE_PO_REQUEST, updatePOWorker);
}

// -------------------- DELETE PO --------------------
function* deletePOWorker(action) {
  try {
    const response = yield call(PO_SERVICE.DELETEPOSERVICE, action.payload);
    yield put({ type: DELETE_PO_SUCCESS, payload: response });
    yield put({
      type: LIST_PO_REQUEST,
      payload: {}, 
    });
  } catch (error) {
    yield put({
      type: DELETE_PO_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}

export function* deletepo() {
  yield takeEvery(DELETE_PO_REQUEST, deletePOWorker);
}

// -------------------- CLOSE PO --------------------
function* closePOWorker(action) {
  try {
    const response = yield call(PO_SERVICE.CLOSEPOSERVICE, action.payload); // { po_number }
    yield put({ type: CLOSE_PO_SUCCESS, payload: response });

    // Refresh PO list after closing
    yield put({ type: LIST_PO_REQUEST });
  } catch (error) {
    yield put({
      type: CLOSE_PO_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}

export function* closePo() {
  yield takeEvery(CLOSE_PO_REQUEST, closePOWorker);
}

function* updateSolidPOWorker(action) {
  try {
    const payload = action.payload;

    const response = yield call(PO_SERVICE.UPDATESOLIDPO, payload);

    

    yield put({ type: UPDATE_SOLID_PO_SUCCESS, payload: response });

    yield put({ type: GET_PO_REQUEST, payload: {po_number:response.data.po_number} });

  } catch (error) {
    yield put({
      type: UPDATE_SOLID_PO_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}

export function* updateSolidPO() {
  yield takeEvery(UPDATE_SOLID_PO, updateSolidPOWorker);
}


function* getEditPOWorker(action) {
  try {
    const payload = action.payload;

    const response = yield call(PO_SERVICE.GETPOITEMEDIT, payload);

    

    yield put({ type: GET_POITEM_EDIT_SUCCESS, payload: response });

   

  } catch (error) {
    yield put({
      type: GET_POITEM_EDIT_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}

export function* getEditPo() {
  yield takeEvery(GET_POITEM_EDIT, getEditPOWorker);
}



function* editPOWorker(action) {
  try {
    const payload = action.payload;

    const response = yield call(PO_SERVICE.EDITPO, payload);

    

    yield put({ type: EDIT_PO_SUCCESS, payload: response });

   

  } catch (error) {
    yield put({
      type: EDIT_PO_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}

export function* editPo() {
  yield takeEvery(EDIT_PO, editPOWorker);
}
function* pendingEditPOWorker(action) {
  try {
    const payload = action.payload;

    const response = yield call(PO_SERVICE.PENDINGEDITPO, payload);

    

    yield put({ type: PENDING_EDIT_PO_SUCCESS, payload: response });

  

  } catch (error) {
    yield put({
      type: PENDING_EDIT_PO_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
}

export function* pendingeditPo() {
  yield takeEvery(PENDING_EDIT_PO, pendingEditPOWorker);
}