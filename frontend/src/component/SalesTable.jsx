import React, { useState, useEffect } from "react";

import { Card, Table } from "antd";


const SalesTable = ({reports}) => {
  

  const columns = [
    { title: "Item Code", dataIndex: "itemCode", key: "itemCode" },
    { title: "Description", dataIndex: "description", key: "description" },
    { title: "Article No", dataIndex: "articleNo", key: "articleNo" },
    { title: "Style", dataIndex: "style", key: "style" },
    { title: "Size", dataIndex: "size", key: "size" },
    { title: "Colour", dataIndex: "colour", key: "colour" },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
  ];

  return (
    <Card
      title="Sales"
      extra={
        <select className="sales-filter">
          <option>This Week</option>
          <option>This Month</option>
        </select>
      }
      className="sales-card"
    >
      <div className="sales-table-wrapper">
        <Table
          columns={columns}
          dataSource={reports.map((item) => ({ ...item, key: item.id }))}
          pagination={false}
          bordered={false}
          scroll={{ x: "max-content" }}
          rowClassName={() => "custom-row"}
          className="sales-table"
        />
      </div>
    </Card>
  );
};

export default SalesTable;
