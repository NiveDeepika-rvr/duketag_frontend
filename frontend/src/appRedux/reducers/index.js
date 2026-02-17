import { combineReducers } from "redux";
import companyReducer from "./companyreducer";
import userReducer from "./User";
// import Inward from "./Inward";
import outwardScanReducer from "./OutwardEntries";
import Report from "./Outwardreport";
import loginReducer from "./Login";
import purchaseOrderReducer from "./purchaseorder";
// import Inwardnew from './Inwardnew';
import Address from "./AddressBook";
import inwardReducer from './inwardreducer';
import CompanyAddress from "./CompanyAddressbook";
import sizeReducer from "./SizeManagement";

const createRootReducer = () =>
  combineReducers({
    company: companyReducer,
    user: userReducer,
    inward: inwardReducer,
    login: loginReducer,
    size:sizeReducer,
    // inwardnew: Inwardnew,
    outwardscan: outwardScanReducer,
    report: Report,
    po:purchaseOrderReducer,
    address: Address,
    companyaddress:CompanyAddress,
  });

export default createRootReducer;
