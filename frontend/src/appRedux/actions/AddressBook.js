import {
    GET_ADDRESS,
    GET_ADDRESS_ERROR,
    GET_ADDRESS_SUCCESS,
    ADD_ADDRESS,
    ADD_ADDRESS_SUCCESS,
    ADD_ADDRESS_ERROR,
} from "../../constants/ActionType";

export const getAddress = (payload) => {
    return {
        type:GET_ADDRESS,
        payload:payload,
    };
};

export const getAddressSuccess = (address)=>{
    return{
        type:GET_ADDRESS_SUCCESS,
        payload:address,
    };
};

export const getAddressError = (error) => {
    return{
        type:GET_ADDRESS_ERROR,
        payload:error,
    };
};

export const addAddress = (payload) => {
    return {
        type:ADD_ADDRESS,
        payload:payload,
    };
};

export const addAddressSuccess = (payload) => {
    return{
        type:ADD_ADDRESS_SUCCESS,
        payload: payload,
    };
};

export const addAddressError = (payload) => {
    return {
        type:ADD_ADDRESS_ERROR,
        payload:payload,
    };
};