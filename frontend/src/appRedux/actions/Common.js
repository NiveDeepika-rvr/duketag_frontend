



import { APPCONFIG } from "../../config/AppConfig";

// This function is already correct for success messages
export const prepareSuccessMessage = (actionType, message) => ({
  type: actionType,
  payload: {
    type: APPCONFIG.ERROR_MESSAGE_TYPE.SUCCESS,
    message: message
  }
})

// <--- IMPORTANT FIX HERE: Make prepareErrorMessage always return a valid payload
export const prepareErrorMessage = (actionType, message) => {
  // If 'message' is an object (e.g., from an API error response), extract its message
  const errorMessage = typeof message === 'object' && message !== null && message.message
                       ? message.message
                       : (typeof message === 'string' ? message : "An unknown error occurred.");

  return {
    type: actionType,
    payload: {
      type: APPCONFIG.ERROR_MESSAGE_TYPE.ERROR, // Always set type to ERROR for this function
      message: errorMessage
    }
  };
};



export const resetMessage = (actionType) => ({
  type: actionType,
});