import React, { useState, useEffect } from "react";
import { Card, Table, Button, Modal, Form, Input, Typography,Space } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { getAddress, addAddress } from "../appRedux/actions/AddressBook";

const { Title } = Typography;
const AddressBook = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const dispatch = useDispatch();
  const addresses = useSelector((state) => state.address.address || []);

  useEffect(() => {
    dispatch(getAddress());
  }, [dispatch]);

  const showModal = () => {
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleOk = () => {
    form.validateFields().then((values) => {
      const newAddress = {
        add_id: values.addId,
        address_1: values.doorNo || "",
        address_2: values.addressLine1 || "",
        address_3: values.addressLine2 || "",
        address_4: values.addressLine3 || "",
        address_5: values.districtPincode || "",
        address_6: values.stateCountry || "",
      };
      dispatch(addAddress(newAddress));

      setIsModalVisible(false);
      form.resetFields();
    });
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  const tableData = (addresses[0] || []).map((item) => ({
    id: item.add_id,
    address: [
      item.address_1,
      item.address_2,
      item.address_3,
      item.address_4,
      item.address_5,
      item.address_6,
    ]
      .filter(Boolean)
      .join(", "),
  }));

  const columns = [
    {
      title: "Address ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
    },
  ];

  return (
    <Card className="settings-card">
      <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
        <Title level={4}>Address Book</Title>
        <Button
          type="primary"
          onClick={showModal}
          style={{ marginBottom: "15px" }}
        >
          + Add Address
        </Button>
      </div>
      <Table
        bordered
        columns={columns}
        dataSource={tableData}
        rowKey="id"
        pagination={false}
      />

      <Modal
        title={<h3 style={{ textAlign: "center" }}>Add Address</h3>}
        open={isModalVisible}
        footer={null}
        onCancel={handleCancel}
        centered
      >
        <Form form={form} layout="vertical" onFinish={handleOk}>
          {/* Add ID */}
          <Form.Item
            name="addId"
            label="Add Id"
            rules={[{ required: true, message: "Please enter Add Id" }]}
          >
            <Input placeholder="Enter Add Id" />
          </Form.Item>

          {/* Address Fields */}
          <Form.Item label="Address" style={{ marginBottom: 0 }}>
            <Form.Item name="doorNo" style={{ marginBottom: 8 }}>
              <Input placeholder="Enter Door No" />
            </Form.Item>
            <Form.Item name="addressLine1" style={{ marginBottom: 8 }}>
              <Input placeholder="Enter Address Line 1" />
            </Form.Item>
            <Form.Item name="addressLine2" style={{ marginBottom: 8 }}>
              <Input placeholder="Enter Address Line 2" />
            </Form.Item>
            <Form.Item name="addressLine3" style={{ marginBottom: 8 }}>
              <Input placeholder="Enter Address Line 3" />
            </Form.Item>
            <Form.Item name="districtPincode" style={{ marginBottom: 8 }}>
              <Input placeholder="Enter District and Pincode" />
            </Form.Item>
            <Form.Item name="stateCountry">
              <Input placeholder="Enter State and Country" />
            </Form.Item>
          </Form.Item>

          {/* Buttons */}
          <Form.Item style={{ textAlign: "center" }}>
            <Space>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
              <Button onClick={handleCancel}>Cancel</Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default AddressBook;
