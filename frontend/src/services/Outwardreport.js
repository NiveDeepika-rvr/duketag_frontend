import axios from "axios";
import { APICONFIG } from "../config/ApiConfig";

const HOST = APICONFIG.HOST;
const OUTWARDREPORT_API = APICONFIG.OUTWARD_REPORT;

const getReport = async (params) => {
  try {
    
    
    const response = await axios.get(
      HOST + OUTWARDREPORT_API.GET_REPORT,
      {
        params,
        withCredentials: true,
      }
    );

   
    return response.data;
  } catch (error) {
   
    throw error;
  }
};

const getSales = async (params = {}) => {
  try {
    const response = await axios.get(HOST + OUTWARDREPORT_API.GET_SALES, {
      params,           // ✅ pass search, fromDate, toDate, page, page_size
      withCredentials: true,
    });
    console.log(response.data,"response")
    return response.data;
  } catch (error) {
    throw error;
  }
};
const getOutwardEntriesAll = async (params = {}) => {
  try {
    const response = await axios.get(HOST + OUTWARDREPORT_API.GET_REPORT_ALL, {
      params,
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// -------------------- All Outward Reports (Grouped) --------------------
const getOutwardReportsAll = async (params = {}) => {
  try {
    const response = await axios.get(HOST + OUTWARDREPORT_API.GET_SALES_ALL, {
      params,
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};


export const OUTWARDREPORT_SERVICE = {
  OUTWARDREPORT: getReport,
  OUTWARDSALES:getSales,
  OUTWARDENTRIESALL: getOutwardEntriesAll,
  OUTWARDREPORTALL: getOutwardReportsAll,
  
};