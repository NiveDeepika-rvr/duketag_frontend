import axios from "axios";
import { APICONFIG } from "../config/ApiConfig";

const HOST = APICONFIG.HOST;
const ADDRESSBOOK_API = APICONFIG.ADDRESSBOOK;

const getAddressBook = async () => {

  try {
    const response = await axios.get(HOST + ADDRESSBOOK_API.GET_ADDRESS, {
      withCredentials: true,
    });

    return response.data;
  } catch (error) {
    
    throw error;
  }
};

const createAddress = async (payload) => {
  
  try {
    const response = await axios.post(HOST + ADDRESSBOOK_API.ADD_ADDRESS, payload, {
      withCredentials: true,
    });
   
    return response; 
  } catch (error) {
   
    throw error;
  }
};

export const ADDRESS_SERVICE = {
  GET_ADDRESS: getAddressBook,
  ADD_ADDRESS: createAddress,
};