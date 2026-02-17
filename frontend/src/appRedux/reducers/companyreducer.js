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
  COLLECTION_TIME_FAILURE,
  COLLECTION_TIME_SUCCESS,
  COLLECTION_TIME_REQUEST,
  COLLECTION_GET_TIME_FAILURE,
  COLLECTION_GET_TIME_SUCCESS,
  COLLECTION_TIME_FETCH,
  GET_DEVICE_CONFIG,
  GET_DEVICE_CONFIG_SUCCESS,
  GET_DEVICE_CONFIG_FAILURE,
  UPDATE_DEVICE_CONFIG,
  UPDATE_DEVICE_CONFIG_FAILURE,
  UPDATE_DEVICE_CONFIG_SUCCESS,
  UPDATE_PARTITION_CONFIG,
  UPDATE_PARTITION_CONFIG_FAILURE,
  UPDATE_PARTITION_CONFIG_SUCCESS,
  TOGGLE_WEIGHT_SUCCESS,TOGGLE_WEIGHT,TOGGLE_WEIGHT_FAILURE
} from "../../constants/ActionType";

const initialState = {
  // collectionTime: 8,
  scannedEpics: [],
  scannedCompanyCode: null,
  companies: [],
  collectionTime: null,
  deviceConfig: null,
  loading: false,
  error: null,
};

export default function companyReducer(state = initialState, action) {
  switch (action.type) {
    // 🔄 Start loading
    case PROCESS_SCAN_REQUEST:
    case FETCH_COMPANIES_REQUEST:
    case COLLECTION_TIME_FETCH:
    case ADD_COMPANY_REQUEST:
      return { ...state, loading: true, error: null };

    // ✅ Process Scan
    case PROCESS_SCAN_SUCCESS:
      const storedEpcs = action.payload?.data?.stored_epcs || [];
      return {
        ...state,
        loading: false,
        scannedEpics: storedEpcs,
        scannedCompanyCode:
          storedEpcs.length > 0 ? storedEpcs[0].company_code : null,
      };

    // ✅ Fetch Companies
    case FETCH_COMPANIES_SUCCESS:
      return {
        ...state,
        loading: false,
        companies: action.payload?.data || [],
      };

    // ✅ Add Company
    case ADD_COMPANY_SUCCESS:
      // payload.data.message exists; we can optionally append new companies if returned
      return { ...state, loading: false };

    case COLLECTION_TIME_REQUEST:
      return { ...state, loading: true, error: null };
    case COLLECTION_TIME_SUCCESS:
      return {
        ...state,
        loading: false,
        collectionTime: action.payload.collection_time,
      };
    case COLLECTION_GET_TIME_SUCCESS:
      return {
        ...state,
        loading: false,
        collectionTime: action.payload.collection_time,
      };

    case COLLECTION_TIME_FAILURE:
      return { ...state, loading: false, error: action.payload };
    // ❌ Failures
    case PROCESS_SCAN_FAILURE:
    case FETCH_COMPANIES_FAILURE:
    case ADD_COMPANY_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case COLLECTION_GET_TIME_FAILURE:

    case GET_DEVICE_CONFIG:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case GET_DEVICE_CONFIG_SUCCESS:

      return {
        ...state,
        loading: false,
        deviceConfig: action.payload.data,
        error: null,
      };

    case GET_DEVICE_CONFIG_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case UPDATE_DEVICE_CONFIG:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case UPDATE_DEVICE_CONFIG_SUCCESS:
      return {
        ...state,
        loading: false,
        deviceConfig: action.payload.data,
        error: null,
      };

    case UPDATE_DEVICE_CONFIG_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case UPDATE_DEVICE_CONFIG_SUCCESS:
       return {
      ...state,
    }
    case TOGGLE_WEIGHT:
       return {
      ...state,
    }
    case TOGGLE_WEIGHT_SUCCESS:
       return {
      ...state,loading:true
    }
    case TOGGLE_WEIGHT_FAILURE:
       return {
      ...state,loading:false
    }
    default:
      return state;
  }
  
}
