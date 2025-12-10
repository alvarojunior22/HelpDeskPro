import api from "./api";

export interface LoginData {
  email: string;
  password: string;
}

export const login = async (data: LoginData) => {
  const res = await api.post("/auth/login", data);

  const { token, user } = res.data;

  if (token) {
    // Guardar token de manera segura
    localStorage.setItem("token", token.trim());
  }

  return { user, token };
};
