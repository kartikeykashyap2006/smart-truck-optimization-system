import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

import WarehouseDashboard from "./pages/WarehouseDashboard";
import AddShipment from "./pages/AddShipment";

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Warehouse */}
      <Route
        path="/warehouse"
        element={
          <ProtectedRoute allowedRoles={["WAREHOUSE_MANAGER"]}>
            <WarehouseDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/warehouse/new"
        element={
          <ProtectedRoute allowedRoles={["WAREHOUSE_MANAGER"]}>
            <AddShipment />
          </ProtectedRoute>
        }
      />

      {/* Default */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
