import React from "react";
import { Menu, Dropdown, Button } from "antd";
import { Link, useNavigate } from "react-router-dom";

function DefaultLayout({ children }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const menu = (
    <Menu>
      <Menu.Item>
        <Link to="/profile">Profile</Link>
      </Menu.Item>
      {user?.role === "user" && (
        <Menu.Item>
          <Link to="/user-dashboard">User Dashboard</Link>
        </Menu.Item>
      )}
      {user?.role === "owner" && (
        <Menu.Item>
          <Link to="/owner-dashboard">Owner Dashboard</Link>
        </Menu.Item>
      )}
      {user?.role === "admin" && (
        <Menu.Item>
          <Link to="/admin-dashboard">Admin Dashboard</Link>
        </Menu.Item>
      )}
      <Menu.Item onClick={handleLogout}>Logout</Menu.Item>
    </Menu>
  );

  return (
    <div>
      <header style={{ padding: 10, borderBottom: "1px solid #ccc" }}>
        <h1>Rent Car System</h1>
        {user ? (
          <Dropdown overlay={menu}>
            <Button>{user.username}</Button>
          </Dropdown>
        ) : (
          <>
            <Link to="/login">Login</Link> |{" "}
            <Link to="/register">Register</Link>
          </>
        )}
      </header>
      <main>{children}</main>
    </div>
  );
}

export default DefaultLayout;
