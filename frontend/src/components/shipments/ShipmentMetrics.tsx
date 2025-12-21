import { useEffect, useState } from "react";
import API from "../../services/api";

interface Metrics {
  totalShipments: number;
  optimizationPercentage: number;
}

const ShipmentMetrics = () => {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await API.get("/shipments/metrics");
        setMetrics(res.data);
      } catch (err) {
        console.error("Metrics error:", err);
        setError(true);
      }
    };

    fetchMetrics();
  }, []);

  if (error) {
    return (
      <div className="bg-white p-4 rounded shadow text-gray-500">
        Metrics unavailable
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="bg-white p-4 rounded shadow text-gray-400">
        Loading metrics…
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 mb-6">
      <div className="bg-white p-4 rounded shadow">
        <p className="text-sm text-gray-500">Total Shipments</p>
        <p className="text-2xl font-bold">
          {metrics.totalShipments}
        </p>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <p className="text-sm text-gray-500">
          Optimized (%)
        </p>
        <p className="text-2xl font-bold">
          {metrics.optimizationPercentage}%
        </p>
      </div>
    </div>
  );
};

export default ShipmentMetrics;
