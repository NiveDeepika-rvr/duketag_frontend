import {
  GET_USERS,
  GET_USERS_SUCCESS,
  GET_USERS_ERROR,
  ADD_USER,
  ADD_USER_SUCCESS,
  ADD_USER_ERROR,
} from "../../constants/ActionType";

const INIT_STATE = {
  users: [],
  loading: false,
  error: null,
}

const Users = (state = INIT_STATE, action) => {
  switch (action.type) {

    case GET_USERS:
      return { ...state, loading: true };
    case GET_USERS_SUCCESS:
      
      return {
        ...state,
        loading: false,
        users: action.payload.data,
        error: null,
      };
    case GET_USERS_ERROR:
      return { ...state, loading: false, error: action.payload };

    case ADD_USER:
      return { ...state, loading: true };
    case ADD_USER_SUCCESS:
      
      return {
        ...state,
        loading: false,
        error: null,
        users: [...state.users, action.payload.data],
      };
    case ADD_USER_ERROR:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}

export default Users;