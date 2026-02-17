import { call, put, takeEvery } from "redux-saga/effects";
import {
  PROCESS_SCAN_OUTWARD_ENTRIES_REQUEST,
  PROCESS_SCAN_OUTWARD_ENTRIES_SUCCESS,
  PROCESS_SCAN_OUTWARD_ENTRIES_FAILURE,
  SUBMIT_OUTWARD_ENTRIES_REQUEST,
  SUBMIT_OUTWARD_ENTRIES_SUCCESS,
  SUBMIT_OUTWARD_ENTRIES_FAILURE,
  REJECT_OUTWARD_ENTRIES_REQUEST,
  REJECT_OUTWARD_ENTRIES_SUCCESS,
  REJECT_OUTWARD_ENTRIES_FAILURE,
  ADDITEMOUTWARD_ENTRIES_FAILURE,
  ADDITEMOUTWARD_ENTRIES_REQUEST,
  ADDITEMOUTWARD_ENTRIES_SUCCESS,
  CLEAR_OUTWARD_STATE,
  LIST_PO_REQUEST  ,
  BUNDLE_CHECK,
  BUNDLE_CHECK_SUCCESS,
  BUNDLE_CHECK_FAILURE,
  CLEARBUNDLE
} from "../../constants/ActionType";
import { clearOutwardState } from "../actions/OutwardEntries";
import { OUTWARDENTRIES_SERVICE } from "../../services/OutwardEntries"; // Adjust path if needed
import { APPCONFIG } from "../../config/AppConfig";

function* processScanOutwardEntriesAsync(action) {
  try {
    const { mode,po_number, assortment_number, carton_box,session_id } = action.payload;
    const response = yield call(
      OUTWARDENTRIES_SERVICE.PROCESS_SCAN_OUTWARDENTRIES,
      mode,
      po_number,
      assortment_number,
      carton_box,
      session_id

    );
    // axios-style: response.status === 200, response.data is the JSON body
    const { status, data } = response; // { status: 'SUCCESS', data: {...} }
    
    if (status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({
        type: PROCESS_SCAN_OUTWARD_ENTRIES_SUCCESS,
        
        payload: { data, status, mode },
      });
    } else {
      yield put({
        type: PROCESS_SCAN_OUTWARD_ENTRIES_FAILURE,
        payload: { data, status },
      });
    }
  } catch (error) {
    yield put({
      type: PROCESS_SCAN_OUTWARD_ENTRIES_FAILURE,
      payload: error?.response?.data || { error: "Something went wrong" },
    });
  }
}

export function* processScan_OutwardEntries() {
  yield takeEvery(
    PROCESS_SCAN_OUTWARD_ENTRIES_REQUEST,
    processScanOutwardEntriesAsync
  );
}


function* submitOutwardEntriesAsync(action) {
  try {
    const response = yield call(
      OUTWARDENTRIES_SERVICE.SUBMIT_OUTWARDENTRIES,
      action.payload
    );

    const status = response.data.status;
    const data = response.data;
    
     if (status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({
        type: SUBMIT_OUTWARD_ENTRIES_SUCCESS,
        payload: { data, status },
      });
       yield put(clearOutwardState());
    } else {
      yield put({
        type: SUBMIT_OUTWARD_ENTRIES_FAILURE,
        payload: { data, status },
      });
    }
    yield put({
          type: LIST_PO_REQUEST,
          payload: {}, 
        });
  } catch (error) {
    yield put({
      type: SUBMIT_OUTWARD_ENTRIES_FAILURE,
      payload: error?.response?.data || { error: "Something went wrong" },
    });
  }
}

export function* submitOutwardEntries() {
  yield takeEvery(SUBMIT_OUTWARD_ENTRIES_REQUEST, submitOutwardEntriesAsync);
}

// ---- Reject Saga ----
function* rejectOutwardEntriesAsync(action) {
  try {
    const response = yield call(
      OUTWARDENTRIES_SERVICE.REJECT_OUTWARDENTRIES,
      action.payload
    );
    const { status, data } = response.data;

    if (status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({
        type: REJECT_OUTWARD_ENTRIES_SUCCESS,
        payload: { data, status },
      });
       yield put(clearOutwardState());
    } else {
      yield put({
        type: REJECT_OUTWARD_ENTRIES_FAILURE,
        payload: { data, status },
      });
    }
  } catch (error) {
    yield put({
      type: REJECT_OUTWARD_ENTRIES_FAILURE,
      payload: error?.response?.data || { error: "Something went wrong" },
    });
  }
}

export function* rejectOutwardEntries() {
  yield takeEvery(REJECT_OUTWARD_ENTRIES_REQUEST, rejectOutwardEntriesAsync);
}

function* bundlecheckAsync(action) {
  try {

    const response = yield call(
      OUTWARDENTRIES_SERVICE.BUNDLE_CHECK,
          action.payload 
    );
    // axios-style: response.status === 200, response.data is the JSON body
    const  status = response?.status;
    const data = response?.data; // { status: 'SUCCESS', data: {...} }
    console.log("SAGA BUNDLE",data);
    
    if (status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({
        type: BUNDLE_CHECK_SUCCESS,
        payload: data
      });
    } else {
      yield put({
        type: BUNDLE_CHECK_FAILURE,
        payload:response,
      });
    }
  } catch (error) {
    yield put({
      type: BUNDLE_CHECK_FAILURE,
      payload: error?.response?.data || { error: "Something went wrong" },
    });
  }
}

export function* bundle_check() {
  yield takeEvery(
    BUNDLE_CHECK,
    bundlecheckAsync
  );
}