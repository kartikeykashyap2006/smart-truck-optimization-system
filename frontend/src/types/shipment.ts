export type ShipmentStatus =
  | "PENDING"
  | "OPTIMIZED"
  | "BOOKED"
  | "IN_TRANSIT";

/* ===========================
   MAIN SHIPMENT (FROM BACKEND)
=========================== */
export interface Shipment {
  _id: string;
  senderId: string;

  origin: string;
  destination: string;

  loadWeight: number;
  volume: number;
  distanceKm: number;

  deadline: string;
  status: ShipmentStatus;

  createdAt?: string;
}

/* ===========================
   FORM STATE (FRONTEND ONLY)
=========================== */
export interface ShipmentFormState {
  origin: string;
  destination: string;
  weight: number | "";
  volume: number | "";
  deadline: string;
}

/* ===========================
   API PAYLOAD
=========================== */
export interface ShipmentPayload {
  origin: string;
  destination: string;
  weight: number;
  volume: number;
  deadline: string;
}
