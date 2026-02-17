import React, { useState, useEffect } from "react";

import {
  Card,
  Table,
  Button,
  Row,
  Col,
  Input,
  Typography,
  Modal,
  Form,
  Checkbox,
  Space,
  Popconfirm,
} from "antd";
import Papa from "papaparse";
import PoModel from "./PoModel";
import { useDispatch, useSelector } from "react-redux";
import {
  createPO,
  listPO,
  updatePO,
  deletePO,
} from "../appRedux/actions/purchaseorder";
import { Tag } from "antd";
const { Title } = Typography;

const PurchaseOrder = () => {
  const dispatch = useDispatch();
  const poList = useSelector((state) => state.po.pos || []);
  useEffect(() => {
    dispatch(listPO());
  }, []);
  const [rows, setRows] = useState([]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [allSizes, setAllSizes] = useState([]); // from CSV [{value,label}]
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [style, setStyle] = useState("");
  const [colour, setColour] = useState("");
  const [searchText, setSearchText] = useState("");
  const [editingPo, setEditingPo] = useState(null); // PO being edited

  // Load sizes from ./data/sizes.csv
  const role = sessionStorage.getItem("role") || "user"; // default to "user" if not set
  const isAdmin = role.toLowerCase() === "admin";

  // Edit PO
  const handleEdit = (po) => {
    setEditingPo(po);

    const rows = po.styles.map((s, idx) => ({
      key: idx, // or Date.now()+idx to make it unique
      style: s.style,
      colour: s.colour,
      sizes: Object.keys(s.size), // ["S","M"]
      quantities: s.size, // {S:10,M:15}
    }));

    setRows(rows); // <- you need to lift rows to PurchaseOrder state or pass to PoModel
    form.setFieldsValue({ poId: po.poid });
    setIsModalVisible(true);
  };

  // Confirmed delete
  const confirmDelete = (poid) => {
    dispatch(deletePO(poid));
    dispatch(listPO());
  };

  const filteredPoList = poList.filter(
    (po) =>
      String(po.poid).toLowerCase().includes(searchText.toLowerCase()) ||
      (po.styles || []).some(
        (s) =>
          s.style.toLowerCase().includes(searchText.toLowerCase()) ||
          s.colour.toLowerCase().includes(searchText.toLowerCase())
      )
  );

  return (
    <div className="purchase-order-container">
      <Row gutter={[16, 16]} align="middle" justify="space-between">
        <Col>
          <Title level={3} className="outward-title">
            Purchase Orders
          </Title>
        </Col>
        <Col>
          <Space>
            <Input
              placeholder="Search Keyword"
              style={{ maxWidth: 250 }}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <Button
              type="primary"
              onClick={() => {
                setEditingPo(null);
                setSelectedSizes([]);
                setQuantities({});
                setStyle("");
                setColour("");
                form.resetFields();
                setIsModalVisible(true);
              }}
            >
              Add PO
            </Button>
          </Space>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        {filteredPoList.map((po) => {
          // Get all size keys used in this PO
          const usedSizes = new Set();
          (po.styles || []).forEach((s) => {
            Object.keys(s.size || {}).forEach((size) => {
              if (s.size[size] !== "" && s.size[size] !== null) {
                usedSizes.add(size);
              }
            });
          });

          // Filter allSizes to only those used in this PO
          const displayedSizes = allSizes.filter(({ value }) =>
            usedSizes.has(value)
          );

          const columns = [
            {
              title: "Style , Colour",
              dataIndex: "styleColour",
              key: "styleColour",
            },
            ...displayedSizes.map(({ value, label }) => ({
              title: label,
              dataIndex: "sizes",
              key: value,
              align: "center",
              render: (sizes) => {
                // Show '-' if value is undefined, null, or empty string
                return sizes?.[value] !== undefined &&
                  sizes?.[value] !== "" &&
                  sizes?.[value] !== null
                  ? sizes[value]
                  : "-";
              },
            })),
          ];

          const data = (po.styles || []).map((s, idx) => ({
            key: `style-${idx}`,
            styleColour: `${s.style} , ${s.colour}`,
            sizes: s.size || {},
          }));

          return (
            <Col span={24} key={po.poid}>
              <Card
                title={
                  <Title level={5}>
                    PO ID: {po.poid}&nbsp;&nbsp;&nbsp;&nbsp;
                    {po.is_closed && <Tag color="red">Closed</Tag>}
                  </Title>
                }
                extra={
                  <Space>
                    {isAdmin && !po.is_closed && (
                      <>
                        <Button type="primary" onClick={() => handleEdit(po)}>
                          Edit
                        </Button>
                        <Popconfirm
                          title={`Delete PO ${po.poid}?`}
                          description={`Are you sure you want to delete this PO?`}
                          okText="Yes"
                          cancelText="No"
                          onConfirm={() => confirmDelete(po.poid)}
                        >
                          <Button danger>Delete</Button>
                        </Popconfirm>
                      </>
                    )}
                  </Space>
                }
              >
                <Table
                  columns={columns}
                  dataSource={data}
                  pagination={false}
                  bordered
                  rowKey="key"
                  size="small"
                />
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Add / Edit PO Modal */}

      <PoModel
        visible={isModalVisible}
        rows={rows}
        setRows={setRows}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingPo(null);
        }}
        onSubmit={(poData) => {
          if (editingPo) {
            dispatch(updatePO(poData));
            dispatch(listPO());
          } else {
            dispatch(createPO(poData));
          }
          dispatch(listPO()); // refresh list
          setIsModalVisible(false);
          setEditingPo(null);
          setRows([]);
        }}
        editingPo={editingPo}
        allSizes={allSizes}
      />
    </div>
  );
};

export default PurchaseOrder;
