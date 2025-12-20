import { Schema, model, Document } from "mongoose";

export interface IShipment extends Document {
  warehouseId: Schema.Types.ObjectId;
  items: {
    boxCount: number;
    boxSize: "SMALL" | "MEDIUM" | "LARGE" | "CUSTOM";
    totalWeight: number; // kg
    totalVolume: number; // m³
  };
  destination: {
    address: string;
    coordinates?: [number, number];
  };
  status: "PENDING" | "OPTIMIZED" | "BOOKED" | "IN_TRANSIT" | "DELIVERED";
  cost: number;
}

const shipmentSchema = new Schema<IShipment>(
  {
    warehouseId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: {
      boxCount: { type: Number, required: true },
      boxSize: { type: String, required: true },
      totalWeight: { type: Number, required: true },
      totalVolume: { type: Number, required: true },
    },
    destination: {
      address: { type: String, required: true },
      coordinates: [Number],
    },
    status: {
      type: String,
      enum: ["PENDING", "OPTIMIZED", "BOOKED", "IN_TRANSIT", "DELIVERED"],
      default: "PENDING",
    },
    cost: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default model<IShipment>("Shipment", shipmentSchema);