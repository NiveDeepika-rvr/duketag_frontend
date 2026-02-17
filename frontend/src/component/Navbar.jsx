import React, { useState } from "react";
import { Layout, Avatar, Popover, Button, Typography } from "antd";
import { UserOutlined, LogoutOutlined } from "@ant-design/icons";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

const { Header } = Layout;

const Navbar = () => {
  const navigate = useNavigate();

  const [username] = useState(
    sessionStorage.getItem("username") || "Unknown User"
  ); // replace with real user data

  const handleLogout = () => {
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("role");
    navigate("/login", { replace: true });

  };

  return (
    <Header className="navbar">
      {/* Left side */}
      <div className="navbar-left">
        <h1 className="navbar-title">duketag!</h1>
      </div>

      {/* Right side */}
      <div className="navbar-right">
        <Popover
          placement="bottomRight"
          trigger="click"
          content={
            <div className="logout-popover">
              <Button
                icon={<LogoutOutlined />}
                type="text"
                danger
                onClick={handleLogout}
                block
              >
                Logout
              </Button>
            </div>
          }
        >
          <div className="user-info">
            <Avatar
              size="small"
              icon={<UserOutlined style={{ color: "#ffffffff" }} />}
            />
            <Typography.Text strong className="username">
              {username || "Unknown User"}
            </Typography.Text>
          </div>
        </Popover>
      </div>
    </Header>
  );
};

export default Navbar;
