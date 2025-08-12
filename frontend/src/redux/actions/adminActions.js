// src/redux/actions/adminActions.js
import axiosInstance from "../../utils/axiosConfig.js";
import { message } from "antd";

export const getPendingOwners = () => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });
  try {
    const res = await axiosInstance.get("/api/users/pending-owners");
    dispatch({ type: "GET_PENDING_OWNERS", payload: res.data });
    dispatch({ type: "LOADING", payload: false });
  } catch (error) {
    console.error(error);
    message.error("Failed to load pending owners");
    dispatch({ type: "LOADING", payload: false });
  }
};

export const approveOwner = (id) => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });
  try {
    await axiosInstance.post(`/api/users/approve-owner/${id}`);
    message.success("Owner approved");
    dispatch(getPendingOwners());
    dispatch({ type: "LOADING", payload: false });
  } catch (error) {
    console.error(error);
    message.error("Approve failed");
    dispatch({ type: "LOADING", payload: false });
  }
};
