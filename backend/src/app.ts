import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// REQUEST LOGGER
app.use((req, _res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url}`);
  next();
});

// ROOT ROUTE
app.get("/", (_req, res) => {
  res.status(200).send("Smart Truck Optimization API is running");
});

export default app;
