// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import DefaultLayout from "../components/DefaultLayout";
import axios from "../utils/axiosConfig";
import { Table, Button, message, Tabs } from "antd";

function AdminDashboard() {
  const [pendingOwners, setPendingOwners] = useState([]);
  const [pendingCars, setPendingCars] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPendingOwners = async () => {
    try {
      const res = await axios.get("/users/pending-owners");
      setPendingOwners(res.data);
    } catch {
      message.error("Failed to fetch pending owners");
    }
  };

  const fetchPendingCars = async () => {
    try {
      const res = await axios.get("/cars/pending");
      setPendingCars(res.data);
    } catch {
      message.error("Failed to fetch pending cars");
    }
  };

  useEffect(() => {
    fetchPendingOwners();
    fetchPendingCars();
  }, []);

  const handleOwnerApproval = async (ownerId, approve) => {
    setLoading(true);
    try {
      await axios.post(`/users/approve-owner`, { ownerId, approve });
      message.success(`Owner ${approve ? "approved" : "rejected"}`);
      fetchPendingOwners();
    } catch {
      message.error("Failed to update owner status");
    } finally {
      setLoading(false);
    }
  };

  const handleCarApproval = async (carId, approve) => {
    setLoading(true);
    try {
      await axios.post(`/cars/approve`, { carId, approve });
      message.success(`Car ${approve ? "approved" : "rejected"}`);
      fetchPendingCars();
    } catch {
      message.error("Failed to update car status");
    } finally {
      setLoading(false);
    }
  };

  const ownerColumns = [
    { title: "Username", dataIndex: "username" },
    { title: "Email", dataIndex: "email" },
    {
      title: "Actions",
      render: (_, record) => (
        <>
          <Button
            type="primary"
            onClick={() => handleOwnerApproval(record._id, true)}
            style={{ marginRight: 8 }}
          >
            Approve
          </Button>
          <Button danger onClick={() => handleOwnerApproval(record._id, false)}>
            Reject
          </Button>
        </>
      ),
    },
  ];

  const carColumns = [
    { title: "Name", dataIndex: "name" },
    { title: "Owner", dataIndex: ["owner", "username"] },
    {
      title: "Actions",
      render: (_, record) => (
        <>
          <Button
            type="primary"
            onClick={() => handleCarApproval(record._id, true)}
            style={{ marginRight: 8 }}
          >
            Approve
          </Button>
          <Button danger onClick={() => handleCarApproval(record._id, false)}>
            Reject
          </Button>
        </>
      ),
    },
  ];

  return (
    <DefaultLayout>
      <h1>Admin Dashboard</h1>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Pending Owners" key="1">
          <Table
            rowKey="_id"
            dataSource={pendingOwners}
            columns={ownerColumns}
            loading={loading}
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Pending Cars" key="2">
          <Table
            rowKey="_id"
            dataSource={pendingCars}
            columns={carColumns}
            loading={loading}
          />
        </Tabs.TabPane>
      </Tabs>
    </DefaultLayout>
  );
}

export default AdminDashboard;
