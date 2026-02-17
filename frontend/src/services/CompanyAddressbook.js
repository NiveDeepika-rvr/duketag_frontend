import axios from "axios";
import { APICONFIG } from "../config/ApiConfig";

const HOST = APICONFIG.HOST;
const COMPANY_ADDRESSBOOK_API = APICONFIG.COMPANY_ADDRESSBOOK;

const getCompanyAddressBook = async () => {
  
  try {
    const response = await axios.get(HOST + COMPANY_ADDRESSBOOK_API.GET_COMPANY_ADDRESS, {
      withCredentials: true,
    });

    return response.data;
  } catch (error) {
  
    throw error;
  }
};

const createCompanyAddress = async (payload) => {
 
  try {
    const response = await axios.post(HOST + COMPANY_ADDRESSBOOK_API.ADD_COMPANY_ADDRESS, payload, {
      withCredentials: true,
    });
   
    return response; 
  } catch (error) {
    
    throw error;
  }
};

export const COMPANY_ADDRESS_SERVICE = {
  GET_COMPANY_ADDRESS: getCompanyAddressBook,
  ADD_COMPANY_ADDRESS: createCompanyAddress,
};