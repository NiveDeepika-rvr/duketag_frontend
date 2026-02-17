import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input, Select, Card, Typography, Space } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { getUsers, addUser } from "../appRedux/actions/User";

const { Title } = Typography;
const { Option } = Select;

const UserManagement = () => {
  const dispatch = useDispatch();

  const { users = [], loading = false } = useSelector((state) => state.user || {});


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {

      dispatch(addUser(values));
      dispatch(getUsers());
      setIsModalOpen(false);
      form.resetFields();
    });
  };

  const columns = [
    { title: "Username", dataIndex: "username", key: "username" },
    { title: "Authorisation", dataIndex: "authorisation", key: "authorisation" },
  ];

  return (
    <Card className="settings-card">
      <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
        <Title level={4}>User Management</Title>
        <Button type="primary" onClick={() => setIsModalOpen(true)}>+ Add User</Button>
      </div>

      <Table
        columns={columns}
        dataSource={users.flat()}
        loading={loading}
        pagination={false}
        bordered
        rowKey="username"
      />
      <Modal
        title="Add User"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        destroyOnHidden
      >
        <Form form={form} layout="vertical">
          <Form.Item name="username" label="Username" rules={[{ required: true, message: "Please enter a username" }]}>
            <Input />
          </Form.Item>
          <Form.Item name="password" label="Password" rules={[{ required: true, message: "Please enter a password" }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item name="authorisation" label="Authorisation" rules={[{ required: true, message: "Please select a role" }]}>
            <Select placeholder="Select Role">
              <Option value="Admin">Admin</Option>
              <Option value="User">User</Option>
            </Select>
          </Form.Item>
          <Space style={{ display: "flex", justifyContent: "flex-end" }}>
            <Button onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="primary" onClick={handleSubmit}>Submit</Button>
          </Space>
        </Form>
      </Modal>
    </Card>
  );
};

export default UserManagement;
