import './App.css';
import 'antd/dist/reset.css';  
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./component/MainLayout";
import Dashboard from "./component/Dashboard";
import Inventory from "./component/Inventory";
import OutwardEntriesPage from "./component/OutwardEntries";
import SalesPage from "./component/SalesPage";
import OutwardScan from './component/OutwardReport';
import SettingsPage from './component/Settings';
import LoginPage from './component/LoginPage';
import PurchaseOrder from './component/PurchaseOrder';
import AddPO from './component/AddPO';
import BundleCheck from './component/BundleCheck';
import BundleCheckReport from './component/BundleCheckReport';

function App() {
  // Private route wrapper
  const PrivateRoute = ({ children }) => {
    const username = sessionStorage.getItem('username');
    return username ? children : <Navigate to="/login" replace />;
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected routes */}
        <Route path="/" element={
          <PrivateRoute>
            <MainLayout />
          </PrivateRoute>
        }>
          {/* <Route index element={<OutwardEntriesPage />} /> */}
          <Route path="purchaseorder" element={<PurchaseOrder/>}/>
          <Route path="inventory" element={<Inventory />} />
          <Route index  path="outwardentries" element={<OutwardEntriesPage />} />
          <Route path="outwardscan" element={<OutwardScan />} />
          <Route path="sales" element={<SalesPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="addpo" element={<AddPO/>} />
          <Route path="bundlecheck" element={<BundleCheck/>} />
          <Route path="bundleCheckReport" element={<BundleCheckReport />}/>
        </Route>

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
 






