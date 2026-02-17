export const APICONFIG = Object.freeze({
  HOST: "http://localhost:8000/",

  COMPANY: {
    PROCESS_SCAN: "outward/process/",
    GET_COMPANIES: "outward/fetch_company/",
    ADD_COMPANIES: "outward/add_companies/",
    COLLECTION_TIME:"collectiontime/",
    GET_DEVICE_CONFIG:"get/deviceconfig/",
    UPDATE_DEVICE_CONFIG:"update/deviceconfig/",
    UPDATE_PARTITION_CONFIG:"setpartition/",
    TOGGLE_WEIGHT:"toggle_weight/"

  },
  USERS: {
    GET_USERS: "get/user/",
    ADD_USER: "create/user/",
  },
  LOGIN: {
    LOGIN_API: "login/verify/",
  },
  INWARD: {
    PROCESS_SCAN_INWARD: "inward/process_inward/",
    GET_ITEM_INWARD: "inward/fetch_item/",
    ADD_ITEM_INWARD: "inward/add_items/",
    DELETE_ITEM_INWARD: "inward/items/delete/",
     GET_ITEM_FROM_DESKTOP:"inward/items/get_iems_from_desktop/"
  },
  OUTWARD_ENTRIES: {
    PROCESS_SCAN_OUTWARD_ENTRIES:
      "outward_entries/process_scan_outward_entries/",
    // ADDITEMOUTWARD_ENTRIES:"outward_entries/additem/",
    SUBMIT_OUTWARD_ENTRIES: "outward_entries/submit/",
    REJECT_OUTWARD_ENTRIES: "outward_entries/reject_outward_entries/",
     BUNDLE_CHECK:"bundle_check/"
  },
  OUTWARD_REPORT: {
    GET_REPORT: "outward_report/get/",
    GET_SALES: "sales/get/",
    GET_SALES_ALL:"sales/all/",
    GET_REPORT_ALL:"outward_report/all/",

  },
  PO: {
    CREATE: "create_po/",
    LIST: "list_po/",
    GET: "get_po/",
    UPDATE: "update_po/",
    DELETE: "delete_po/",
    CLOSE: "close_po/",
    GET_PO:"get_one_po/",
    UPDATE_SOLID_PO:"update_solid_po/",
    GET_PO_ITEM:"get_po_item/",
    EDIT_PO:"edit_po/",
    PENDING_EDIT_PO:"pending_edit_po/"
  },
  ADDRESSBOOK: {
    GET_ADDRESS: "get/address",
    ADD_ADDRESS: "create/address/",
  },
  SIZES:{
    CREATE:"sizes/add/",
    LIST:"sizes/",
    DELETE:"sizes/delete/"
  },
  COMPANY_ADDRESSBOOK: {
    GET_COMPANY_ADDRESS: "get/caddress/",
    ADD_COMPANY_ADDRESS: "create/caddress/",
  }
});
