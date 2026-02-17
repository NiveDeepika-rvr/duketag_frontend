import axios from "axios";
import { APICONFIG } from "../config/ApiConfig";

const HOST = APICONFIG.HOST;
const INWARD_API=APICONFIG.INWARD;

export const processScanInwardService = async () => {
  const response = await axios.get(HOST + INWARD_API.PROCESS_SCAN_INWARD);
  return response.data;
};

export const getItemsService = async () => {
  const response = await axios.get(HOST+  INWARD_API.GET_ITEM_INWARD);
  return response.data;
};

export const addItemService = async (payload) => {
  const response = await axios.post(HOST+  INWARD_API.ADD_ITEM_INWARD,payload);
  return response.data;
};

export const deleteItemService = async (payload) => {
  const response = await axios.delete(HOST + INWARD_API.DELETE_ITEM_INWARD, {
    data: payload,   // ✅ send item_code in request body
  });
  return response.data;
};
export const getItemsFromDesktopService = async () => {
  const response = await axios.get(HOST + INWARD_API.GET_ITEM_FROM_DESKTOP);
  return response.data;
};


export const INWARD_SERVICE = {
  PROCESS_SCAN_INWARDSERVICE:processScanInwardService,
  GET_ITEM_SERVICE:getItemsService,
  ADD_ITEM_SERVICE:addItemService,
  DELETE_ITEM_SERVICE:deleteItemService,
  GET_ITEM_FROM_DESKTOP_SERVICE: getItemsFromDesktopService,

};





// // src/appRedux/services/purchaseOrder.js
// import axios from "axios";
// import { APICONFIG } from "../config/ApiConfig";

// const HOST = APICONFIG.HOST;
// const PO_API =APICONFIG.PO;
// export const createPOService = async (payload) => {
//   const response = await axios.post(HOST + PO_API.CREATE, payload);
//   return response.data;
// };

// export const listPOService = async () => {

//   const response = await axios.get(HOST + PO_API.LIST);
//   console.log(response,"response from service")
//   return response.data;
// };

// export const getPOService = async (payload) => {
//   const response = await axios.post(HOST + PO_API.GET, payload);
//   return response.data;
// };


// export const updatePOService = async (payload) => {
//   // payload should contain at least { poid: "PO123", ...fields to update }
//   const response = await axios.put(HOST + PO_API.UPDATE, payload);
//   return response.data;
// };

// // ✅ Delete PO by poid
// export const deletePOService = async (payload) => {
//   // payload should contain { poid: "PO123" }
//   const response = await axios.delete(HOST + PO_API.DELETE, { data: payload });
//   return response.data;
// };

// export const PO_SERVICE = {
//   CREATEPOSERVICE: createPOService,
//   LISTPOSERVICE: listPOService,
//   GETPOSERVICE: getPOService,
//   UPDATEPOSERVICE: updatePOService,
//   DELETEPOSERVICE: deletePOService,
// };