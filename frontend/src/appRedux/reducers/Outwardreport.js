import {
  OUTWARD_REPORT_GET,
  OUTWARD_REPORT_GET_SUCCESS,
  OUTWARD_REPORT_GET_ERROR,
  SALES_GET,
  SALES_GET_SUCCESS,
  SALES_GET_ERROR,
  OUTWARD_ENTRIES_ALL_GET,
  OUTWARD_ENTRIES_ALL_GET_SUCCESS,
  OUTWARD_ENTRIES_ALL_GET_ERROR,
  OUTWARD_REPORT_ALL_GET,
  OUTWARD_REPORT_ALL_GET_SUCCESS,
  OUTWARD_REPORT_ALL_GET_ERROR,
} from "../../constants/ActionType";

const INIT_STATE = {
  reports: [],
  sales: [],
  reportsAll: [], // all grouped reports
  entriesAll: [],
  summary: {},
  pagination: {},
  pagination_report: {},
  summary_report: {},
  loading: false,
  error: null,
};

const Report = (state = INIT_STATE, action) => {
  switch (action.type) {
    case OUTWARD_REPORT_GET:
      return { ...state, loading: true };

    case OUTWARD_REPORT_GET_SUCCESS:
      
      return {
        ...state,
        loading: false,
        reports: action.payload.entries,
        pagination_report: action.payload.pagination,
        summary_report: action.payload.summary,
        error: null,
      };

    case OUTWARD_REPORT_GET_ERROR:
      return { ...state, loading: false, error: action.payload };

    case SALES_GET:
      return { ...state, loading: true, error: null };

    case SALES_GET_SUCCESS:
     
      return {
        ...state,
        loading: false,
        sales: action.payload.data || [],
        summary: action.payload.summary || {},
        pagination: action.payload.pagination || {},
        error: null,
      };

    case SALES_GET_ERROR:
      return { ...state, loading: false, error: action.payload };
    case OUTWARD_ENTRIES_ALL_GET:
      return { ...state, loading: true, error: null };
    case OUTWARD_ENTRIES_ALL_GET_SUCCESS:
      return { ...state, loading: false, entriesAll: action.payload.entries };
    case OUTWARD_ENTRIES_ALL_GET_ERROR:
      return { ...state, loading: false, error: action.payload };

    // Outward Reports All
    case OUTWARD_REPORT_ALL_GET:
      return { ...state, loading: true, error: null };
    case OUTWARD_REPORT_ALL_GET_SUCCESS:
      
      return { ...state, loading: false, reportsAll: action.payload };
    case OUTWARD_REPORT_ALL_GET_ERROR:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

export default Report;
