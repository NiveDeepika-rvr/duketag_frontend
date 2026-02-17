import axios from "axios";
import { APICONFIG } from "../config/ApiConfig";

const HOST = APICONFIG.HOST;
const LOGIN_API = APICONFIG.LOGIN.LOGIN_API;

const login = async (userDetails) => {
  

  try {
    const response = await axios.post(`${HOST}${LOGIN_API}`, userDetails, {
      headers: { 'Content-Type': 'application/json' },
      withCredentials: true,
    });

    console.log(" Login success response:", response.data);
    return response;
  } catch (error) {

    if (error.response) {
      
      return error.response;
    } else {
      throw error;
    }
  }
};

export const LOGIN_SERVICE = {
  LOGIN_REQUEST: login
};
