



import {
  PROCESS_SCAN_OUTWARD_ENTRIES_REQUEST,
  PROCESS_SCAN_OUTWARD_ENTRIES_SUCCESS,
  PROCESS_SCAN_OUTWARD_ENTRIES_FAILURE,
  SUBMIT_OUTWARD_ENTRIES_REQUEST,
  REJECT_OUTWARD_ENTRIES_REQUEST,
  SUBMIT_OUTWARD_ENTRIES_FAILURE,
  REJECT_OUTWARD_ENTRIES_FAILURE,
  SUBMIT_OUTWARD_ENTRIES_SUCCESS,
  REJECT_OUTWARD_ENTRIES_SUCCESS,
  SUBMIT_OUTWARD_ENTRIES_CONFIRMATION_REQUIRED,
  ADDITEMOUTWARD_ENTRIES_FAILURE,
  ADDITEMOUTWARD_ENTRIES_REQUEST,
  ADDITEMOUTWARD_ENTRIES_SUCCESS,
  CLEAR_SCANNED_ITEMS,
  CLEAR_OUTWARD_STATE,
  CLEAR_BLINK,
  BUNDLE_CHECK,
  BUNDLE_CHECK_SUCCESS,
  BUNDLE_CHECK_FAILURE,
  CLEARBUNDLE
} from "../../constants/ActionType";

const initialState = {
  loading: false,
  scannedData: null,
  error: null,
  updatedpos: [],
 submitSuccess:null,
  addData: null,
  admin:[],
  rejectLoading: false,
  rejectResult: null,
  rejectError: null,
  missmatch:null,
  submiterror:[],
  bundleResult:[]
  
};

const outwardScanReducer = (state = initialState, action) => {
 
  
  switch (action.type) {
    case PROCESS_SCAN_OUTWARD_ENTRIES_REQUEST:
      return { ...state, loading: true, error: null };
    case PROCESS_SCAN_OUTWARD_ENTRIES_SUCCESS:
      if (action.payload.mode === "process_scan") {
        return { ...state, loading: false, scannedData: action.payload.data.summary,missmatch:action.payload.data};
      } else if (action.payload.mode === "add_item") {
        return { ...state, loading: false, scannedData: action.payload.data.summary,missmatch:action.payload.data };
      }
      return state;
    case PROCESS_SCAN_OUTWARD_ENTRIES_FAILURE:
      console.log(action.payload,"action.payload")
      return { ...state, loading: false,scannedData: action.payload.data.summary, missmatch:action.payload.data};

    case SUBMIT_OUTWARD_ENTRIES_REQUEST:
      return {
        ...state,
      };
    case CLEAR_BLINK:
      return{
        ...state,
        missmatch:null,
        submitSuccess:null,
        admin:[],
        // scannedData:[]
      }
    case SUBMIT_OUTWARD_ENTRIES_SUCCESS:
      return {
        ...state,
       submitSuccess:"true",
       updatedpos: action.payload.data.updatedpos || [],
       scannedData:[],
       missmatch:action.payload.data.valid,
       bundleResult:null
       
      };
    case SUBMIT_OUTWARD_ENTRIES_FAILURE:
     
     
      return {
        ...state,
        admin:action.payload.data.data,
        submiterror:[action.payload]
        
      };

    case SUBMIT_OUTWARD_ENTRIES_CONFIRMATION_REQUIRED:
      return {
        ...state,
       

      };
    case CLEAR_SCANNED_ITEMS:
      return {
        ...state,
        scannedData: { items: [], total_qty: 0, net_weight: 0 },
      };

    // --- Reject ---
    case REJECT_OUTWARD_ENTRIES_SUCCESS:
      return {
        ...state,
        rejectLoading: false,
        rejectResult: action.payload.data || true,
        scannedData: {
          items: [],
          total_qty: 0,
          net_weight: 0,
          company_name: "",
          company_code: "",
        },
      
      };
    case REJECT_OUTWARD_ENTRIES_SUCCESS:
      return {
        ...state,
        rejectLoading: false,
        rejectResult: action.payload.data,
      };
    case REJECT_OUTWARD_ENTRIES_FAILURE:
      return {
        ...state,
        rejectLoading: false,
        rejectError: {
          message:
            action.payload?.error?.message ||
            action.payload?.message ||
            "Something went wrong",
        },
         scannedData: { items: [], total_qty: 0, net_weight: 0 },
      };
    case BUNDLE_CHECK:
      return {
        ...state,
        loading: null,
        error: null,
        bundleResult: null,
      };

    case BUNDLE_CHECK_SUCCESS:
      console.log("REDUCE BUNDLE",action.payload);
      
      return {
        ...state,
        loading: false,
        bundleResult: action.payload,
      };
case BUNDLE_CHECK_FAILURE:
  return {
    ...state,
       loading:false,
    bundleResult: action.payload,
  };
  case CLEARBUNDLE:
    return{
      ...state,
bundleResult: null,
    }
    default:
      return state;
  }
};

export default outwardScanReducer;