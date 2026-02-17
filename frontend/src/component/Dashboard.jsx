import React from "react";
import { Row, Col, Card } from "antd";
import StackCards from "./StackCards";
import SalesGraph from "./SalesGraph";
import SalesTable from "./SalesTable";

const cardStyle = {
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  borderRadius: "12px",
  background: "#fff", 
  height: "100%",     
};

const Dashboard = () => {
  return (
    <div
      style={{
        margin:0,
        padding: "20px",
        background: "#ddeff5",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ fontWeight: "bold" }}>DASHBOARD</h1>

   
      <Row gutter={[16, 16]} align="stretch">
        {/* StackCards 1/4 */}
        <Col xs={24} md={6}>
          <Card style={cardStyle}>
            <StackCards />
          </Card>
        </Col>

        {/* SalesGraph 3/4 */}
        <Col xs={24} md={18}>
          <Card style={cardStyle}>
            <SalesGraph />
          </Card>
        </Col>
      </Row>

      {/* Bottom section: Table */}
      <div style={{ marginTop: "20px" }}>
        <Card style={cardStyle}>
          <SalesTable />
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
