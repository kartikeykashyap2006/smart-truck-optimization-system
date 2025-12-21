import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import LogoutButton from "./components/LogoutButton";

/* =========================
   DASHBOARDS
========================= */

const WarehouseDashboard = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 text-white">
      <h1 className="text-3xl font-bold">Warehouse Dashboard</h1>
      <p className="text-slate-300">
        Manage shipments, optimization, and analytics
      </p>
      <LogoutButton />
    </div>
  );
};

const DealerDashboard = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 text-white">
      <h1 className="text-3xl font-bold">Dealer Dashboard</h1>
      <p className="text-slate-300">
        Book trucks and track deliveries
      </p>
      <LogoutButton />
    </div>
  );
};

/* =========================
   APP ROUTES
========================= */

export default function App() {
  return (
    <Routes>
      {/* Default */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* Public */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected: Warehouse */}
      <Route
        path="/warehouse"
        element={
          <ProtectedRoute allowedRoles={["WAREHOUSE_MANAGER"]}>
            <WarehouseDashboard />
          </ProtectedRoute>
        }
      />

      {/* Protected: Dealer */}
      <Route
        path="/dealer"
        element={
          <ProtectedRoute allowedRoles={["DEALER"]}>
            <DealerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
