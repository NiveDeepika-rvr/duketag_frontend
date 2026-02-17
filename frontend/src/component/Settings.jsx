import React, { useState, useEffect } from "react";
import {
  Tabs,
  Form,
  Input,
  Button,
  Typography,
  Card,
  Modal,
  Space,
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import UserManagement from "./UserManagement";
import CompanySettings from "./CompanySettings";
import AddressBook from "./AddressBook";
import { message } from "antd";
import { getCompanyAddress } from "../appRedux/actions/CompanyAddressbook";
import {
  setCollectionTime,
  fetchCollectionTime,
  getDeviceConfig,
  addDeviceConfig,
  updatepartion
} from "../appRedux/actions/CompanyActions";
import SizeManagement from "./SizeManagement";
import PartitionPage from "./PartitionPage";

const { Title } = Typography;

const SettingsPage = () => {
  const [form] = Form.useForm();
  const [readerForm] = Form.useForm();
  const dispatch = useDispatch();

  const SECRET_PASSWORD = "Dev123";


const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
const [password, setPassword] = useState("");


  const role = sessionStorage.getItem("role") || "user";
  const isAdmin = role.toLowerCase() === "admin";
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReaderEdit, setIsReaderEdit] = useState(false); // track edit/save

  const [addressForm] = Form.useForm();

  const companyaddress = useSelector(
    (state) => state.companyaddress.companyaddress || []
  );
  const { deviceConfig, loading } = useSelector((state) => state.company);
 console.log("device",deviceConfig);
 
  useEffect(() => {
    dispatch(getCompanyAddress());
    dispatch(fetchCollectionTime());
    dispatch(getDeviceConfig());
    
  }, [dispatch]);

  const { collectionTime } = useSelector((state) => state.company);
  const [time, setTime] = useState(collectionTime);

  useEffect(() => {
    if (deviceConfig) {
      readerForm.setFieldsValue({
        ip: deviceConfig.ip,
        port: deviceConfig.port,
        machineId: deviceConfig.machine_id,
      });
    }
  }, [deviceConfig, readerForm]);

  useEffect(() => {
    setTime(collectionTime);
    form.setFieldsValue({ collectionTime });
  }, [collectionTime]);

  const openModal = () => {
    setIsModalOpen(true);
    addressForm.setFieldsValue({
      addId: "",
      doorNo: "",
      addressLine1: "",
      addressLine2: "",
      addressLine3: "",
      districtPincode: "",
      stateCountry: "",
    });
  };

  const handleOk = (values) => {

    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const onFinish = (values) => {

    const timeValue = parseFloat(values.collectionTime);
    dispatch(setCollectionTime(timeValue));
    setTime(timeValue);
  };

  const onSaveReader = (values) => {
    const payload = {
      ip: values.ip,
      port: values.port,
      machine_id: values.machineId,
    };

    dispatch(addDeviceConfig(payload));
    setIsReaderEdit(false);
  };

  const handleEditClick = () => {
  setIsPasswordModalOpen(true);
};
const handlePasswordConfirm = () => {
  if (password === SECRET_PASSWORD) {
    setIsReaderEdit(true);
    setIsPasswordModalOpen(false);
    setPassword("");
  } else {
    message.error("Invalid password");
  }
};


  const tabItems = [
    {
      key: "general",
      label: "General",
      children: (
        <Card className="settings-card">
          <Title level={5}>General Settings</Title>
          {/* Collection Time Form */}
          <Form
            form={form}
            layout="inline"
            onFinish={onFinish}
            className="settings-form"
            initialValues={{ collectionTime: time }}
          >
            <Form.Item
              label="Collection Time (seconds):"
              name="collectionTime"
              rules={[{ required: true, message: "Please enter a time" }]}
            >
              <Input style={{ width: "120px" }} type="number" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Save Settings
              </Button>
            </Form.Item>
          </Form>

        
        

          {/* Address Box */}
          <div style={{ marginTop: "20px", padding: "15px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "10px",
              }}
            >
              <Title level={5} style={{ margin: 0 }}>
                Address
              </Title>
            </div>
            <p>123 Main Street, City, State, 12345</p>
          </div>

          {/* Reader Connection */}
        <div style={{ marginTop: "20px", padding: "15px" }}>
  <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
    <Title level={5} style={{ margin: 0 }}>
      Reader Connection
    </Title>

    <Button
      type="link"
      onClick={isReaderEdit ? () => setIsReaderEdit(false) : handleEditClick}
      style={{ marginLeft: "auto" }}
    >
      {isReaderEdit ? "Cancel" : "Edit"}
    </Button>
  </div>

  <Form form={readerForm} layout="vertical" onFinish={onSaveReader}>
    <Form.Item label="IP :" name="ip">
      <Input disabled={!isReaderEdit} />
    </Form.Item>

    <Form.Item label="PORT :" name="port">
      <Input disabled={!isReaderEdit} />
    </Form.Item>

    <Form.Item label="MACHINE ID :" name="machineId">
      <Input disabled={!isReaderEdit} />
    </Form.Item>

    {isReaderEdit && (
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>
          Save
        </Button>
      </Form.Item>
    )}
  </Form>
</div>

          {/* //partion */}
            <PartitionPage/>


          {/* Modal */}
          <Modal
            title="Edit Address"
            open={isModalOpen}
            onCancel={handleCancel}
            footer={null}
          >
            <Form form={addressForm} layout="vertical" onFinish={handleOk}>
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
          <Modal
  title="Enter Password"
  open={isPasswordModalOpen}
  onOk={handlePasswordConfirm}
  onCancel={() => {
    setIsPasswordModalOpen(false);
    setPassword("");
  }}
  okText="Confirm"
>
  <Input.Password
    placeholder="Enter password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
</Modal>


        </Card>
      ),
    },
    { key: "users", label: "User Management", children: <UserManagement /> },
    {
      key: "SizeManagement",
      label: "Size Management",
      children: <SizeManagement />,
    },
    { key: "company", label: "Company", children: <CompanySettings /> },
    { key: "addressbook", label: "Address Book", children: <AddressBook /> },
  ];

  const visibleTabs = tabItems.filter((tab) => {
    if (!isAdmin && (tab.key === "general" || tab.key === "developer")) {
      return false;
    }
    return true;
  });

  const [activeTab, setActiveTab] = useState(
    visibleTabs.length > 0 ? visibleTabs[0].key : ""
  );

  return (
    <div className="settings-container">
      <Title level={2} className="settings-title">
        SETTINGS
      </Title>
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={visibleTabs}
        className="settings-tabs"
      />
    </div>
  );
};

export default SettingsPage;
