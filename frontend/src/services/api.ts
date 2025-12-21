import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const registerApi = (data: {
  role: "WAREHOUSE_MANAGER" | "DEALER";
  email: string;
  password: string;
  companyName?: string;
  managerName?: string;
  location?: string;
  truckTypes?: string;
  serviceAreas?: string;
}) => {
  return API.post("/auth/register", data);
};

export const loginApi = (data: {
  email: string;
  password: string;
}) => {
  return API.post("/auth/login", data);
};

export default API;
