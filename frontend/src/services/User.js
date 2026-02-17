import axios from "axios";
import { APICONFIG } from "../config/ApiConfig";

const HOST = APICONFIG.HOST;
const USERS_API = APICONFIG.USERS;

const getUsers = async () => {

  try {
    const response = await axios.get(HOST + USERS_API.GET_USERS, {
      withCredentials: true,
    });
    
    return response.data;
  } catch (error) {

    throw error;
  }
};

const createUsers = async (payload) => {

  try {
    const response = await axios.post(HOST + USERS_API.ADD_USER, payload, {
      withCredentials: true,
    });

    return response; 
  } catch (error) {
    
    throw error;
  }
};

export const USER_SERVICE = {
  GET_USERS: getUsers,
  ADD_USER: createUsers,
};
