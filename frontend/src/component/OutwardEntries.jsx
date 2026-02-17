import React, { useState, useEffect, useRef } from "react";
import {
  Table,
  Button,
  Checkbox,
  Input,
  Row,
  Col,
  Typography,
  Card,
  Space,
  Modal,
  Form,
  Select,
  notification, message
} from "antd";

import { useDispatch, useSelector } from "react-redux";
import {
  processScanOutwardEntries,
  submitOutwardEntries,
  rejectOutwardEntries,
  cleartriggerblink, bundlecheck, bundlecheckclear
  // additemOutwardEntries,po
} from "../appRedux/actions/OutwardEntries";
import { getPO, listPO, closePO } from "../appRedux/actions/purchaseorder";
import { CloseOutlined, GoldenFilled, PlusOutlined } from "@ant-design/icons";
import Search from "antd/es/input/Search";
// import { processScan_OutwardEntries } from "../appRedux/sagas/OutwardEntries";
const { Title, Text } = Typography;
const { Option } = Select;

const OutwardEntriesPage = () => {
  let audioCtx;
  let beepInterval;
  let alarmAudio;
  const apiLock = useRef(false);
  const dispatch = useDispatch();
  const { confirm } = Modal;
  useEffect(() => {
    dispatch(listPO());

  }, []);
  const bundleHandledRef = useRef(false);
  const scannedItems = useSelector(
    (state) => state.outwardscan?.scannedData || {}
  );


  const { rejectResult, rejectError, submiterror } = useSelector(
    (state) => state.outwardscan
  );
  const [confirmationModalShown, setConfirmationModalShown] = useState(false);
  const [showUserConflictModal, setShowUserConflictModal] = useState(false);
  const [selectedPoId, setSelectedPoId] = useState(sessionStorage.getItem("selectedPoId"));
  const lastSubmitPayload = useRef(null);
  const [currentSelection, setCurrentSelection] = useState(sessionStorage.getItem("Assortment"))
  const data = useSelector((state) => state.po.poList || {});
  const [loadingScan, setLoadingScan] = useState(false);
  const [selectedCartonBox, setSelectedCartonBox] = useState(null);
  const [bundleTriggered, setBundleTriggered] = useState(false);

  const [scanDone, setScanDone] = useState(false)
  const { submitSuccess, admin, missmatch } = useSelector(
    (state) => state.outwardscan
  );
  const mismatch = missmatch?.valid

  const [showRedBlink, setShowRedBlink] = useState(false);

  const currentpo = useSelector((state) => state.po.currentPO);

  const { loading, bundleResult, error } = useSelector(
    (state) => state.outwardscan
  );


  const [missingSizes, setMissingSizes] = useState([]);


  const [showConfirmationModal, setShowConfirmationModal] = useState(false);


  // const tableData = scannedItems?.items || [];
  const selectedPO = data.find((p) => p.poid === selectedPoId);

  const canClosePO = selectedPO
    ? selectedPO.styles.every((s) =>
      Object.keys(s.size || {}).every((size) => {
        const scannedQty =
          selectedPO.scanned_styles?.find(
            (sc) => sc.style === s.style && sc.colour === s.colour
          )?.size?.[size] || 0;
        const remaining = s.size[size] - scannedQty;
        return remaining <= 0;
      })
    )
    : false;


  useEffect(() => {
    if (mismatch === true) {
      notification.success({
        message: "Scaned",
        description: "Validated successfully!",
        duration: 3,
      });
      setScanDone(true);
    }

  }, [mismatch]);



  const tableData = React.useMemo(() => {




    // ✅ normal scan flow
    if (Array.isArray(scannedItems?.items)) {
      return scannedItems.items;
    }


    return [];
  }, [bundleResult?.valid, bundleResult?.scans?.items, scannedItems?.items, bundleResult?.data?.scans?.items]);


  useEffect(() => {
    if (!currentpo) return;

    if (currentpo.po_type !== "Assortment") {
      setCurrentSelection(null);
      setSelectedCartonBox(null);

      sessionStorage.removeItem("Assortment");
      sessionStorage.removeItem("CartonBox");

      return;
    }
  }, [currentpo?.poid, currentpo?.po_type]);

  useEffect(() => {
    setSelectedCartonBox(null);
  }, [currentSelection]);
  useEffect(() => {
    if (submitSuccess === "true") {

      notification.success({
        message: "Submitted",
        description: "submitted successfully!",
        duration: 3,
      });
      dispatch(listPO());
    }
    dispatch(cleartriggerblink())
  }, [submitSuccess, dispatch]);
  useEffect(() => {
    if (selectedPoId) {
      dispatch(getPO({ po_number: selectedPoId, search: "" }));
    }
  }, [selectedPoId, dispatch]);

  useEffect(() => {
    if (
      admin?.conflict
    ) {
      const role = sessionStorage.getItem("role")?.toLowerCase();
      if (role === "admin") {
        setShowConfirmationModal(true);

      } else {
        setShowUserConflictModal(true);

      }
      setConfirmationModalShown(true);
    }

  }, [admin]);
  const cartonBoxOptions = React.useMemo(() => {
    if (
      !currentpo
    ) {
      return [];
    }

    return [
      ...new Set(
        currentpo.items
          .filter(item => (item.name === currentSelection && item.status === false) || ((item.name === "Solid") && item.status === false))
          .map(item => String(item.carton_box))
          .filter(Boolean)
      ),
    ];
  }, [currentpo, currentSelection]);


  useEffect(() => {
    if (rejectResult) {
      dispatch(listPO());
      lastSubmitPayload.current = null;

      // Reset local UI states
      setMonoItem(false);
      setMonoValue("");
      setShowMismatch(false);
      setShowSubmitModal(false);
      setSelectedPoId(null);

      notification.warning({
        message: "Outward Rejected",
        description: "The outward entries have been rejected.",
      });
    }
  }, [rejectResult]);

  const handleAddItem = async () => {
    if (apiLock.current) return; // API already running
    apiLock.current = true;

    try {
      dispatch(processScanOutwardEntries({ mode: "add_item", po_number: selectedPoId, assortment_number: currentSelection, carton_box: selectedCartonBox }));


    } finally {
      apiLock.current = false;
    }
  };
  const handleChange = (value) => {
    setSelectedPoId(value);
    sessionStorage.setItem("selectedPoId", value);
  };

  const totalQty = scannedItems?.total_qty;
  // const tableData = scannedItems?.items || [];

  const [monoItem, setMonoItem] = useState(false);
  const [monoValue, setMonoValue] = useState("");
  const [showMismatch, setShowMismatch] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [form] = Form.useForm();
  const [printForm] = Form.useForm();
  const [poList, setPoList] = useState([]);
  // const [selectedPoId, setSelectedPoId] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("poList");
    if (saved) {
      setPoList(JSON.parse(saved));
    }
  }, []);
  useEffect(() => {
    if (mismatch === false) {
      triggerRedBlink();
    }
    dispatch(cleartriggerblink());
  }, [mismatch]);
  const startBeepAlarm = () => {

    if (!alarmAudio) {
      alarmAudio = new Audio("/sounds/alarm.mp3");
      alarmAudio.loop = true;
      alarmAudio.volume = 0.6; // adjust volume (0–1)
    }

    alarmAudio.currentTime = 0;
    alarmAudio.play().catch(() => {
      console.warn("Audio play blocked until user interaction");
    });
  };
  const stopBeepAlarm = () => {
    // clearInterval(beepInterval);
    if (alarmAudio) {
      alarmAudio.pause();
      alarmAudio.currentTime = 0;
    }
  };
  useEffect(() => {
    if (!currentpo) return;

    if (currentpo.po_type !== "Assortment") {
      setCurrentSelection(null);
      setSelectedCartonBox(null);

      sessionStorage.removeItem("Assortment");
      sessionStorage.removeItem("CartonBox");

      return;
    }
  }, [currentpo?.poid, currentpo?.po_type]);
  const handleSubmit = () => {

    const payload = {
      user: sessionStorage.getItem("username"),
      role: sessionStorage.getItem("role"),

      session_id: tableData[0]?.session_id,
      // session_id: "bb64ea64-23ba-4a20-ab4b-3c3148b02b34",
      po_number: selectedPoId,

      assortment: currentSelection,
      carton_box: selectedCartonBox,
      mode: "scan",

    };
    lastSubmitPayload.current = payload;
    setScanDone(false);
    dispatch(submitOutwardEntries(payload));


  };
  useEffect(() => {
    if (!currentpo) return;

    if (currentpo.po_type !== "Assortment") {
      setCurrentSelection(null);
      sessionStorage.removeItem("Assortment");
      return;
    }

    // collect valid assortment names for current PO
    const validAssortments = [
      ...new Set(currentpo.items.map(item => item.name)),
    ];

    // if previous selection is NOT valid, clear it
    if (!validAssortments.includes(currentSelection)) {
      setCurrentSelection(null);
      sessionStorage.removeItem("Assortment");
    }
  }, [currentpo?.poid, currentpo?.items]);


  const handleScan = async () => {
    if (apiLock.current) return; // ignore if API call in progress
    apiLock.current = true;
    setLoadingScan(true);
    try {
      // await dispatch(processScanOutwardEntries({ mode: "process_scan" }));
      dispatch(processScanOutwardEntries({ mode: "process_scan", po_number: selectedPoId, assortment_number: currentSelection, carton_box: selectedCartonBox }));
      // setTableData(scannedItems?.items || [])


    } finally {
      apiLock.current = false;
      setLoadingScan(false); // release lock
    }
    setMissingSizes([])
  };

  // Print button logic (always open)
  const handlePrint = () => {
    setShowPrintModal(true);
  };
  const handleClosePO = (poid) => {

    dispatch(closePO(poid));
    dispatch(listPO());
    setSelectedPoId(null); // Reset dropdown selection after closing
    notification.success({
      message: "PO Closed",
      description: `PO ${poid} has been successfully closed.`,
    });
  };

  // Max qty highlight
  const maxQty =
    tableData.length > 0 ? Math.max(...tableData.map((r) => r.qty)) : 0;

  const maxQtyIndices = tableData
    .map((r, index) => (r.qty === maxQty ? index : -1))
    .filter((i) => i !== -1);

  const firstMaxIndex = maxQtyIndices[0];



  const triggerRedBlink = () => {
    setShowRedBlink(true);
    startBeepAlarm();
    setTimeout(() => {
      setShowRedBlink(false);
      stopBeepAlarm();
    }, 5000);
  };

  useEffect(() => {
    if (!bundleTriggered || !bundleResult || bundleHandledRef.current) return;

    bundleHandledRef.current = true;

    const result = bundleResult.data ?? bundleResult;

    // ✅ SUCCESS
    if (result?.valid === true) {
      notification.success({
        message: "Bundle Check Passed",
        description: result.message || `Bundle count: ${result.bundle}`,
      });

      setMissingSizes([]);
    }

    // ❌ FAILURE
    else if (result?.valid === false) {
      triggerRedBlink();

      notification.error({
        message: "Bundle Check Failed",
        description: (
          <div>
            <div>
              Bundle Mismatch: Expected bundle: {result.expected_bundle}
            </div>
            <div>
              Sizes: {result.sizes?.join(", ")}
            </div>
          </div>
        ),
        duration: 6,
      });

      setMissingSizes(result.sizes || []);
    }


    setBundleTriggered(false);

    // allow next bundle check
    bundleHandledRef.current = false;

  }, [bundleResult, bundleTriggered, dispatch]);





  const columns = [
    { title: "Item Name", dataIndex: "item_name", key: "itemName" },
    { title: "Item Code", dataIndex: "item_code", key: "itemCode" },
    { title: "Article No", dataIndex: "article_number", key: "articleNo" },
    { title: "Style", dataIndex: "style", key: "style" },
    { title: "Qty", dataIndex: "qty", key: "qty" },
    { title: "Size", dataIndex: "size", key: "size" },
    { title: "Colour", dataIndex: "colour", key: "colour" },
  ];

  // const handleBundleCheck = () => {
  //   if (!selectedPoId || !selectedCartonBox) {
  //     notification.warning({
  //       message: "Missing Data",
  //       description: "Please select PO, Assortment and Carton Box",
  //     });
  //     return;
  //   }

  //   const payload = {
  //     po_number: selectedPoId,
  //     assortment: currentSelection,
  //     carton_box: selectedCartonBox,
  //     items: tableData.map((row) => ({
  //       size: row.size,
  //       quantity: row.qty,
  //     })),
  //   };
  // setBundleTriggered(true);  
  //   dispatch(bundlecheck(payload));
  // };
  const handleBundleCheck = () => {
    if (!selectedPoId || !selectedCartonBox) {
      notification.warning({
        message: "Missing Data",
        description: "Please select PO, Assortment and Carton Box",
      });
      return;
    }

    const payload = {
      po_number: selectedPoId,
      assortment: currentSelection || "Solid",
      carton_box: selectedCartonBox,
      items: tableData.map((row) => ({
        size: row.size,
        quantity: row.qty,
      })),
    };

    setBundleTriggered(true);
    dispatch(bundlecheck(payload));
  };



  return (
    // <div className="outward-container">
    //   {showRedBlink && <div className="red-blink-overlay" />}
    <div className={`outward-container ${showRedBlink ? "shake-page" : ""}`}>
      {showRedBlink && (<><div className="red-blink-overlay" />
        <div className="x-mark-overlay">
          <img src="/data/delete.png" alt="Delete" />

        </div>
        <span className="overlay-text">Mismatch Found</span>
      </>)}
      {/* Header */}
      <Row justify="space-between" align="middle" className="outward-header">
        <Col>
          <Title level={3} className="outward-title">
            OUTWARD ENTRIES
          </Title>
        </Col>

        <Col>
          <Space size="middle">
            <Checkbox
              checked={monoItem}
              onChange={(e) => setMonoItem(e.target.checked)}
            >
              Mono Item
            </Checkbox>

            <Input
              className="outward-input"
              placeholder="Enter Qty"
              value={monoValue}
              onChange={(e) => setMonoValue(e.target.value)}
              type="number"
              min={0}
            />

            <Button type="primary" onClick={handlePrint}>
              Print
            </Button>
            <Button onClick={handleScan} disabled={!selectedPoId} loading={loadingScan}>
              Scan
            </Button>
            <Button
              danger
              onClick={() => {
                const payload = {
                  user: sessionStorage.getItem("username"),
                  items: tableData.map((row) => ({ scan_id: row.id })),
                };
                dispatch(rejectOutwardEntries(payload));
              }}
            >
              Reject
            </Button>
            <Button
              type="primary"
              onClick={handleSubmit}
              disabled={scanDone === false}
            >
              Submit
            </Button>
          </Space>
        </Col>
      </Row>

      {/* Main Card */}
      <Card className="outward-card">
        <Row justify="space-between" align="middle" className="outward-fields">
          <Col>
            <div>
              <Text strong>Company Code :</Text>{" "}
              <Text>{scannedItems.company_code || "---"}</Text>
            </div>
            <div>
              <Text strong>Company Name :</Text>{" "}
              <Text>{scannedItems?.company_name || "---"}</Text>
            </div>
          </Col>

          <Col>
            <div
              className={`total-quantity-box ${monoValue && Number(monoValue) > 0
                ? Number(monoValue) === totalQty
                  ? "green"
                  : "red"
                : "normal"
                }`}
            >
              <Text strong>Total Quantity :</Text>{" "}
              <Text strong>{totalQty}</Text>
            </div>
          </Col>

          <Col className="outward-weight">
            <Text strong>
              Net Weight :{" "}
              <span className="outward-weight-value">
                {scannedItems.net_weight} kg
              </span>
            </Text>
          </Col>
        </Row>

        {/* Outward Table */}
        <Table
          bordered
          columns={columns}
          dataSource={tableData}
          rowKey="item_code"
          pagination={false}
          rowClassName={(record, index) => {
            let className = "";
            if (
              Array.isArray(missingSizes) &&
              missingSizes.length > 0 &&
              missingSizes.includes(record.size)
            ) {
              className = "missing-size-row";
            }

            if (monoItem && index !== firstMaxIndex) {
              className += " highlight-row";
            }

            return className.trim();
          }}
        />
        <Row justify="end" gutter={8} style={{ marginTop: 16 }}>
          <Col>
            <Button
              type="primary"
              icon={<GoldenFilled />}
              style={{ padding: 16, width: 150, height: 42 }}

              onClick={handleBundleCheck}
            >
              Bundle Check
            </Button>
          </Col>

          <Col>
            <Button
              type="dashed"
              icon={<PlusOutlined />}
              onClick={handleAddItem}
            >
              Add Item
            </Button>
          </Col>
        </Row>

        {/* ➕ Add Button below table */}

      </Card>

      <Modal
        title="Quantity Mismatch"
        open={showMismatch}
        onOk={() => setShowMismatch(false)}
        onCancel={() => setShowMismatch(false)}
        okText="OK"
        cancelButtonProps={{ style: { display: "none" } }}
      >
        <p>Quantity mismatch. Please check again.</p>
      </Modal>

      <Modal
        title="Outward Report Submit"
        open={showSubmitModal}
        onCancel={() => setShowSubmitModal(false)}
        footer={null}
        centered
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{ poNumber: selectedPoId }}
          onFinish={(values) => {
            const payload = {
              user: sessionStorage.getItem("username"),
              items: tableData.map((row) => ({
                scan_id: row.id,
                po_number: selectedPoId,
                carton_box: values.current,
                total_carton_box: values.total,
                address: values.address || "",
              })),
            };
            dispatch(submitOutwardEntries(payload));
            dispatch(listPO());
            setShowSubmitModal(false);
            form.resetFields();
          }}
        >
          <Form.Item name="address" label="Address">
            <Select placeholder="Select Address">
              <Option value="addr1">Address 1</Option>
              <Option value="addr2">Address 2</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="poNumber"
            label="PO Number"
            rules={[{ required: true, message: "Select PO" }]}
          >
            <Input placeholder="Enter PO Number" />
          </Form.Item>

          <Form.Item label="Carton Box" required>
            <Input.Group compact>
              <Form.Item
                name="current"
                noStyle
                rules={[{ required: true, message: "Enter current carton" }]}
                required
              >
                <Input style={{ width: "40%" }} placeholder="Current" />
              </Form.Item>
              <span style={{ padding: "0 8px" }}>of</span>
              <Form.Item
                name="total"
                noStyle
                rules={[{ required: true, message: "Enter total carton" }]}
              >
                <Input style={{ width: "40%" }} placeholder="Total" />
              </Form.Item>
            </Input.Group>
          </Form.Item>

          <Form.Item style={{ textAlign: "right" }}>
            <Button
              onClick={() => setShowSubmitModal(false)}
              style={{ marginRight: 8 }}
            >
              Cancel
            </Button>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      {/* Print Modal */}
      <Modal
        title="Print"
        open={showPrintModal}
        onCancel={() => setShowPrintModal(false)}
        footer={null}
        centered
      >
        <Form
          form={printForm}
          layout="vertical"
          onFinish={(values) => {

            setShowPrintModal(false);
            printForm.resetFields();
          }}
        >
          <Form.Item
            name="poNumber"
            label="PO Number"
            rules={[{ required: true, message: "Enter PO Number" }]}
          >
            <Input placeholder="Enter PO Number" />
          </Form.Item>

          <Form.Item
            name="cartonBox"
            label="Carton Box"
            rules={[{ required: true, message: "Select Carton Box" }]}
          >
            <Select placeholder="Select Carton Box">
              <Option value="carton1">Carton 1</Option>
              <Option value="carton2">Carton 2</Option>
              <Option value="carton3">Carton 3</Option>
            </Select>
          </Form.Item>

          <Form.Item style={{ textAlign: "right" }}>
            <Button
              onClick={() => setShowPrintModal(false)}
              style={{ marginRight: 8 }}
            >
              Cancel
            </Button>
            <Button type="primary" htmlType="submit">
              Print
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <Card style={{ marginTop: 20, padding: 20 }}>
        {selectedPoId && canClosePO && (
          <Button
            type="primary"
            danger
            icon={<CloseOutlined />}
            style={{
              position: "absolute",
              top: 60,
              right: 20,
              width: 200,
              height: 70,
            }}
            onClick={() => handleClosePO(selectedPoId)}
          >
            Close PO
          </Button>
        )}
        {/* PO Dropdown */}
        <h4>Pending POs</h4>
        <Select
          placeholder="Select PO ID"
          style={{ width: 200, marginBottom: 20 }}
          value={selectedPoId}
          onChange={handleChange}
        >
          {Array.isArray(data) &&
            data
              .filter((po) => !po.is_closed) // <-- only not closed
              .map((po) => (
                <Option key={po.id} value={po.po_number}>
                  {po.po_number}
                </Option>
              ))}
        </Select>


        {currentpo?.po_type === "Assortment" && (
          <Select
            placeholder="Select Assortment"
            style={{ width: 250, marginBottom: 20, paddin: "20px", marginLeft: "20px" }}
            value={currentSelection}
            onChange={(value) => {
              setCurrentSelection(value);
              sessionStorage.setItem("Assortment", value);
            }}
          >
            {[...new Set(currentpo.items.map(item => item.name))].map((name, index) => (
              <Option key={index} value={name}>
                {name}
              </Option>
            ))}
          </Select>
        )}

        {
          (currentSelection || "Solid") &&
          cartonBoxOptions.length > 0 && (
            <Select
              placeholder="Select Carton Box"
              style={{ width: 220, marginLeft: 20 }}
              value={selectedCartonBox}
              onChange={setSelectedCartonBox}
            >

              {cartonBoxOptions.map((box) => (
                <Option key={box} value={box}>
                  {box}
                </Option>
              ))}
            </Select>
          )}



        {
          currentpo?.items &&
          (currentSelection || "Solid") &&
          (cartonBoxOptions.length > 0 || selectedCartonBox) && (
            (() => {
              let filtered = currentpo.items.filter(
                item => (item.name === currentSelection) || (item.name === "Solid")
              );

              // 🔥 carton box filter
              if (selectedCartonBox) {
                filtered = filtered.filter(
                  item => item.carton_box === selectedCartonBox
                );
              }



              if (!filtered.length) return null;
              const uniqueRows = Array.from(
                new Map(
                  filtered.map(item => [
                    `${item.style}__${item.colour}`,
                    {
                      key: item.id,
                      style: item.style,
                      colour: item.colour,
                      sizes: item.sizes,
                      ratio: item.ratio,
                    },
                  ])
                ).values()
              );

              return (
                <Table
                  dataSource={uniqueRows}
                  pagination={false}
                  bordered
                  style={{ marginTop: 20, width: "fit-content" }}
                >
                  <Table.Column title="Style" dataIndex="style" />
                  <Table.Column title="Colour" dataIndex="colour" />

                  {Object.keys(filtered[0]?.sizes || {}).map((sizeKey) => (
                    <Table.Column
                      key={sizeKey}
                      title={sizeKey}
                      dataIndex={["sizes", sizeKey]}
                    />
                  ))}
                </Table>
              );
            })()
          )}


      </Card>

      <Modal
        title="Admin Conflict Notification"
        open={showConfirmationModal}
        footer={null}   // ❗ removes OK / Yes Proceed buttons
        onCancel={() => {
          setShowConfirmationModal(false);
          setConfirmationModalShown(false);
          lastSubmitPayload.current = null;
          dispatch({ type: "RESET_CONFIRMATION_REQUIRED" });
          dispatch(cleartriggerblink());
        }}
      >


        <p>The following EPCs are already assigned:</p>

        <ul>
          {admin?.notifications?.map((msg, index) => (
            <li key={index}>{msg}</li>
          ))}
        </ul>


      </Modal>
      <Modal
        title="Conflict Detected"
        open={showUserConflictModal}
        footer={null}
        onCancel={() => {
          setShowUserConflictModal(false);
          setConfirmationModalShown(false);
          lastSubmitPayload.current = null;
          dispatch({ type: "RESET_CONFIRMATION_REQUIRED" });
        }}
      >
        <p>Already Existing epc assigned</p>

      </Modal>


    </div>
  );
};

export default OutwardEntriesPage;