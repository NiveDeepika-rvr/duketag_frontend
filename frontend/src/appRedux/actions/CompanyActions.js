import {
  PROCESS_SCAN_REQUEST,
  FETCH_COMPANIES_REQUEST,
  ADD_COMPANY_REQUEST,
  COLLECTION_TIME_REQUEST,COLLECTION_TIME_FETCH,
  GET_DEVICE_CONFIG,
  GET_DEVICE_CONFIG_SUCCESS,
  GET_DEVICE_CONFIG_FAILURE,
  UPDATE_DEVICE_CONFIG,
  UPDATE_DEVICE_CONFIG_SUCCESS,
  UPDATE_DEVICE_CONFIG_FAILURE,
  UPDATE_PARTITION_CONFIG,
  TOGGLE_WEIGHT,
} from "../../constants/ActionType";

// 🔹 process scan EPC
export const processScan = () => ({
  type: PROCESS_SCAN_REQUEST,
});

// 🔹 fetch all companies
export const fetchCompanies = () => ({
  type: FETCH_COMPANIES_REQUEST,
});

// 🔹 add/update company (single or multiple)
export const addCompany = (payload) => ({
  type: ADD_COMPANY_REQUEST,
  payload, // { company_code, company_name } or { companies: [...] }
});
export const setCollectionTime = (time) => ({
  type: COLLECTION_TIME_REQUEST,
  payload: { collection_time: time },
});

export const fetchCollectionTime = () => ({
  type: COLLECTION_TIME_FETCH,    // GET
});


export const getDeviceConfig = () => {
    return {
        type:GET_DEVICE_CONFIG,
    };
};

export const getDeviceConfigSuccess = (deviceConfig)=>{
    return{
        type:GET_DEVICE_CONFIG_SUCCESS,
        payload:deviceConfig,
    };
};

export const getDeviceConfigError = (error) => {
    return{
        type:GET_DEVICE_CONFIG_FAILURE,
        payload:error,
    };
};

export const addDeviceConfig = (payload) => {
    return {
        type:UPDATE_DEVICE_CONFIG,
        payload:payload,
    };
};

export const addDeviceConfigSuccess = (payload) => {
    return{
        type:UPDATE_DEVICE_CONFIG_SUCCESS,
        payload: payload,
    };
};

export const addDeviceConfigError = (payload) => {
    return {
        type:UPDATE_DEVICE_CONFIG_FAILURE,
        payload:payload,
    };
};

export const updatepartion=(payload)=>{
  return {
    type:UPDATE_PARTITION_CONFIG,
    payload:payload
  }
}


export const toggle_weight=()=>{
  return {
    type:TOGGLE_WEIGHT,
   
  }
}