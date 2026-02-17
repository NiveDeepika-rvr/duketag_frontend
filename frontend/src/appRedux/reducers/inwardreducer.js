// src/appRedux/reducers/inward.js
import {
  PROCESS_SCAN_INWARD_REQUEST,
  PROCESS_SCAN_INWARD_SUCCESS,
  PROCESS_SCAN_INWARD_FAILURE,
  GET_ITEMS_REQUEST,
  GET_ITEMS_SUCCESS,
  GET_ITEMS_FAILURE,
  ADD_ITEM_REQUEST,
  ADD_ITEM_SUCCESS,
  ADD_ITEM_FAILURE,
  DELETE_ITEM_REQUEST,
  DELETE_ITEM_SUCCESS,
  DELETE_ITEM_FAILURE,
  GET_ITEMS_FROM_DESKTOP_REQUEST,
  GET_ITEMS_FROM_DESKTOP_SUCCESS,
  GET_ITEMS_FROM_DESKTOP_FAILURE
} from "../../constants/ActionType";

const initialState = {
  scannedItems: [],  // from process_scan_inward
  items: [],  
    desktopItems: [],       // list of items
  loading: false,
  error: null,
};

export default function inwardReducer(state = initialState, action) {
  switch (action.type) {
    // 🔄 Start loading
    case PROCESS_SCAN_INWARD_REQUEST:
    case GET_ITEMS_REQUEST:
    case ADD_ITEM_REQUEST:
    case DELETE_ITEM_REQUEST:
      return { ...state, loading: true, error: null };

    // ✅ Process Scan Inward
    case PROCESS_SCAN_INWARD_SUCCESS:
      return {
        ...state,
        loading: false,
        scannedItems: action.payload?.data?.scanned_items || [],
      };

    // ✅ Get Items
    case GET_ITEMS_SUCCESS:
      return {
        ...state,
        loading: false,
        items: action.payload?.data || [],
      };

    // ✅ Add Item
    case ADD_ITEM_SUCCESS:
      return {
        ...state,
        loading: false,
        items: [...state.items, action.payload?.data?.item],
      };

    // ✅ Delete Item
    case DELETE_ITEM_SUCCESS:
      return {
        ...state,
        loading: false,
        items: state.items.filter(
          (item) => item.item_code !== action.payload?.data?.item_code
        ),
      };
       case GET_ITEMS_FROM_DESKTOP_SUCCESS:
      return {
        ...state,
        loading: false,
        desktopItems: action.payload?.data || [],  // store CSV data here
      };
    // ❌ Failures
    case PROCESS_SCAN_INWARD_FAILURE:
    case GET_ITEMS_FAILURE:
    case ADD_ITEM_FAILURE:
    case DELETE_ITEM_FAILURE:
      return { ...state, loading: false, error: action.payload };
      case GET_ITEMS_FROM_DESKTOP_FAILURE:   // ✅ new
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
