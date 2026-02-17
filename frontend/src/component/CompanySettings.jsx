// CompanySettings.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Button,
  Table,
  Typography,
  Card,
  Modal,
  Form,
  Input,
  message,
} from "antd";
import { EditOutlined } from "@ant-design/icons";
import { fetchCompanies, addCompany, processScan } from "../appRedux/actions/CompanyActions";

const { Title } = Typography;

const CompanySettings = () => {
  const dispatch = useDispatch();
  const { companies = [], loading, scannedEpics, scannedCompanyCode } = useSelector(
    (state) => state.company || {}
  );

  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  // Fetch company list on load
  useEffect(() => {
    dispatch(fetchCompanies());
  }, [dispatch]);


  // Update form value once scan is done
  useEffect(() => {
    if (scannedCompanyCode && !editingRecord) {
      form.setFieldsValue({ company_code: scannedCompanyCode });
    }
  }, [scannedCompanyCode, editingRecord, form]);

  // Columns
  const columns = [
    { title: "Company Code", dataIndex: "company_code", key: "company_code" },
    { title: "Company Name", dataIndex: "company_name", key: "company_name" },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
          Edit
        </Button>
      ),
    },
  ];

  // Save (Add or Update)
  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      dispatch(addCompany(values));
      dispatch(fetchCompanies())
      message.success(editingRecord ? "Company updated!" : "Company added!");
      // dispatch(getCompanies());
      form.resetFields();
      setEditingRecord(null);
      setIsModalOpen(false);
    } catch (err) {
      message.error("Failed to save company");
    }
  };

  // Edit existing company
  const handleEdit = (record) => {
    setEditingRecord(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  // Add new company → trigger scan
  const handleOpenModal = () => {
    setEditingRecord(null);
    form.resetFields();
    setIsModalOpen(true);

    // Trigger scan → scannedCompanyCode from Redux will autofill
    dispatch(processScan());

  };

  return (
    <Card className="settings-card">
      <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
        <Title level={5}>Company</Title>

        <Button
          type="primary"
          style={{ marginBottom: 10 }}
          onClick={handleOpenModal}
          loading={loading}
        >
          + Add Company
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={companies}
        rowKey="company_code"
        pagination={false}
        loading={loading}
        bordered
        onRow={(record) => ({
          onDoubleClick: () => handleEdit(record),
        })}
      />

      <Modal
        title={editingRecord ? "Edit Company" : "Add Company"}
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => {
          setIsModalOpen(false);
          setEditingRecord(null);
          form.resetFields();
        }}
        okText={editingRecord ? "Update" : "Add"}
        confirmLoading={loading}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="Company Code"
            name="company_code"
            rules={[{ required: true, message: "Company code is required" }]}
          >
            <Input disabled />
          </Form.Item>

          <Form.Item
            label="Company Name"
            name="company_name"
            rules={[{ required: true, message: "Please enter company name" }]}
          >
            <Input placeholder="Enter company name" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default CompanySettings;
