import { call, put, takeEvery } from "redux-saga/effects";
import{
    GET_COMPANY_ADDRESS,
    GET_COMPANYADDRESS_SUCCESS,
    GET_COMPANYADDRESS_ERROR,
    ADD_COMPANY_ADDRESS,
    ADD_COMPANYADDRESS_SUCCESS,
    ADD_COMPANYADDRESS_ERROR,
}from "../../constants/ActionType";
import { COMPANY_ADDRESS_SERVICE } from "../../services/CompanyAddressbook";
import { APPCONFIG } from "../../config/AppConfig";

function* getCompanyAddressAsync() {
  try {
    const response = yield call(COMPANY_ADDRESS_SERVICE.GET_COMPANY_ADDRESS);
    const { status, data } = response;
   
    if (status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({ type: GET_COMPANYADDRESS_SUCCESS, payload: { data, status } });
    } else {
      yield put({ type: GET_COMPANYADDRESS_ERROR, payload: { data, status } });
    }
  } catch (error) {
    yield put({
      type: GET_COMPANYADDRESS_ERROR,
      payload: error.response
        ? error.response.data
        : { error: "Something went wrong" },
    });
  }
}

export function* getComapnyAddress() {
  yield takeEvery(GET_COMPANY_ADDRESS, getCompanyAddressAsync);
}

function* addCompanyAddressAsync(action) {
  try {
    const response = yield call(COMPANY_ADDRESS_SERVICE.ADD_COMPANY_ADDRESS,action.payload);
    const { status, data } = response;
    
    if (status === APPCONFIG.API_STATUS.SUCCESS) {
      yield put({ type: ADD_COMPANYADDRESS_SUCCESS, payload: { data, status } });
    } else {
      yield put({ type: ADD_COMPANYADDRESS_ERROR, payload: { data, status } });
    }
  } catch (error) {
    yield put({
      type: ADD_COMPANYADDRESS_ERROR,
      payload: error.response
        ? error.response.data
        : { error: "Something went wrong" },
    });
  }
}

export function* addCompanyAddress() {
  yield takeEvery(ADD_COMPANY_ADDRESS, addCompanyAddressAsync);
}