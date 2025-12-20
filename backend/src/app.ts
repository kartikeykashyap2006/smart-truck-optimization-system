import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import shipmentRoutes from "./routes/shipment.routes";
import calculatorRoutes from "./routes/calculator.routes";
import optimizationRoutes from "./routes/optimization.routes"; // ✅ NEW IMPORT

const app = express();

app.use(cors());
app.use(express.json());

// Request Logger (Good for debugging)
app.use((req, _res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url}`);
  next();
});

// Register Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/shipments", shipmentRoutes);
app.use("/api/calculator", calculatorRoutes);
app.use("/api/optimize", optimizationRoutes); // ✅ NEW ROUTE

app.get("/", (_req, res) => {
  res.status(200).send("Smart Truck Optimization API is running");
});

export default app;
