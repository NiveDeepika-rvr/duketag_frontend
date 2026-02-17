import React, { useState, useEffect } from "react";
import { Input, Button, Table, Card, Modal, Form, Space, Select, Switch, message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import Papa from "papaparse";
// import {
//   getItems,
//   addItems,
//   processScan_Inward,
//   deleteItem,
// } from "../appRedux/actions/Inward";
import {
  getItems,
  addItem,
  processScanInward,
  deleteItem,
  getItemsFromDesktop
} from "../appRedux/actions/InwardActions";
const Inventory = () => {
  // const [preAddData, setPreAddData] = useState([]);
  const [mode, setMode] = useState("manual");
  const [isAutoMode, setIsAutoMode] = useState(false);

  const { desktopItems, loading } = useSelector((state) => state.inward);

  const [csvArticles, setCsvArticles] = useState([]);
  const check = useSelector(
    (state) => state || {}
  );

  const dispatch = useDispatch();
  const { items = [], scannedItems = [] } = useSelector(
    (state) => state.inward || {}
  );
  const item = useSelector((state) => state)

  useEffect(() => {
    // dispatch(getItems()); // Load DB items on mount
    dispatch(getItems());
  }, [dispatch]);


  const preAddData = scannedItems
    .filter(Boolean)
    .map((item, idx) => ({
      key: idx,
      itemCode: item.item_code,
      companyCode: item.company_code,
      quantity: item.qty,

    }));

  const totalNetWeight = scannedItems.find(item => item?.netweight != null)?.netweight || 0;
  const [sizes, setSizes] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetch("/data/sizes.csv")
      .then((response) => response.text())
      .then((csvText) => {
        const parsed = Papa.parse(csvText, { header: true });
        setSizes(parsed.data.filter((row) => row.value));
      });
  }, []);

  const [isPreAddModalOpen, setIsPreAddModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [form] = Form.useForm();

  // --- Main Inventory Table ---
  const columns = [
    { title: "Company Name", dataIndex: "companyName", key: "companyName" },
    { title: "Item Name", dataIndex: "itemName", key: "itemName" },
    { title: "Item Code", dataIndex: "itemCode", key: "itemCode" },
    { title: "Article No", dataIndex: "articleNo", key: "articleNo" },
    { title: "Style", dataIndex: "style", key: "style" },

    { title: "Size", dataIndex: "size", key: "size" },
    { title: "Colour", dataIndex: "colour", key: "colour" },
    { title: "Weight", dataIndex: "weight", key: "mfdDate" },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button type="primary" onClick={() => handleEdit(record)}>
            Edit
          </Button>
          <Button danger type="primary" onClick={() => handleDelete(record)}>
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  // --- Edit ---
  const handleEdit = (record) => {
    setEditRecord(record);
    form.setFieldsValue({
      ...record,
      mfdDate: record.mfdDate ? dayjs(record.mfdDate, "DD-MM-YYYY") : null,
    });
    setIsFormModalOpen(true);
  };

  // --- Delete ---
  const handleDelete = (record) => {
    dispatch(deleteItem(record.itemCode));
    dispatch(getItems());
    // setData(data.filter((item) => item.key !== key));
  };

  const handleModeChange = (checked) => {
    setIsAutoMode(checked);
    if (checked) {
      dispatch(getItemsFromDesktop());
    } else {
      setCsvArticles([]);
    }
  };

  useEffect(() => {
    if (desktopItems.length > 0) {
      setCsvArticles(desktopItems);
    }
  }, [desktopItems]);


  const handleArticleChange = (value) => {
    const trimmed = value.trim();
    form.setFieldValue("articleNo", trimmed);

    // 🔹 If user clears the Article No input, reset all dependent fields
    if (!trimmed) {
      form.setFieldsValue({
        itemName: "",
        style: "",
        colour: "",
        size: "",
      });
      return; // stop further logic
    }

    // 🔹 Only handle auto mode logic if toggle is ON
    if (!isAutoMode) return;

    const match = csvArticles.find(
      (row) =>
        row.article_no &&
        row.article_no.trim().toLowerCase() === trimmed.toLowerCase()
    );

    if (match) {
      form.setFieldsValue({
        itemName: match.item_name || "",
        style: match.style || "",
        colour: match.colour || "",
        size: match.size || "",
      });
      message.success(`✅ Article "${trimmed}" loaded from CSV`);
    } else {
      // 🔹 If article not found, also clear the form fields
      form.setFieldsValue({
        itemName: "",
        style: "",
        colour: "",
        size: "",
      });
      message.warning(`⚠️ Article "${trimmed}" not found in CSV`);
    }
  };





  const handleSave = async () => {

    const values = await form.validateFields();

    const payload = {
      company_code: values.companyCode, // must come from form
      item_code: values.itemCode,
      item_name: values.itemName,
      article_no: values.articleNo,
      style: values.style,
      size: values.size,
      colour: values.colour,
      weight: values.weight
    };

    dispatch(addItem(payload));
    dispatch(getItems());
    setIsFormModalOpen(false);
    setEditRecord(null);
    form.resetFields();

  };

  // --- Pre-Add Table (from DB, read-only) ---
  // const preAddData = [{ key: "temp1", itemCode: "ITM001", quantity: 50 }];

  const preAddColumns = [
    { title: "Item Code", dataIndex: "itemCode", key: "itemCode" },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },

    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button
          type="primary"
          onClick={() => {
            setIsPreAddModalOpen(false);
            setEditRecord(null);
            form.resetFields();
            form.setFieldsValue({
              itemCode: record.itemCode,
              companyCode: record.companyCode,
              quantity: record.quantity,
            });
            setIsFormModalOpen(true);
          }}
        >
          Add
        </Button>
      ),
    },
  ];

  // --- Filtered Data for Search ---
  const normalizedData = items
    .filter(Boolean)
    .map((item, idx) => ({
      key: idx,
      itemCode: item.item_code,
      itemName: item.item_name,
      articleNo: item.article_no,
      style: item.style,
      size: item.size,
      colour: item.colour,
      companyCode: item.company_code,
      companyName: item.company_name,
      weight: item.weight
    }));

  const filteredData = normalizedData.filter((item) =>
    Object.values(item).some((val) =>
      String(val).toLowerCase().includes(searchText.toLowerCase())
    )
  );



  return (
    <div className="inventory-container">
      {/* Page Header */}
      <div className="inventory-header">
        <h1 className="inventory-title">INVENTORY</h1>
        <div className="inventory-actions">
          <Input
            placeholder="Search Keyword"
            style={{ maxWidth: 300 }}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <Button
            type="primary"
            onClick={() => {
              dispatch(processScanInward()); // 🔹 calls backend
              setIsPreAddModalOpen(true); // opens modal
            }}
          >
            + Add Item
          </Button>
        </div>
      </div>

      {/* Main Inventory Table */}
      <Card className="inventory-card">
        <Table
          columns={columns}
          dataSource={filteredData}
          pagination={false}
          bordered
        />
      </Card>

      {/* Pre-Add Modal */}
      <Modal
        title={
          <div style={{ display: "flex", alignItems: "center" }}>
            <span>Scanned Items</span>

          </div>
        }
        open={isPreAddModalOpen}
        onCancel={() => setIsPreAddModalOpen(false)}
        footer={null}
      >
        <Table
          columns={preAddColumns}
          dataSource={preAddData}
          pagination={false}
          bordered
        />
      </Modal>


      {/* Add/Edit Modal */}
      <Modal
        title={editRecord ? "Edit Item" : "Add New Item"}
        open={isFormModalOpen}
        onCancel={() => {
          setIsFormModalOpen(false);
          setEditRecord(null);
          form.resetFields();
        }}
        footer={[
          <Button key="cancel" onClick={() => setIsFormModalOpen(false)}>
            Cancel
          </Button>,
          <Button key="save" type="primary" onClick={handleSave}>
            Save
          </Button>,
        ]}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="companyCode" hidden>
            <Input />
          </Form.Item>
          <Form.Item name="itemCode" label="Item Code">
            <Input disabled />
          </Form.Item>
          <Form.Item
            name="itemName"
            label="Item Name"
            rules={[{ required: true, message: "Please enter item name" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="style" label="Style">
            <Input />
          </Form.Item>
          <Form.Item name="colour" label="Colour">
            <Input />
          </Form.Item>
          <Form.Item name="size" label="Size">
            <Select placeholder="Select size">
              {sizes.map((s) => (
                <Select.Option key={s.value} value={s.value}>
                  {s.label}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          {/* <Form.Item name="articleNo" label="Article No">
            <Input />
          </Form.Item> */}
          {/* Article Number Section */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              marginBottom: 12,
            }}
          >
            <div style={{ flex: 1 }}>
              <Form.Item
                name="articleNo"
                label={
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontWeight: 500 }}>Article No</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 12, color: "#666" }}>Manual</span>
                      <Switch
                        checked={isAutoMode}
                        onChange={(checked) => {
                          setIsAutoMode(checked);
                          if (checked) {
                            // Load from CSV when toggle is ON
                            fetch("/data/article.csv")
                              .then((response) => response.text())
                              .then((csvText) => {
                                const parsed = Papa.parse(csvText, { header: true });
                                const data = parsed.data.filter((row) => row.article_no);
                                setCsvArticles(data);
                              })

                          }
                        }}
                        size="small"
                      />
                      <span style={{ fontSize: 12, color: "#666" }}>File</span>
                    </div>
                  </div>
                }
                style={{ marginBottom: 0 }}
              >
                {isAutoMode ? (
                  <Select
                    placeholder="Select Article Number from file"
                    onChange={(value) => {
                      const selected = csvArticles.find(
                        (r) => r.article_no === value
                      );
                      if (selected) {
                        form.setFieldsValue({
                          itemName: selected.item_name || "",
                          style: selected.style || "",
                          colour: selected.colour || "",
                          size: selected.size || "",
                        });
                      }
                    }}
                  >
                    {csvArticles.map((row, idx) => (
                      <Select.Option key={idx} value={row.article_no}>
                        {row.article_no}
                      </Select.Option>
                    ))}
                  </Select>
                ) : (
                  <Input placeholder="Enter Article Number manually" />
                )}
              </Form.Item>
            </div>
          </div>


          {/* <Form.Item
            name="articleNo"
            label={<span style={{ fontWeight: 500 }}>Article No</span>}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Form.Item name="articleNo" noStyle>

                <Input
                  placeholder={
                    isAutoMode
                      ? "Scan or enter Article No (from CSV)"
                      : "Enter Article No manually"
                  }
                  onChange={(e) => handleArticleChange(e.target.value)}
                />
              </Form.Item>

              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 13, color: "#666" }}>Manual</span>
                <Switch
                  checked={isAutoMode}
                  onChange={handleModeChange}
                  size="small"
                />
                <span style={{ fontSize: 13, color: "#666" }}>File</span>
              </div>
            </div>
          </Form.Item> */}
          <Form.Item name="weight" label="Weight">
            <Input />
          </Form.Item>

          {/* <Form.Item name="mfdDate" label="MFD Date">
            <DatePicker
              format="DD-MM-YYYY"
              style={{ width: "100%" }}
              disabled={!!editRecord}
            />
          </Form.Item> */}
        </Form>
      </Modal>
    </div>
  );
};

export default Inventory;
