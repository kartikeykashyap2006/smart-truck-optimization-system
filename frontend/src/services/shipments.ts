import API from "./api";
import type { Shipment, ShipmentPayload } from "../types/shipment";

/* ===========================
   GET MY SHIPMENTS
=========================== */
export const getShipments = async (): Promise<Shipment[]> => {
  const res = await API.get("/shipments/my");
  return res.data;
};

/* ===========================
   CREATE SHIPMENT
=========================== */
export const createShipment = async (
  payload: ShipmentPayload
): Promise<Shipment> => {
  const res = await API.post("/shipments", payload);
  return res.data;
};

/* ===========================
   UPDATE SHIPMENT (EDIT)
=========================== */
export const updateShipment = async (
  id: string,
  payload: ShipmentPayload
): Promise<Shipment> => {
  const res = await API.put(`/shipments/${id}`, payload);
  return res.data;
};

/* ===========================
   UPDATE STATUS
=========================== */
export const updateShipmentStatus = async (
  id: string,
  status: string
): Promise<Shipment> => {
  const res = await API.patch(`/shipments/${id}/status`, { status });
  return res.data;
};

/* ===========================
   DELETE
=========================== */
export const deleteShipment = async (id: string) => {
  await API.delete(`/shipments/${id}`);
};
