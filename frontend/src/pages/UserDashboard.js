// src/pages/Booking.jsx
import React, { useState, useEffect } from "react";
import DefaultLayout from "../components/DefaultLayout";
import { DatePicker, Button, message, Card } from "antd";
import moment from "moment";
import axios from "../utils/axiosConfig";
import { useParams, useNavigate } from "react-router-dom";

const { RangePicker } = DatePicker;

function Booking() {
  const { carId } = useParams();
  const [car, setCar] = useState(null);
  const [dates, setDates] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const response = await axios.get(`/cars/${carId}`);
        setCar(response.data);
      } catch (error) {
        message.error("Failed to load car details");
      }
    };
    fetchCar();
  }, [carId]);

  const onRangeChange = (values) => {
    setDates(values);
  };

  const bookCar = async () => {
    if (!dates || dates.length !== 2) {
      return message.error("Please select a valid date range");
    }
    const from = dates[0].toISOString();
    const to = dates[1].toISOString();

    setLoading(true);
    try {
      await axios.post("/bookings/bookcar", {
        carId,
        bookedTimeSlots: { from, to },
      });
      message.success("Booking successful! Check your email for details.");
      navigate("/user-dashboard");
    } catch (error) {
      message.error("Booking failed");
    } finally {
      setLoading(false);
    }
  };

  if (!car)
    return (
      <DefaultLayout>
        <p>Loading car...</p>
      </DefaultLayout>
    );

  return (
    <DefaultLayout>
      <Card
        title={`Book ${car.name}`}
        cover={
          <img
            alt={car.name}
            src={car.image}
            style={{ height: 200, objectFit: "cover" }}
          />
        }
        style={{ maxWidth: 600, margin: "auto" }}
      >
        <p>Rent per hour: ${car.rentPerHour}</p>
        <RangePicker
          showTime={{ format: "HH:mm" }}
          format="YYYY-MM-DD HH:mm"
          onChange={onRangeChange}
          style={{ width: "100%", marginBottom: 20 }}
        />
        <Button type="primary" block onClick={bookCar} loading={loading}>
          Confirm Booking
        </Button>
      </Card>
    </DefaultLayout>
  );
}

export default Booking;
