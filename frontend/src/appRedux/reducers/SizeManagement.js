import {
  CREATE_SIZE,
  CREATE_SIZE_SUCCESS,
  CREATE_SIZE_FAILURE,
  DELETE_SIZE,
  DELETE_SIZE_SUCCESS,
  DELETE_SIZE_FAILURE,
  LIST_SIZE,
  LIST_SIZE_SUCCESS,
  LIST_SIZE_FAILURE,
} from "../../constants/ActionType";

const initialState = {
  sizes: [],
  loading: false,
  error: null,
};

export default function sizeReducer(state = initialState, action) {
  switch (action.type) {
    // =====================
    // REQUESTS
    // =====================
    case CREATE_SIZE:
    case DELETE_SIZE:
    case LIST_SIZE:
      return { ...state, loading: true, error: null };

    // =====================
    // LIST
    // =====================
case LIST_SIZE_SUCCESS:
  return {
    ...state,
    loading: false,
    sizes: action.payload || [], // ✅ always array
  };


    case LIST_SIZE_FAILURE:
      return { ...state, loading: false, error: action.payload };

    // =====================
    // CREATE
    // =====================
    case CREATE_SIZE_SUCCESS:
      return {
        ...state,
        loading: false,
        sizes: [...state.sizes, action.payload],
      };

    case CREATE_SIZE_FAILURE:
      return { ...state, loading: false, error: action.payload };

    // =====================
    // DELETE
    // =====================
case DELETE_SIZE:
  return {
    ...state,
    loading: true,
    error: null,
  };

case DELETE_SIZE_SUCCESS:
    
  return {
    ...state,
    loading: false,
    sizes: state.sizes.filter(
      (size) => size.value !== action.payload.value
    ),
  };

case DELETE_SIZE_FAILURE: // ✅ fixed
  return {
    ...state,
    loading: false,
    error: action.payload,
  };



    default:
      return state;
  }
}
