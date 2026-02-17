import { useLoaderData } from "react-router-dom";
import {
    GET_ADDRESS,
    GET_ADDRESS_SUCCESS,
    GET_ADDRESS_ERROR,
    ADD_ADDRESS,
    ADD_ADDRESS_SUCCESS,
    ADD_ADDRESS_ERROR
} from "../../constants/ActionType";

const INIT_STATE = {
    address: [],
    loading: false,
    error: null,
}

const Address = (state = INIT_STATE, action) => {
    switch (action.type) {
        case GET_ADDRESS:
            return { ...state, loading: true };
        case GET_ADDRESS_SUCCESS:
           
            return {
                ...state,
                loading: false,
                error: null,
                address: action.payload.data,
                error: null,
            };
        case GET_ADDRESS_ERROR:
            return { ...state, loading: false, error: action.payload };

        case ADD_ADDRESS:
            return { ...state, loading: true };
        case ADD_ADDRESS_SUCCESS:
           
            return {
                ...state,
                loading: false,
                error: null,
                address: [...state.address, action.payload.data],
            };
        case ADD_ADDRESS_ERROR:
            return { ...state, loading: false, error: action.payload };

        default:
            return state;
    }
}

export default Address;