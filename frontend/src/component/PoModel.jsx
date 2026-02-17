import React, { useState, useEffect } from "react";
import { Modal, Form, Input, Button, Table, Space, Select } from "antd";
import { CloseOutlined } from "@ant-design/icons";

const PoModel = ({ visible, onCancel, onSubmit, allSizes, editingPo, rows, setRows }) => {
  const [form] = Form.useForm();

  // Reset form & rows on modal open
  useEffect(() => {
    if (visible) {
      if (editingPo) {
        const initialRows = (editingPo.styles || []).map((s, idx) => ({
          key: idx,
          style: s.style || "",
          colour: s.colour || "",
          sizes: Object.entries(s.size || {}).map(([name, qty]) => ({
            name,
            qty,
          })),
        }));

        setRows(initialRows);
        form.setFieldsValue({ poId: editingPo.poid });
      } else {
        setRows([
          {
            key: Date.now(),
            style: "",
            colour: "",
            sizes: [],
          },
        ]);
        form.resetFields();
      }
    }
  }, [visible, editingPo, setRows, form]);

  // Add new row
  const handleAddRow = () => {
    setRows([
      ...rows,
      {
        key: Date.now(),
        style: "",
        colour: "",
        sizes: [],
      },
    ]);
  };

  // Delete row
  const handleDeleteRow = (key) => {
    setRows(rows.filter((row) => row.key !== key));
  };

  // Update style/colour
  const handleRowChange = (key, field, value) => {
    setRows(
      rows.map((row) => (row.key === key ? { ...row, [field]: value } : row))
    );
  };

  // Add size to a row
  const handleAddSize = (rowKey, sizeName) => {
    setRows(
      rows.map((row) =>
        row.key === rowKey
          ? {
              ...row,
              sizes: [...row.sizes, { name: sizeName, qty: 0 }],
            }
          : row
      )
    );
  };

  // Update qty
  const handleQtyChange = (rowKey, sizeName, value) => {
    setRows(
      rows.map((row) =>
        row.key === rowKey
          ? {
              ...row,
              sizes: row.sizes.map((s) =>
                s.name === sizeName ? { ...s, qty: value } : s
              ),
            }
          : row
      )
    );
  };

  // Remove size
  const handleRemoveSize = (rowKey, sizeName) => {
    setRows(
      rows.map((row) =>
        row.key === rowKey
          ? {
              ...row,
              sizes: row.sizes.filter((s) => s.name !== sizeName),
            }
          : row
      )
    );
  };

  // Submit
  const handleSubmit = (values) => {
    const poData = {
      poid: values.poId,
      styles: rows.map((row) => ({
        style: row.style.trim(),
        colour: row.colour.trim(),
        size: row.sizes.reduce(
          (acc, s) => (s.name ? { ...acc, [s.name]: s.qty } : acc),
          {}
        ),
      })),
      is_closed: editingPo?.is_closed || false,
    };
    onSubmit(poData); // 🔹 parent will dispatch redux action
    form.resetFields();
    setRows([]);
  };

  // Dynamic table columns
  const getColumns = (row) => {
    let cols = [
      {
        title: "Style",
        key: "style",
        render: (_, rec) =>
          rec.key === row.key && (
            <Input
              placeholder="Style"
              value={rec.style}
              onChange={(e) =>
                handleRowChange(rec.key, "style", e.target.value)
              }
            />
          ),
      },
      {
        title: "Colour",
        key: "colour",
        render: (_, rec) =>
          rec.key === row.key && (
            <Input
              placeholder="Colour"
              value={rec.colour}
              onChange={(e) =>
                handleRowChange(rec.key, "colour", e.target.value)
              }
            />
          ),
      },
    ];

    // Sizes
    row.sizes.forEach((s) => {
      cols.push({
        title: (
          <div style={{ display: "flex", justifyContent: "space-between",alignItems: "center", gap: 4 }}>
            {s.name}
            <Button
              type="text"
              size="small"
              danger
              icon={<CloseOutlined />}
              onClick={() => handleRemoveSize(row.key, s.name)}
            />
          </div>
        ),
        key: `${row.key}-${s.name}`,
        render: (_, rec) =>
          rec.key === row.key && (
            <Input
              type="number"
              min={0}
              style={{ width: 80 }}
              value={s.qty}
              onChange={(e) =>
                handleQtyChange(row.key, s.name, Number(e.target.value) || 0)
              }
            />
          ),
      });
    });

    // + Size select
    cols.push({
      title: (
        <Select
          placeholder="+ Size"
          style={{ width: 120 }}
          onChange={(val) => handleAddSize(row.key, val)}
          value={undefined}
        >
          {allSizes
            .filter((sz) => !row.sizes.some((s) => s.name === sz.value))
            .map(({ value, label }) => (
              <Select.Option key={value} value={value}>
                {label}
              </Select.Option>
            ))}
        </Select>
      ),
      key: `${row.key}-addsize`,
    });

    // Delete row
    cols.push({
      title: "",
      key: "actions",
      render: (_, rec) =>
        rec.key === row.key && (
           <Button danger onClick={() => handleDeleteRow(rec.key)}>
          Delete
        </Button>
        ),
    });
    return cols;
  };

  return (
    <Modal
      title="Add Purchase Order"
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={1000}
      centered
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item
          name="poId"
          label="PO ID"
          rules={[{ required: true, message: "Please enter PO ID" }]}
        >
          <Input placeholder="Enter PO ID" />
        </Form.Item>

        {rows.map((row) => (
          <Table
            key={row.key}
            columns={getColumns(row)}
            dataSource={[row]}
            rowKey="key"
            pagination={false}
            bordered
            size="small"
            style={{ marginBottom: 16 }}
          />
        ))}

        <Button type="primary" onClick={handleAddRow}>
          + Add Row
        </Button>

        <Form.Item style={{ textAlign: "right", marginTop: 16 }}>
          <Space>
            <Button onClick={onCancel}>Cancel</Button>
            <Button type="primary" htmlType="submit" disabled={rows.length === 0}>
              Add PO
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default PoModel;
