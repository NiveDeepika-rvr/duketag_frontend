import axios from "axios";
import { APICONFIG } from "../config/ApiConfig";
import { BUNDLE_CHECK } from "../constants/ActionType";

const HOST = APICONFIG.HOST;
const OUTWARDENTRIES_API = APICONFIG.OUTWARD_ENTRIES;

const processScanOutwardEntries = async (mode,po_number,assortment_number,carton_box,session_id) => {
  try {
    const response = await axios.post(
      HOST + OUTWARDENTRIES_API.PROCESS_SCAN_OUTWARD_ENTRIES,
      { mode,po_number,assortment_number,carton_box,session_id},   
      { withCredentials: true }        // ✅ config (separate)
    );


    return response.data; // backend returns {status, data}
  } catch (error) {
    throw error;
  }
};




const submitOutwardEntries = async (payload) => {
  try {
    const response = await axios.post(
      HOST + OUTWARDENTRIES_API.SUBMIT_OUTWARD_ENTRIES,
      payload,
      { withCredentials: true }
    );

    return response;
  } catch (error) {
    throw error;
  }
};

// --- Reject outward entries ---
const rejectOutwardEntries = async (payload) => {
  try {
    const response = await axios.post(
      HOST + OUTWARDENTRIES_API.REJECT_OUTWARD_ENTRIES,
      payload,
      { withCredentials: true }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

const bundlecheckEntries = async (payload) => {
  const response = await axios.post(
    HOST + OUTWARDENTRIES_API.BUNDLE_CHECK,
    payload
  );
  console.log("SERVICE BUNDLE",response);
  
  return response.data; // ✅ returns { status, data }
};

export const OUTWARDENTRIES_SERVICE = {
  PROCESS_SCAN_OUTWARDENTRIES: processScanOutwardEntries,
  SUBMIT_OUTWARDENTRIES: submitOutwardEntries,
  REJECT_OUTWARDENTRIES: rejectOutwardEntries,
  BUNDLE_CHECK : bundlecheckEntries
};
