import { Schema, model, Document } from "mongoose";

export interface ITruck extends Document {
  dealerId: Schema.Types.ObjectId;
  plateNumber: string;
  type: "Vm" | "V" | "L" | "XL"; // Standardized sizes
  capacity: {
    maxWeight: number; // kg
    maxVolume: number; // m³
  };
  routeCoverage: string[];
  isAvailable: boolean;
}

const truckSchema = new Schema<ITruck>(
  {
    dealerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    plateNumber: { type: String, required: true, unique: true },
    type: { type: String, enum: ["Vm", "V", "L", "XL"], required: true },
    capacity: {
      maxWeight: { type: Number, required: true },
      maxVolume: { type: Number, required: true },
    },
    routeCoverage: [String],
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default model<ITruck>("Truck", truckSchema);