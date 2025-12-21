import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5050/api",
});

/* ===========================
   ATTACH JWT TOKEN
=========================== */
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/* ===========================
   REGISTER
=========================== */
export const registerApi = (data: {
  name: string;
  role: "WAREHOUSE_MANAGER" | "DEALER";
  email: string;
  password: string;

  // Warehouse
  companyName?: string;
  managerName?: string;
  location?: string;

  // Dealer
  truckTypes?: string[];
  serviceAreas?: string[];
}) => {
  return API.post("/auth/register", data);
};

/* ===========================
   LOGIN
=========================== */
export const loginApi = (data: {
  email: string;
  password: string;
}) => {
  return API.post("/auth/login", data);
};

export default API;
