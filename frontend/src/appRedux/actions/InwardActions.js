// src/appRedux/actions/inward.js
import {
  PROCESS_SCAN_INWARD_REQUEST,
  GET_ITEMS_REQUEST,
  ADD_ITEM_REQUEST,
  DELETE_ITEM_REQUEST,
  GET_ITEMS_FROM_DESKTOP_REQUEST
} from "../../constants/ActionType";

// 🔹 process scan inward
export const processScanInward = () => ({
  type: PROCESS_SCAN_INWARD_REQUEST,
});

// 🔹 get all items
export const getItems = () => ({
  type: GET_ITEMS_REQUEST,
});

// 🔹 add / update item
export const addItem = (payload) => ({
  type: ADD_ITEM_REQUEST,
  payload, // expects { company_code, item_code, item_name, article_no, style, size, colour }
});

// 🔹 delete item by code
export const deleteItem = (item_code) => ({
  type: DELETE_ITEM_REQUEST,
  payload: { item_code },
});
export const getItemsFromDesktop = () => ({
  type: GET_ITEMS_FROM_DESKTOP_REQUEST,
});