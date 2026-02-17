import React, { useState, useEffect } from "react";
import { Layout } from "antd";
import { useLocation, useNavigate, Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useDispatch } from "react-redux";

const { Content, Footer } = Layout;

const MainLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [username, setUsername] = useState(sessionStorage.getItem("username"));
  const role = sessionStorage.getItem("role");

  useEffect(() => {
    const storedUsername = sessionStorage.getItem("username");
    if (!storedUsername) {
      navigate("/login", { replace: true });
    } else {
      setUsername(storedUsername); // update local state if it changes
    }
  }, [location.pathname, navigate]);

  return (
    <Layout className="main-layout">
      <Navbar />
      <Sidebar />

      <Layout>
        <Content className="main-content">
          {/* scroll only enable for Purchase Order Page */}
          {/* <Content className={`main-content ${location.pathname === "/purchaseorder" ? "scrollable" : ""
            }`}
          ></Content> */}
          <Outlet />
        </Content>

        <Footer className="main-footer">
          <span className="footer-text">© Developed by RVR PRIVATE LIMITED</span>
        </Footer>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
