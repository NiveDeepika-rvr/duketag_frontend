import {
    GET_COMPANY_ADDRESS,
    GET_COMPANYADDRESS_ERROR,
    GET_COMPANYADDRESS_SUCCESS,
    ADD_COMPANY_ADDRESS,
    ADD_COMPANYADDRESS_SUCCESS,
    ADD_COMPANYADDRESS_ERROR,
} from "../../constants/ActionType";

export const getCompanyAddress = (payload) => {
    return {
        type:GET_COMPANY_ADDRESS,
        payload:payload,
    };
};

export const getCompanyAddressSuccess = (companyaddress)=>{
    return{
        type:GET_COMPANYADDRESS_SUCCESS,
        payload:companyaddress,
    };
};

export const getCompanyAddressError = (error) => {
    return{
        type:GET_COMPANYADDRESS_ERROR,
        payload:error,
    };
};

export const addCompanyAddress = (payload) => {
    return {
        type:ADD_COMPANY_ADDRESS,
        payload:payload,
    };
};

export const addCompanyAddressSuccess = (payload) => {
    return{
        type:ADD_COMPANYADDRESS_SUCCESS,
        payload: payload,
    };
};

export const addCompanyAddressError = (payload) => {
    return {
        type:ADD_COMPANYADDRESS_ERROR,
        payload:payload,
    };
};