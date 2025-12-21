import { useEffect, useState } from "react";

import type { Shipment } from "../types/shipment";

import { getShipments } from "../services/shipments";

import ShipmentCard from "../components/shipments/ShipmentCard";
import ShipmentMetrics from "../components/shipments/ShipmentMetrics";
import LogoutButton from "../components/LogoutButton";
import { useNavigate } from "react-router-dom";

const WarehouseDashboard = () => {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const fetchShipments = async () => {
    try {
      setLoading(true);
      const data = await getShipments();
      setShipments(data);
    } catch {
      setError("Failed to load shipments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShipments();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Warehouse Dashboard
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/warehouse/new")}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            + Add Shipment
          </button>

          <LogoutButton />
        </div>
      </div>

      {/* Metrics */}
      <ShipmentMetrics />

      {/* States */}
      {loading && (
        <p className="text-gray-600 mt-4">Loading shipments…</p>
      )}

      {error && (
        <p className="text-red-600 mt-4">{error}</p>
      )}

      {!loading && shipments.length === 0 && (
        <p className="text-gray-600 mt-4">
          No shipments available.
        </p>
      )}

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {shipments.map((shipment) => (
          <ShipmentCard
            key={shipment._id}
            shipment={shipment}
            onUpdate={fetchShipments}
          />
        ))}
      </div>
    </div>
  );
};

export default WarehouseDashboard;
