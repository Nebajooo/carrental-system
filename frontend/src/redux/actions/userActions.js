// src/redux/actions/userActions.js
import axios from "axios";
import { message } from "antd";

export const userRegister = (values) => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });
  try {
    // values.wantToBeOwner boolean
    await axios.post("http://localhost:5000/api/users/register", values);
    message.success(
      "Registered. If you requested owner, wait for admin approval."
    );
    dispatch({ type: "LOADING", payload: false });
    setTimeout(() => {
      window.location.href = "/login";
    }, 800);
  } catch (error) {
    console.error(error);
    message.error("Registration failed");
    dispatch({ type: "LOADING", payload: false });
  }
};

export const userLogin = (values) => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });
  try {
    const response = await axios.post(
      "http://localhost:5000/api/users/login",
      values
    );
    localStorage.setItem("user", JSON.stringify(response.data));
    message.success("Login successful");
    dispatch({ type: "LOADING", payload: false });
    setTimeout(() => {
      window.location.href = "/";
    }, 300);
  } catch (error) {
    console.error(error);
    message.error("Login failed");
    dispatch({ type: "LOADING", payload: false });
  }
};
