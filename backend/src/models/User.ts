import { Schema, model, Document } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  password: string;
  // UPDATED: Matches the role you tried to register with
  role: "WAREHOUSE_MANAGER" | "DEALER" | "ADMIN"; 

  // Warehouse specific fields
  companyName?: string;
  managerName?: string;
  location?: string;

  // Dealer specific fields
  truckTypes?: string[];
  serviceAreas?: string[];
}

export interface UserDocument extends IUser, Document {}

const userSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      // UPDATED: This list now allows "WAREHOUSE_MANAGER"
      enum: ["WAREHOUSE_MANAGER", "DEALER", "ADMIN"],
      required: true,
    },

    // Warehouse Data
    companyName: String,
    managerName: String,
    location: String,

    // Dealer Data
    truckTypes: [String],
    serviceAreas: [String],
  },
  { timestamps: true }
);

export default model<UserDocument>("User", userSchema);