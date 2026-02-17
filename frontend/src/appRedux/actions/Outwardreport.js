import {
  OUTWARD_REPORT_GET,
  OUTWARD_REPORT_GET_SUCCESS,
  OUTWARD_REPORT_GET_ERROR,
  SALES_GET,
  SALES_GET_SUCCESS,
  SALES_GET_ERROR,
  OUTWARD_REPORT_ALL_GET,
  OUTWARD_ENTRIES_ALL_GET,
} from "../../constants/ActionType";

export const getReports = (payload = {}) => {
  

  return {
    type: OUTWARD_REPORT_GET,
    payload: payload,
  };
};

export const getSales = (payload = {}) => {


  return {
    type: SALES_GET, // ✅ correct sales type
    payload: payload,
  };
};

export const getOutwardEntriesAll = (payload = {}) => {
  return {
    type: OUTWARD_ENTRIES_ALL_GET,
    payload,
  };
};

export const getOutwardReportsAll = (payload = {}) => {
  return {
    type: OUTWARD_REPORT_ALL_GET,
    payload,
  };
};
