import api from "@/lib/axios";
import type { User, MessageResponse } from "@/types";
import type { SignupFormValues } from "@/schemas";

export const usersService = {
  signup: async (data: Omit<SignupFormValues, "confirmPassword">): Promise<User> => {
    const res = await api.post<User>("/users/signup", {
      email: data.email,
      password: data.password,
      firstName: data.firstName,
      lastName: data.lastName,
    });
    return res.data;
  },

  getMe: async (): Promise<User> => {
    const res = await api.get<User>("/users/me");
    return res.data;
  },

  getAllUsers: async (): Promise<User[]> => {
    const res = await api.get<User[]>("/users");
    return res.data;
  },

  getUserById: async (id: string): Promise<User> => {
    const res = await api.get<User>(`/users/${id}`);
    return res.data;
  },

  deleteUser: async (id: string): Promise<MessageResponse> => {
    const res = await api.delete<MessageResponse>(`/users/${id}`);
    return res.data;
  },
};
