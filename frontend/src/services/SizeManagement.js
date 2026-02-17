import axios from "axios";
import { APICONFIG } from "../config/ApiConfig";

const HOST = APICONFIG.HOST;
const SIZES_API = APICONFIG.SIZES;


export const createSize = async (payload) => { 
    try {
    const response = await axios.post(
    HOST + SIZES_API.CREATE,
    payload
  );

  return response.data;
    } catch (error) {

    throw error;
    }
  
};

export const listSize = async () => {
  try {
    const response = await axios.get(HOST + SIZES_API.LIST);
    return response.data; // backend already returns array
  } catch (error) {

    throw error;
  }
};


export const deleteSize = async (payload) => {
  const response = await axios.delete(
    HOST + SIZES_API.DELETE,
    { data: payload }
  );

  
  return response.data;
};


export const SIZE_SERVICE = {
  CREATESIZESERVICE: createSize,
  LISTSIZESERVICE: listSize,
  DELETESIZESERVICE: deleteSize,
};