import api from "@/lib/axios";
import type { RoleUpgradeRequest, RoleUpgradeListResponse } from "@/types";
import type {
  RoleUpgradeRequestFormValues,
  ReviewRoleUpgradeFormValues,
} from "@/schemas";

export const roleUpgradeService = {
  submitRequest: async (
    data: RoleUpgradeRequestFormValues
  ): Promise<RoleUpgradeRequest> => {
    const res = await api.post<RoleUpgradeRequest>("/role-upgrade/request", data);
    return res.data;
  },

  reviewRequest: async (
    id: string,
    data: ReviewRoleUpgradeFormValues
  ): Promise<RoleUpgradeRequest> => {
    const res = await api.patch<RoleUpgradeRequest>(`/role-upgrade/review/${id}`, data);
    return res.data;
  },

  getMyRequests: async (): Promise<RoleUpgradeListResponse> => {
    const res = await api.get<RoleUpgradeListResponse>("/role-upgrade/me");
    return res.data;
  },

  getAllRequests: async (): Promise<RoleUpgradeListResponse> => {
    const res = await api.get<RoleUpgradeListResponse>("/role-upgrade");
    return res.data;
  },
};
