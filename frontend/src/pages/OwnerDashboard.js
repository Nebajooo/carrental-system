// src/pages/OwnerDashboard.jsx
import React, { useEffect, useState } from "react";
import DefaultLayout from "../components/DefaultLayout";
import axios from "../utils/axiosConfig";
import { Table, Button, message, Modal, Form, Input } from "antd";

function OwnerDashboard() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [editingCar, setEditingCar] = useState(null);

  const fetchCars = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/cars/my-cars");
      setCars(res.data);
    } catch {
      message.error("Failed to load your cars");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const showAddModal = () => {
    setEditingCar(null);
    setModalVisible(true);
  };

  const showEditModal = (car) => {
    setEditingCar(car);
    setModalVisible(true);
  };

  const handleDelete = async (carId) => {
    setLoading(true);
    try {
      await axios.delete(`/cars/${carId}`);
      message.success("Car deleted");
      fetchCars();
    } catch {
      message.error("Failed to delete car");
    } finally {
      setLoading(false);
    }
  };

  const onFinish = async (values) => {
    setLoading(true);
    try {
      if (editingCar) {
        // Edit
        await axios.put(`/cars/${editingCar._id}`, values);
        message.success("Car updated");
      } else {
        // Add
        await axios.post("/cars", values);
        message.success("Car added");
      }
      setModalVisible(false);
      fetchCars();
    } catch {
      message.error("Failed to save car");
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Capacity", dataIndex: "capacity" },
    { title: "Fuel Type", dataIndex: "fuelType" },
    { title: "Rent Per Hour", dataIndex: "rentPerHour" },
    {
      title: "Actions",
      render: (_, record) => (
        <>
          <Button type="link" onClick={() => showEditModal(record)}>
            Edit
          </Button>
          <Button type="link" danger onClick={() => handleDelete(record._id)}>
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <DefaultLayout>
      <h1>Owner Dashboard</h1>
      <Button
        type="primary"
        onClick={showAddModal}
        style={{ marginBottom: 20 }}
      >
        Add New Car
      </Button>
      <Table
        rowKey="_id"
        columns={columns}
        dataSource={cars}
        loading={loading}
      />

      <Modal
        title={editingCar ? "Edit Car" : "Add New Car"}
        visible={isModalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        <Form
          layout="vertical"
          initialValues={editingCar || {}}
          onFinish={onFinish}
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter car name" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Image URL"
            name="image"
            rules={[{ required: true, message: "Please enter image URL" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Capacity"
            name="capacity"
            rules={[{ required: true, message: "Please enter capacity" }]}
          >
            <Input type="number" />
          </Form.Item>
          <Form.Item
            label="Fuel Type"
            name="fuelType"
            rules={[{ required: true, message: "Please enter fuel type" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Rent Per Hour"
            name="rentPerHour"
            rules={[{ required: true, message: "Please enter rent per hour" }]}
          >
            <Input type="number" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              {editingCar ? "Update Car" : "Add Car"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </DefaultLayout>
  );
}

export default OwnerDashboard;
