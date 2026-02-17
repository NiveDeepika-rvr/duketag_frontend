import axios from "axios";
import { APICONFIG } from "../config/ApiConfig";

const HOST = APICONFIG.HOST;
const PO_API = APICONFIG.PO;

export const createPOService = async (formData) => {
  
  

  const response = await axios.post(
    HOST + PO_API.CREATE,
    formData
    
  );


  return response.data;
};

export const getPOService = async ({ po_number,search }) => {
 
  console.log(po_number,search,"mn")
  try {
    const response = await axios.post(HOST + PO_API.GET_PO, { po_number,search });
    console.log("get one po",response);
    
    return response.data; // { status, data }
  } catch (error) {
   
    throw error;
  }
};

// ------------------- LIST ALL POs -------------------
export const listPOService = async (
  page,
  page_size,
  search,
  from_date,
  to_date
) => {
  try {
    const response = await axios.post(HOST + PO_API.LIST, {
      page,
      page_size,
      search,
      from_date,
      to_date,
    });

 
    return response; // return full axios response
  } catch (error) {
    
    throw error;
  }
};

export const updatePOService = async (payload) => {
  const response = await axios.put(HOST + PO_API.UPDATE, payload);
  return response.data;
};

export const deletePOService = async (payload) => {
  const response = await axios.delete(
    HOST + PO_API.DELETE,
    { data: payload }
  );

  
  return response.data;
};

export const closePOService = async (payload) => {
  const response = await axios.post(HOST + PO_API.CLOSE, payload);
  return response.data;
};

export const updateSolidPo = async (payload) => {
  try {
    const response = await axios.put(
      APICONFIG.HOST + APICONFIG.PO.UPDATE_SOLID_PO,
      payload
    );


    return response.data;
  } catch (error) {

    throw error;
  }
};
export const getPOItemEdit = async (payload) => {
  const response = await axios.post(HOST + PO_API.GET_PO_ITEM, payload);
  return response.data;
};

export const editpo = async (payload) => {
  const response = await axios.put(HOST + PO_API.EDIT_PO, payload);
  return response.data;
};
export const pendingeditpo = async (payload) => {
  const response = await axios.put(HOST + PO_API.PENDING_EDIT_PO, payload);
  return response.data;
}
export const PO_SERVICE = {
  CREATEPOSERVICE: createPOService,
  LISTPOSERVICE: listPOService,
  GETPOSERVICE: getPOService,
  UPDATEPOSERVICE: updatePOService,
  DELETEPOSERVICE: deletePOService,
  CLOSEPOSERVICE: closePOService,
  UPDATESOLIDPO: updateSolidPo,
  GETPOITEMEDIT: getPOItemEdit,
  EDITPO:editpo,
  PENDINGEDITPO:pendingeditpo
};
