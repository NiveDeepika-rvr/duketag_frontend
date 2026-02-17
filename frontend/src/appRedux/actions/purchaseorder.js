import {
  CREATE_PO_REQUEST,
  LIST_PO_REQUEST,
  GET_PO_REQUEST,
  UPDATE_PO_REQUEST,
  DELETE_PO_REQUEST,
  CLOSE_PO_REQUEST,
  CLEAR_CREATE_PO_ERROR,
  CLEAR_CURRENT_PO,
  CREATE_PO_NULL,
  UPDATE_SOLID_PO,
  GET_POITEM_EDIT,
  PENDING_EDIT_PO,
  EDIT_PO
} from "../../constants/ActionType";

/* ======================
   CREATE PURCHASE ORDER
   ====================== */
export const createPO = (formData) => ({
  type: CREATE_PO_REQUEST,
  payload: formData, // FormData only
});

/* ======================
   LIST ALL POs
   ====================== */
export const listPO = (filters = {}) => ({
  type: LIST_PO_REQUEST,
  payload: filters,
});

/* ======================
   GET SINGLE PO
   ====================== */
export const getPO = (payload) => ({
  type: GET_PO_REQUEST,
  payload: payload,
});

/* ======================
   UPDATE PO
   ====================== */
export const updatePO = (payload) => ({
  type: UPDATE_PO_REQUEST,
  payload, // { po_number, ...fields }
});

/* ======================
   DELETE PO
   ====================== */
export const deletePO = (poid) => ({
  type: DELETE_PO_REQUEST,
  payload: { poid },
});

/* ======================
   CLOSE PO
   ====================== */
export const closePO = (po_number) => ({
  type: CLOSE_PO_REQUEST,
  payload: { po_number },
});
export const clearCreatePOError = () => ({
  type: CLEAR_CREATE_PO_ERROR,
});

export const clearCurrentPO = () => ({
  type: CLEAR_CURRENT_PO,
});

export const createPONull=()=>({
  type:CREATE_PO_NULL

});
export const updateSolidPO = (payload) => ({
  type: UPDATE_SOLID_PO,
  payload,
});


export const getPOitemEdit=(payload)=>({
  type:GET_POITEM_EDIT,
  payload,
});

export const pendingEditPO=(payload)=>({
  type:PENDING_EDIT_PO,
  payload,
});
export const editPO=(payload)=>({
  type:EDIT_PO,
  payload,
});