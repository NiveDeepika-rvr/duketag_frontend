import React from "react";
import { Layout, Menu } from "antd";
import {
  DashboardOutlined,
  FileTextOutlined,
  BarChartOutlined,
  BlockOutlined,
  SettingOutlined,
  CheckCircleOutlined
} from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";

const { Sider } = Layout;

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    // {
    //   key: "/dashboard",
    //   icon: <DashboardOutlined />,
    //   label: <Link to="/dashboard">Dashboard</Link>,
    // },


    {
      key: "/outwardentries",
      icon: <FileTextOutlined />,
      label: <Link to="/outwardentries">Outward Entries</Link>,
    },
    {
      key: "/bundlecheck",
      icon: <CheckCircleOutlined />,
      label: <Link to="/bundlecheck">Bundle Check</Link>,
    },
    {
      type: "group",
      label: "REPORTS",
      children: [
        // {
        //   key: "/purchaseorder",
        //   icon: <FileTextOutlined />,
        //   label: <Link to="/purchaseorder">Purchase Orders</Link>,
        // },
        {
          key: "/inventory",
          icon: <BlockOutlined />,
          label: <Link to="/inventory">Inventory</Link>,
        },
        {
          key: "/sales",
          icon: <BarChartOutlined />,
          label: <Link to="/sales">Sales</Link>,
        },
        {
          key: "/outwardscan",
          icon: <FileTextOutlined />,
          label: <Link to="/outwardscan">Outward Report</Link>,
        },
        {
          key: "/bundleCheckReport",
          icon: <FileTextOutlined />,
          label: <Link to="/bundleCheckReport">Bundle Check Report</Link>,
        },
        {
          key: "/addpo",
          icon: <FileTextOutlined />,
          label: <Link to="/addpo">Purchase Orders</Link>,
        },

      ],
    },
    {
      key: "/settings",
      icon: <SettingOutlined />,
      label: <Link to="/settings">Settings</Link>,
    },
  ];

  return (
    <Sider width={220} className="sidebar">
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        theme="dark"
      />
    </Sider>
  );
};

export default Sidebar;
