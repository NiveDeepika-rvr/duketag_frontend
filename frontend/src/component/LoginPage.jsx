import React, { useState, useEffect } from "react";
// import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import {
  Card,
  Form,
  Input,
  Button,
  Typography,
  message,
  Spin,
  notification,
} from "antd";
// import { useNavigate } from "react-router-dom";
import { loginUser } from "../appRedux/actions/Login";
import { APPCONFIG } from "../config/AppConfig";

const { Title } = Typography;

const LoginPage = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.login);
  const messageDetails = useSelector((state) => state.login.loginMessage);
  const user = useSelector((state) => state.login.user);
  const role = user?.[0]?.authorisation;

  const userName = user?.[0]?.username;
  const showSuccessMessage = (message) => {
    notification.success({
      message: "success",
      description: message,
    });
  };

  const showErrorMessage = (message) => {
    notification.error({
      message: "error",
      description: message,
    });
  };

  useEffect(() => {
    if (messageDetails?.type === APPCONFIG.ERROR_MESSAGE_TYPE.SUCCESS) {
      showSuccessMessage(messageDetails.message);
      setTimeout(() => {
        if (userName) {
          sessionStorage.setItem("username", userName);
        }
        if (role) {
          sessionStorage.setItem("role", role);
        }
        navigate("/outwardentries");
      }, 1000);
    }

    if (messageDetails?.type === APPCONFIG.ERROR_MESSAGE_TYPE.ERROR) {
      showErrorMessage(messageDetails.message);
    }
  }, [messageDetails, navigate, userName, role]);

  const onFinish = (values) => {

    dispatch(
      loginUser({
        username: values.username,
        password: values.password,
      })
    );
  };

  return (
    <div className="login-container">
      <Title level={2} className="app-title">
        duketag!
      </Title>

      <Spin spinning={loading} tip="Logging in...">
        <Card className="login-card">
          <Title level={3} className="login-title">
            Welcome Back
          </Title>
          <Form
            name="loginForm"
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
          >
            <Form.Item
              label="Username"
              name="username"
              rules={[{ required: true, message: "Please enter your username!" }]}
            >
              <Input placeholder="Enter username" />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: "Please enter your password!" }]}
            >
              <Input.Password placeholder="Enter password" />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                Login
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Spin>
    </div>
  );
};

export default LoginPage;
