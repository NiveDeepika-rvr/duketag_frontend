// PartitionPage.jsx
import React, { useState, useEffect } from "react";
import {
  Button,
  Input,
  Modal,
  Typography,
  Space,
  Row,
  Col,
  message,
  Switch,
  Flex,
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import { getCompanyAddress } from "../appRedux/actions/CompanyAddressbook";
import {
  setCollectionTime,
  fetchCollectionTime,
  getDeviceConfig,
  addDeviceConfig,
  updatepartion,
  toggle_weight,
} from "../appRedux/actions/CompanyActions";

const PartitionPage = () => {
  const dispatch = useDispatch();

  const { deviceConfig, loading } = useSelector((state) => state.company);
  const partition = deviceConfig?.partition?.partition;
  const weight = deviceConfig?.weight_tolerance;
  const toggle = deviceConfig?.weight_enabled;
  console.log("Weight", toggle);
  console.log("device", partition);

  const [fieldsEnabled, setFieldsEnabled] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");

  const [partitionValues, setPartitionValues] = useState({
    part1: "",
    part2: "",
    part3: "",
    part4: "",
  });
  useEffect(() => {
    if (Array.isArray(partition) && partition.length === 3) {
      setPartitionValues({
        part1: partition[0],
        part2: partition[1],
        part3: partition[2],
        part4: weight,
      });
    }
  }, [partition, weight]);

  const SECRET_PASSWORD = "Dev123";

  // -------------------- API CALLS ON LOAD --------------------
  useEffect(() => {
    dispatch(getCompanyAddress());
  }, [dispatch]);

  // -------------------- PASSWORD MODAL --------------------
  const handleSetClick = () => setModalVisible(true);

  const handleModalOk = () => {
    if (passwordInput === SECRET_PASSWORD) {
      setFieldsEnabled(true);
      message.success("Fields are now editable!");
    } else {
      message.error("Incorrect password");
    }
    setModalVisible(false);
    setPasswordInput("");
  };

  const handleModalCancel = () => {
    setModalVisible(false);
    setPasswordInput("");
  };

  // -------------------- SAVE PARTITION --------------------
  const handleSave = () => {
    if (!isFormValid) {
      message.error("All partition fields are required");
      return;
    }

    const payload = {
      password: SECRET_PASSWORD,
      partition: [
        Number(partitionValues.part1),
        Number(partitionValues.part2),
        Number(partitionValues.part3),
      ],
      weight_tolerance: Number(partitionValues.part4),
    };

    console.log("PAY", payload);

    dispatch(updatepartion(payload));

    message.success("Partition settings saved!");
    setFieldsEnabled(false);
  };

  // -------------------- VALIDATION --------------------
  const isFormValid =
    partitionValues.part1 &&
    partitionValues.part2 &&
    partitionValues.part3 &&
    partitionValues.part4;

  // -------------------- REDUX STATE (IF NEEDED) --------------------

  return (
    <div style={{ padding: 20 }}>
      {/* Header */}
      <Row justify="space-between" align="middle" style={{ marginBottom: 20 }}>
        <Col>
          <Typography.Title level={4} style={{ fontSize: 17, margin: 0 }}>
            Partition Management
          </Typography.Title>
        </Col>

        <Col>
          <Space>
            {!fieldsEnabled && (
              <Button
                onClick={handleSetClick}
                style={{
                  background: "#ffffff",
                  color: "#1677ff",
                  border: "none",
                  fontWeight: 500,
                }}
              >
                Set
              </Button>
            )}

            {fieldsEnabled && (
              <Button
                type="default"
                onClick={handleSave}
                disabled={!isFormValid}
                style={{
                  background: "#ffffff",
                  color: "#1677ff",
                  border: "none",
                  fontWeight: 500,
                }}
              >
                Save
              </Button>
            )}
          </Space>
        </Col>
      </Row>

      {/* Inputs */}
      <Row gutter={20}>
        <Col span={8}>
          <Typography.Text>Machine ID</Typography.Text>
          <Input
            placeholder="Partition 1"
            disabled={!fieldsEnabled}
            value={partitionValues.part1}
            onChange={(e) =>
              setPartitionValues({ ...partitionValues, part1: e.target.value })
            }
          />
        </Col>

        <Col span={8}>
          <Typography.Text>Machine ID</Typography.Text>
          <Input
            placeholder="Partition 2"
            disabled={!fieldsEnabled}
            value={partitionValues.part2}
            onChange={(e) =>
              setPartitionValues({ ...partitionValues, part2: e.target.value })
            }
          />
        </Col>

        <Col span={8}>
          <Typography.Text>Serial No</Typography.Text>
          <Input
            placeholder="Partition 3"
            disabled={!fieldsEnabled}
            value={partitionValues.part3}
            onChange={(e) =>
              setPartitionValues({ ...partitionValues, part3: e.target.value })
            }
          />
        </Col>
      </Row>

      <Row justify="space-between" align="middle" style={{ marginBottom: 10 }}>
        <Col>
          <Typography.Title
            level={4}
            style={{ fontSize: 17, margin: 0, marginTop: 30 }}
          >
            Weight Tolerance
          </Typography.Title>
        </Col>
      </Row>

      <Row gutter={20} style={{ marginBottom: 15 }}>
        <Col span={8}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 6,
            }}
          >
            <Typography.Text>Grams (g)</Typography.Text>
          </div>
        </Col>
      </Row>
      <Row style={{ marginTop: -10 }}>
        <Col gutter={20} span={5}>
          <Input
            placeholder="Grams"
            disabled={!fieldsEnabled}
            value={partitionValues.part4}
            onChange={(e) =>
              setPartitionValues({
                ...partitionValues,
                part4: e.target.value,
              })
            }
          />
        </Col>
        <Col>
          <Switch
            checked={!!toggle} // true → ON, false → OFF
            checkedChildren="ON"
            unCheckedChildren="OFF"
            onChange={() => dispatch(toggle_weight())}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginLeft: 20,
              marginTop: 5,
            }}
          />
        </Col>
      </Row>
      {/* Password Modal */}
      <Modal
        title="Enter Secret Password"
        open={modalVisible}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
      >
        <Input.Password
          placeholder="Password"
          value={passwordInput}
          onChange={(e) => setPasswordInput(e.target.value)}
        />
      </Modal>
    </div>
  );
};

export default PartitionPage;
