import type { Shipment, ShipmentStatus } from "../../types/shipment";

import ShipmentStatusBadge from "./ShipmentStatusBadge";
import Modal from "../common/Modal";
import ShipmentForm from "./ShipmentForm";
import { deleteShipment, updateShipmentStatus } from "../../services/shipments";
import { useState } from "react";

interface ShipmentCardProps {
  shipment: Shipment;
  onUpdate: () => void;
}

const ShipmentCard = ({ shipment, onUpdate }: ShipmentCardProps) => {
  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleStatusAdvance = async (nextStatus: ShipmentStatus) => {
    await updateShipmentStatus(shipment._id, nextStatus);
    onUpdate();
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this shipment?")) return;
    await deleteShipment(shipment._id);
    onUpdate();
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow p-4 flex flex-col gap-3">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold capitalize">
              {shipment.destination}
            </h3>
            <p className="text-xs text-gray-500">
              {shipment.origin} → {shipment.destination}
            </p>
          </div>

          <ShipmentStatusBadge
            status={shipment.status}
            onAdvance={handleStatusAdvance}
          />
        </div>

        {/* Details */}
        <div className="text-sm text-gray-700 space-y-1">
          <p>
            <strong>Weight:</strong> {shipment.loadWeight} kg
          </p>
          <p>
            <strong>Volume:</strong> {shipment.volume} m³
          </p>
          <p>
            <strong>Distance:</strong> {shipment.distanceKm} km
          </p>
          <p>
            <strong>Deadline:</strong>{" "}
            {new Date(shipment.deadline).toLocaleDateString()}
          </p>
        </div>

        {/* Actions */}
        <div className="flex justify-between pt-2">
          <button
            onClick={() => setIsEditOpen(true)}
            className="text-blue-600 text-sm hover:underline"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="text-red-600 text-sm hover:underline"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Edit Modal */}
      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)}>
        <ShipmentForm
          initialData={shipment}
          onSuccess={() => {
            setIsEditOpen(false);
            onUpdate();
          }}
        />
      </Modal>
    </>
  );
};

export default ShipmentCard;
