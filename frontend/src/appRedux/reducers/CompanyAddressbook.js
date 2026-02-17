import { useLoaderData } from "react-router-dom";
import {
    GET_COMPANY_ADDRESS,
    GET_COMPANYADDRESS_SUCCESS,
    GET_COMPANYADDRESS_ERROR,
    ADD_COMPANY_ADDRESS,
    ADD_COMPANYADDRESS_SUCCESS,
    ADD_COMPANYADDRESS_ERROR
} from "../../constants/ActionType";

const INIT_STATE = {
    companyaddress: [],
    loading: false,
    error: null,
}

const CompanyAddress = (state = INIT_STATE, action) => {
    switch (action.type) {
        case GET_COMPANY_ADDRESS:
            return { ...state, loading: true };
        case GET_COMPANYADDRESS_SUCCESS:

            return {
                ...state,
                loading: false,
                error: null,
                companyaddress: action.payload.data,
                error: null,
            };
        case GET_COMPANYADDRESS_ERROR:
            return { ...state, loading: false, error: action.payload };

        case ADD_COMPANY_ADDRESS:
            return { ...state, loading: true };
        case ADD_COMPANYADDRESS_SUCCESS:

            return {
                ...state,
                loading: false,
                error: null,
                companyaddress: [...state.companyaddress, action.payload.data],
            };
        case ADD_COMPANYADDRESS_ERROR:
            return { ...state, loading: false, error: action.payload };

        default:
            return state;
    }
}

export default CompanyAddress;