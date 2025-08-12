import React from "react";
import { Form, Input, Button, Select, message } from "antd";
import axios from "../utils/axiosConfig";
import { useNavigate } from "react-router-dom";

const { Option } = Select;

function Register() {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      await axios.post("/users/register", values);
      message.success(
        "Registration successful! Please wait if you registered as owner for approval."
      );
      navigate("/login");
    } catch (err) {
      message.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <Form
      layout="vertical"
      style={{ maxWidth: 400, margin: "auto", marginTop: 100 }}
      onFinish={onFinish}
    >
      <h1>Register</h1>
      <Form.Item
        label="Username"
        name="username"
        rules={[{ required: true, message: "Please enter username" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: "Please enter email" },
          { type: "email", message: "Please enter a valid email" },
        ]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label="Password"
        name="password"
        rules={[{ required: true, message: "Please enter password" }]}
      >
        <Input.Password />
      </Form.Item>
      <Form.Item
        label="Role"
        name="role"
        rules={[{ required: true, message: "Please select a role" }]}
      >
        <Select placeholder="Select role">
          <Option value="user">User</Option>
          <Option value="owner">Owner</Option>
        </Select>
      </Form.Item>
      <Button type="primary" htmlType="submit" block>
        Register
      </Button>
    </Form>
  );
}

export default Register;
