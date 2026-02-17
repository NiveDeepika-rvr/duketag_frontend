import {
  CREATE_PO_REQUEST,
  CREATE_PO_SUCCESS,
  CREATE_PO_FAILURE,
  LIST_PO_REQUEST,
  LIST_PO_SUCCESS,
  LIST_PO_FAILURE,
  GET_PO_REQUEST,
  GET_PO_SUCCESS,
  GET_PO_FAILURE,
  UPDATE_PO_REQUEST,
  UPDATE_PO_SUCCESS,
  UPDATE_PO_FAILURE,
  DELETE_PO_REQUEST,
  DELETE_PO_SUCCESS,
  DELETE_PO_FAILURE,
  CLOSE_PO_REQUEST,
  CLOSE_PO_SUCCESS,
  CLOSE_PO_FAILURE,
  CLEAR_CURRENT_PO,
  CREATE_PO_NULL,
  CLEAR_CREATE_PO_ERROR,
  UPDATE_SOLID_PO,
  UPDATE_SOLID_PO_SUCCESS,
  UPDATE_SOLID_PO_FAILURE,
  GET_POITEM_EDIT_SUCCESS,
  EDIT_PO_SUCCESS,
  PENDING_EDIT_PO_SUCCESS,
} from "../../constants/ActionType";

const initialState = {
  pos: [],
  currentPO: null,
  loading: false,
  error: null,
  createPoerror: [],
  poList: [],
  page: null,
  pageSize: null,
  totalRecords: 0,
  totalPages: 1,
  createpo:null,
  createPOSuccess:null,
  count:null,
  editpo:[],
  editpopayload:[],
  pendingeditpo:[]
};

export default function purchaseOrderReducer(state = initialState, action) {
  switch (action.type) {
    // =======================
    // REQUESTS
    // =======================
    case CREATE_PO_REQUEST:
    case LIST_PO_REQUEST:
    case GET_PO_REQUEST:
    case UPDATE_PO_REQUEST:
    case DELETE_PO_REQUEST:
    case CLOSE_PO_REQUEST:
      return { ...state, loading: true, error: null };

    // =======================
    // CREATE PO
    // =======================
    case CREATE_PO_SUCCESS: {
      const newPO = action.payload; // Already data from saga
      return {
        ...state,
        loading: false,
        pos: [...state.pos, newPO],
        createPOSuccess: "true",
        count:action.payload.created_items
      };
    }
    case CREATE_PO_NULL:{
      return {
        ...state,
        createPOSuccess:null,
        count:null,
      }
    }
     
    // =======================
    // LIST PO
    // =======================
    case LIST_PO_SUCCESS:
      return {
        ...state,
        loading: false,
        poList: action.payload.data ?? [],
        page: action.payload.page ?? 1,
        pageSize: action.payload.page_size ?? 20,
        totalRecords: action.payload.total_records ?? 0,
        totalPages: action.payload.total_pages ?? 1,
      };

    // =======================
    // GET PO
    // =======================
    case GET_PO_SUCCESS: {
      const po = action.payload; // Already data from saga
      return {
        ...state,
        loading: false,
        currentPO: po,
      };
    }

    // =======================
    // UPDATE PO
    // =======================
    case UPDATE_PO_SUCCESS: {
      const updatedPO = action.payload;
      return {
        ...state,
        loading: false,
        pos: state.pos.map((po) =>
          po.po_number === updatedPO.po_number ? updatedPO : po
        ),
        currentPO:
          state.currentPO?.po_number === updatedPO.po_number
            ? updatedPO
            : state.currentPO,
      };
    }

    // =======================
    // DELETE PO
    // =======================
    case DELETE_PO_SUCCESS: {
      const deletedPO = action.payload;
     

      return {
        ...state,
        loading: false,
        pos: state.pos.filter((po) => po.po_number !== deletedPO.po_number),
        currentPO:
          state.currentPO?.po_number === deletedPO.po_number
            ? null
            : state.currentPO,
      };
    }

    // =======================
    // CLOSE PO
    // =======================
    case CLOSE_PO_SUCCESS: {
      const closedPO = action.payload;
      return {
        ...state,
        loading: false,
        pos: state.pos.map((po) =>
          po.po_number === closedPO.po_number ? { ...po, is_closed: true } : po
        ),
        currentPO:
          state.currentPO?.po_number === closedPO.po_number
            ? { ...state.currentPO, is_closed: true }
            : state.currentPO,
      };
    }
    case CLEAR_CURRENT_PO:
      return {
        ...state,
        currentPO: null,
      };
    // =======================
    // FAILURES
    // =======================
    case CREATE_PO_FAILURE:
      const data = action.payload.data;
      return {
        ...state,
        createPoerror:data.error,
        createpo:"true",
        
       }
  case CLEAR_CREATE_PO_ERROR:
       return {
    ...state,
    createPoerror: [],
    createpo:null,
    count:null

  };
    case LIST_PO_FAILURE:
    case GET_PO_FAILURE:
    case UPDATE_PO_FAILURE:
    case DELETE_PO_FAILURE:
    case CLOSE_PO_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case UPDATE_SOLID_PO:
      return { ...state, loading: true, error: null };

    case UPDATE_SOLID_PO_SUCCESS: {
      const updatedPO = action.payload;
      return {
        ...state,
        loading: false,
        pos: state.pos.map((po) =>
          po.po_number === updatedPO.po_number ? updatedPO : po
        ),
        currentPO:
          state.currentPO?.po_number === updatedPO.po_number
            ? {
                ...state.currentPO,
                items: updatedPO.items ?? state.currentPO.items,
              }
            : state.currentPO,
      };
    }

    case UPDATE_SOLID_PO_FAILURE:
      return { ...state, loading: false, error: action.payload };

    case GET_POITEM_EDIT_SUCCESS:
      console.log("In reducer",action.payload)
      return{
        ...state,
        loading:false,
        editpo:action.payload
   
      }
      case EDIT_PO_SUCCESS:
      console.log("In reducer",action.payload)
      return{
        ...state,
        loading:false,

   
      }
      case PENDING_EDIT_PO_SUCCESS:
      console.log("In reducer",action.payload)
      return{
        ...state,
        loading:false,
    
   
      }
    default:
      return state;
  }
}
