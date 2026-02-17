// src/redux/actions/sizeActions.js
import {
  CREATE_SIZE,
  DELETE_SIZE,
  LIST_SIZE,
} from "../../constants/ActionType";

export const listSizes = () => ({
  type: LIST_SIZE,
});

export const createSize = (size) => ({
  type: CREATE_SIZE,
  payload: size,
});

export const deleteSize = (payload) => ({
  type: DELETE_SIZE,
  payload, // { value }
});