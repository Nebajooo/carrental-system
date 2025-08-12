import axios from "../../utils/axiosConfig.js";
import { message } from "antd";

export const getAllCars =
  (q = "", owner) =>
  async (dispatch) => {
    dispatch({ type: "LOADING", payload: true });
    try {
      const url = `/api/cars?q=${encodeURIComponent(q || "")}${
        owner ? `&owner=${owner}` : ""
      }`;
      const { data } = await axios.get(url);
      dispatch({ type: "GET_ALL_CARS", payload: data });
      dispatch({ type: "LOADING", payload: false });
    } catch (err) {
      console.error(err);
      dispatch({ type: "LOADING", payload: false });
    }
  };

export const addCar = (carObj) => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });
  try {
    const { data } = await axios.post("/api/cars", carObj);
    message.success("Car added");
    dispatch(getAllCars());
    dispatch({ type: "LOADING", payload: false });
  } catch (err) {
    console.error(err);
    message.error("Add car failed");
    dispatch({ type: "LOADING", payload: false });
  }
};

export const editCar = (id, carObj) => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });
  try {
    await axios.put(`/api/cars/${id}`, carObj);
    message.success("Car updated");
    dispatch(getAllCars());
    dispatch({ type: "LOADING", payload: false });
  } catch (err) {
    console.error(err);
    message.error("Update failed");
    dispatch({ type: "LOADING", payload: false });
  }
};

export const deleteCar = (id) => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });
  try {
    await axios.delete(`/api/cars/${id}`);
    message.success("Car deleted");
    dispatch(getAllCars());
    dispatch({ type: "LOADING", payload: false });
  } catch (err) {
    console.error(err);
    message.error("Delete failed");
    dispatch({ type: "LOADING", payload: false });
  }
};
