import axios from "axios";
import { APICONFIG } from "../config/ApiConfig";
import { TOGGLE_WEIGHT } from "../constants/ActionType";

const HOST = APICONFIG.HOST;
const COMPANY_API = APICONFIG.COMPANY; // define endpoints here

export const processScanService = async () => {
  const response = await axios.get(`${HOST}${COMPANY_API.PROCESS_SCAN}`);
  return response.data;
};

export const fetchCompaniesService = async () => {
  const response = await axios.get(`${HOST}${COMPANY_API.GET_COMPANIES}`);
  return response.data;
};

export const addCompanyService = async (payload) => {
  const response = await axios.post(`${HOST}${COMPANY_API.ADD_COMPANIES}`, payload);
  return response.data;
};

export const addCollectionTime = async (payload) => {
  const response = await axios.post(`${HOST}${COMPANY_API.COLLECTION_TIME}`, payload);
  return response.data;
};

export const getCollectionTime = async () => {
  const response = await axios.get(`${HOST}${COMPANY_API.COLLECTION_TIME}`);
  return response.data;
};

export const getDeviceConfigService = async () => {
  try {
    const response = await axios.get(`${HOST}${COMPANY_API.GET_DEVICE_CONFIG}`);
    return response.data;
  } catch (error) {
    
    throw error;
  }
};

export const updateDeviceConfigService = async (payload) => {
  try {
    const response = await axios.post(`${HOST}${COMPANY_API.UPDATE_DEVICE_CONFIG}`, payload);
    return response.data;
  } catch (error) {
    
    throw error;
  }
};

export const updatePartition=async(payload)=>{
  try{
    const response=await axios.post(`${HOST}${COMPANY_API.UPDATE_PARTITION_CONFIG}`,payload);
    return response.data;
  }
  catch(error){
    throw error;
  }
}
export const togglWeight = async () => {
  const response = await axios.get(`${HOST}${COMPANY_API.TOGGLE_WEIGHT}`);
  console.log(response,"response")
  return response.data;
};

export const COMPANY_SERVICE = {
  PROCESS_SCAN_SERVICE: processScanService,
  FETCH_COMPANIES_SERVICE: fetchCompaniesService,
  ADD_COMPANY_SERVICE: addCompanyService,
  ADD_COLLECTIONTIME:addCollectionTime,
  GET_COLLECTION_TIME:getCollectionTime,
  GET_DEVICE_CONFIG: getDeviceConfigService,
  UPDATE_DEVICE_CONFIG: updateDeviceConfigService,
  UPDATE_PARTTION:updatePartition,
  TOGGLE_WEIGHT:togglWeight
};
