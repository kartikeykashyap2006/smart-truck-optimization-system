import { Schema, model, Document } from "mongoose";

export interface IShipment extends Document {
  senderId: Schema.Types.ObjectId;
  origin: string;
  destination: string;
  loadWeight: number;
  volume: number;
  typeOfGoods: string;
  deadline: Date;
  status: string;
  distanceKm: number; // MUST BE HERE
}

const ShipmentSchema = new Schema<IShipment>({
  senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  origin: { type: String, required: true },
  destination: { type: String, required: true },
  loadWeight: { type: Number, required: true },
  volume: { type: Number, required: true },
  typeOfGoods: { type: String, required: true },
  deadline: { type: Date, required: true },
  status: { type: String, default: "PENDING" },
  distanceKm: { type: Number, required: true, default: 0 }
});

// Named export
export const Shipment = model<IShipment>("Shipment", ShipmentSchema);