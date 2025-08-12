import React from "react";
import { Form, Input, Button, message } from "antd";
import axios from "../utils/axiosConfig";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      const response = await axios.post("/users/login", values);

      // Assuming your backend returns { token, user } in response.data
      const { token, user } = response.data;

      // Store user info and token separately
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);

      message.success("Login successful!");

      // Redirect based on role
      if (user.role === "admin") navigate("/admin-dashboard");
      else if (user.role === "owner") navigate("/owner-dashboard");
      else navigate("/user-dashboard");
    } catch (err) {
      message.error(err.response?.data || "Login failed");
    }
  };

  return (
    <Form
      layout="vertical"
      style={{ maxWidth: 400, margin: "auto", marginTop: 100 }}
      onFinish={onFinish}
    >
      <h1>Login</h1>
      <Form.Item
        label="Email"
        name="email"
        rules={[{ required: true, message: "Please enter email" }]}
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
      <Button type="primary" htmlType="submit" block>
        Login
      </Button>
    </Form>
  );
}

export default Login;
