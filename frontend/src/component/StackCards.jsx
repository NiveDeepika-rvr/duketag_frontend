import React from "react";
import { Card, Statistic } from "antd";

const cardStyle = {
  borderRadius: "10px",
  border: "1px solid #f0f0f0",
  marginBottom: "16px",
  height: "120px",         
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const StackCards = () => {
  return (
    <div style={{ width: "100%" }}>
      <Card style={cardStyle}>
        <Statistic title="Inventory" value={151} valueStyle={{ color: "#008000" }} />
        <p>Different items as of now</p>
      </Card>

      <Card style={cardStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Statistic title="Sales" value={4763} valueStyle={{ color: "#008000" }} />
          <select style={{ marginLeft: "8px" }}>
            <option>This Year</option>
            <option>This Month</option>
            <option>This Week</option>
          </select>
        </div>
        <p>Total sales recorded this week</p>
      </Card>

      <Card style={cardStyle}>
        <Statistic title="Company" value={1} valueStyle={{ color: "#008000" }} />
        <p>Companies as of now</p>
      </Card>
    </div>
  );
};

export default StackCards;
