import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";

const WarehouseDashboard = () => <h1>Warehouse Dashboard</h1>;
const DealerDashboard = () => <h1>Dealer Dashboard</h1>;

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/warehouse" element={<WarehouseDashboard />} />
      <Route path="/dealer" element={<DealerDashboard />} />
    </Routes>
  );
}
