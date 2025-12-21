import type { ShipmentStatus } from "../../types/shipment";

interface ShipmentStatusBadgeProps {
  status: ShipmentStatus;
  onAdvance: (nextStatus: ShipmentStatus) => void;
}

const STATUS_FLOW: Record<ShipmentStatus, ShipmentStatus | null> = {
  PENDING: "OPTIMIZED",
  OPTIMIZED: "BOOKED",
  BOOKED: "IN_TRANSIT",
  IN_TRANSIT: null,
};

const STATUS_STYLES: Record<ShipmentStatus, string> = {
  PENDING: "bg-gray-200 text-gray-800",
  OPTIMIZED: "bg-blue-200 text-blue-800",
  BOOKED: "bg-orange-200 text-orange-800",
  IN_TRANSIT: "bg-green-200 text-green-800",
};

const ShipmentStatusBadge = ({
  status,
  onAdvance,
}: ShipmentStatusBadgeProps) => {
  const nextStatus = STATUS_FLOW[status];

  return (
    <div className="flex items-center gap-2">
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[status]}`}
      >
        {status.replace("_", " ")}
      </span>

      {nextStatus && (
        <button
          type="button"
          onClick={() => onAdvance(nextStatus)}
          className="text-xs text-blue-600 hover:underline"
        >
          → {nextStatus.replace("_", " ")}
        </button>
      )}
    </div>
  );
};

export default ShipmentStatusBadge;
