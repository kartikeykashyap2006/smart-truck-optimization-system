import api from "./api";

export type Role = "WAREHOUSE_MANAGER" | "DEALER";

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    role: Role;
  };
}

export const loginApi = async (email: string, password: string) => {
  const res = await api.post<LoginResponse>("/auth/login", {
    email,
    password,
  });
  return res.data;
};

export const registerApi = async (payload: any) => {
  const res = await api.post("/auth/register", payload);
  return res.data;
};

export const getProfileApi = async () => {
  const res = await api.get("/user/profile");
  return res.data.user;
};
