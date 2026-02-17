import {
   PROCESS_SCAN_OUTWARD_ENTRIES_REQUEST,
  PROCESS_SCAN_OUTWARD_ENTRIES_SUCCESS,
  PROCESS_SCAN_OUTWARD_ENTRIES_FAILURE,
  SUBMIT_OUTWARD_ENTRIES_REQUEST,
  REJECT_OUTWARD_ENTRIES_REQUEST,
  CLEAR_OUTWARD_STATE,
  CLEAR_BLINK,
  BUNDLE_CHECK,
  CLEARBUNDLE
  // ADDITEMOUTWARD_ENTRIES_REQUEST

} from "../../constants/ActionType";

export const processScanOutwardEntries = (payload) => {
  return {
    type: PROCESS_SCAN_OUTWARD_ENTRIES_REQUEST,
    payload: payload,
  };
};


export const submitOutwardEntries = (payload) => ({
  type: SUBMIT_OUTWARD_ENTRIES_REQUEST,
  payload,
});


export const rejectOutwardEntries = (payload) => ({
  type: REJECT_OUTWARD_ENTRIES_REQUEST,
  payload,
});
export const clearOutwardState = () => ({
  type: CLEAR_OUTWARD_STATE,
});


export const cleartriggerblink=()=>({
  type:CLEAR_BLINK,

});

export const bundlecheck = (payload) => ({
  type: BUNDLE_CHECK,
  payload,
});


export const bundlecheckclear=()=>({
  type:CLEARBUNDLE
});