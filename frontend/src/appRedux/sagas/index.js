import { all, fork } from 'redux-saga/effects';
// // import { addComapnies, getCompanies, processScan,getLatestCompanyCode } from './Outward';
// import { getUsers } from './User';
// import { addUser } from '../actions';
import loginSagaAsync from './Login';




// import { addItems, deleteItem,getItems_Inward, processScan_Inward } from './Inwardnew';
import {processScan_OutwardEntries,submitOutwardEntries,rejectOutwardEntries,bundle_check} from './OutwardEntries';
import {outwardReport,salesSaga,getOutwardSaga,getSalesSaga} from './Outwardreport'
import { getUsers,addUsers } from './User';
import {getpo,createpo,listpo, updatepo, deletepo ,closePo,updateSolidPO,getEditPo,editPo,pendingeditPo} from './purchaseorder';
import {getAddress,addAddress} from './AddressBook';

import {processScanInward,getItems,addItem,deleteIteminward,getItemsFromDesktop} from './InwardSaga';
import {processScanWatcher,addCompanyWatcher,fetchCompaniesWatcher,addTimeWatcher,fetchTimeWatcher,getDeviceConfig,addDeviceConfig,addPartitionConfig,toggleWeight} from './Companysaga';
import { getCompanyAddress,addCompanyAddress } from '../actions/CompanyAddressbook';
import { createSize, listSize,deleteSizeSaga } from './SizeManagement';


export default function* rootSaga() {
  yield all([
    fork(processScanWatcher),
    fork(addCompanyWatcher),
    fork(fetchCompaniesWatcher),
    fork(processScanWatcher),
    // fork(additemOutwardEntries),
    fork(addCompanyWatcher),
    fork(fetchCompaniesWatcher),
    fork(getUsers),
    fork(bundle_check),
    // fork(addUser),

    fork(loginSagaAsync),
    fork(processScanInward),
    fork(getItems),
    fork(addItem),
    fork(deleteIteminward),

    fork(processScan_OutwardEntries),
    // fork(getUsers),
    fork(getItemsFromDesktop),
    fork(addUsers),
    fork(outwardReport),
    fork(submitOutwardEntries),
    fork(rejectOutwardEntries),
    fork(createpo),
    fork(getpo),
    fork(listpo),
    fork(updatepo),
    fork(deletepo),
    fork(getAddress),
    fork(addAddress),
    fork(closePo),
    fork(salesSaga),
    fork(getCompanyAddress),
    fork(addCompanyAddress),
    fork(addTimeWatcher),
    fork(fetchTimeWatcher),
    fork(getSalesSaga),
    fork(getOutwardSaga),

    //Sizes
    fork(createSize),
    fork(listSize),
    fork(deleteSizeSaga),
    fork(getDeviceConfig),
    fork(addDeviceConfig),
    fork(updateSolidPO),
    fork(addPartitionConfig),
    fork(getEditPo),
    fork(toggleWeight),
    // fork(bundle_check),
    fork(pendingeditPo),
    fork(editPo)
  ]);
}
