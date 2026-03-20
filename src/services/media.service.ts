import api from "@/lib/axios";
import type { Media } from "@/types";
import type { UploadMediaFormValues } from "@/schemas";

export const mediaService = {
  upload: async (eventId: string, data: UploadMediaFormValues): Promise<Media> => {
    const res = await api.post<Media>(`/media/${eventId}`, data);
    return res.data;
  },

  getEventMedia: async (eventId: string): Promise<Media[]> => {
    const res = await api.get<Media[]>(`/media/event/${eventId}`);
    return res.data;
  },

  update: async (mediaId: string, data: Partial<UploadMediaFormValues>): Promise<void> => {
    await api.patch(`/media/${mediaId}`, data);
  },

  delete: async (mediaId: string): Promise<void> => {
    await api.delete(`/media/${mediaId}`);
  },

  setPrimary: async (mediaId: string): Promise<void> => {
    await api.patch(`/media/${mediaId}/primary`);
  },

  reorder: async (
    eventId: string,
    positions: { mediaId: string; position: number }[]
  ): Promise<void> => {
    await api.patch(`/media/event/${eventId}/reorder`, { positions });
  },
};
