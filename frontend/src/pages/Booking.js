import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../utils/axiosConfig.js";
import DefaultLayout from "../components/DefaultLayout";
import { DatePicker, Button, message, Spin } from "antd";
import moment from "moment";

const { RangePicker } = DatePicker;

function BookingCar() {
  const { carid } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(false);
  const [totalHours, setTotalHours] = useState(0);
  const [range, setRange] = useState([]);

  useEffect(() => {
    async function fetchCar() {
      try {
        setLoading(true);
        const response = await axios.get(`/api/cars/${carid}`);
        setCar(response.data);
      } catch (error) {
        message.error("Failed to load car");
      } finally {
        setLoading(false);
      }
    }
    fetchCar();
  }, [carid]);

  function onDateChange(dates) {
    setRange(dates);
    if (dates && dates.length === 2) {
      const diff = moment(dates[1]).diff(moment(dates[0]), "hours");
      setTotalHours(diff > 0 ? diff : 0);
    }
  }

  async function bookCar() {
    if (totalHours <= 0)
      return message.error("Please select a valid time range");

    try {
      setLoading(true);
      const reqObj = {
        carId: car._id,
        from: range[0].toISOString(),
        to: range[1].toISOString(),
        totalHours,
        totalAmount: totalHours * car.rentPerHour,
      };

      const response = await axios.post("/api/bookings/bookcar", reqObj);
      message.success("Booking successful!");
      navigate("/userbookings");
    } catch (error) {
      message.error(error.response?.data || "Booking failed");
    } finally {
      setLoading(false);
    }
  }

  if (loading || !car) return <Spin tip="Loading car details..." />;

  return (
    <DefaultLayout>
      <h2>Book Car: {car.name}</h2>
      <img src={car.image} alt={car.name} style={{ width: 300 }} />
      <p>Rent per hour: {car.rentPerHour} Birr</p>

      <RangePicker
        showTime={{ format: "HH:mm" }}
        format="YYYY-MM-DD HH:mm"
        onChange={onDateChange}
        disabledDate={(current) => current && current < moment().startOf("day")}
      />

      <h3>Total Hours: {totalHours}</h3>
      <h3>Total Amount: {totalHours * car.rentPerHour} Birr</h3>

      <Button type="primary" onClick={bookCar} disabled={totalHours <= 0}>
        Book Now
      </Button>
    </DefaultLayout>
  );
}

export default BookingCar;
