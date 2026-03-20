import api from "@/lib/axios";
import type { LoginResponse, MessageResponse } from "@/types";
import type { LoginFormValues } from "@/schemas";

export const authService = {
  login: async (data: LoginFormValues): Promise<LoginResponse> => {
    const res = await api.post<LoginResponse>("/auth/login", data);
    return res.data;
  },

  logout: async (): Promise<MessageResponse> => {
    const res = await api.post<MessageResponse>("/auth/logout");
    return res.data;
  },
};
