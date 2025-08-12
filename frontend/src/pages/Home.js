import React from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <h1>Welcome to Rent Car System</h1>
      <Button
        type="primary"
        onClick={() => navigate("/login")}
        style={{ marginRight: 20 }}
      >
        Login
      </Button>
      <Button onClick={() => navigate("/register")}>Register</Button>
    </div>
  );
}

export default Home;
