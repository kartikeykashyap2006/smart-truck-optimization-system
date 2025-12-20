import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";

// Placeholders for the other pages (Dhruv & Apurv will build these)
const Register = () => <h2>Register Page (Coming Soon)</h2>;
const WarehouseDashboard = () => <h2>Welcome, Warehouse Manager!</h2>;
const DealerDashboard = () => <h2>Welcome, Dealer/Driver!</h2>;
const AdminDashboard = () => <h2>Welcome, Admin!</h2>;

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Protected Routes */}
      <Route path="/warehouse" element={<WarehouseDashboard />} />
      <Route path="/dealer" element={<DealerDashboard />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
};

export default App;