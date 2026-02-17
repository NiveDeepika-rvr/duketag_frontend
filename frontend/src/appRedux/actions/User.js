import {
  GET_USERS,
  GET_USERS_SUCCESS,
  GET_USERS_ERROR,
  ADD_USER,
  ADD_USER_SUCCESS,
  ADD_USER_ERROR,
} from "../../constants/ActionType";


// Get Users
export const getUsers = (payload) => {
  return {
    type: GET_USERS,
    payload: payload,
  }
};

export const getUsersSuccess = (users) => {
  return {
    type: GET_USERS_SUCCESS,
    payload: users,
  }
};

export const getUsersError = (error) => {
  return {
    type: GET_USERS_ERROR,
    payload: error,
  }
};

// Add User
export const addUser = (payload) => {
  return {
    type: ADD_USER,
    payload: payload,
  };
};

export const addUserSuccess = (payload) => {
  return {
    type: ADD_USER_SUCCESS,
    payload: payload,
  };
};

export const addUserError = (payload) => {
  return {
    type: ADD_USER_ERROR,
    payload: payload,
  };
};
