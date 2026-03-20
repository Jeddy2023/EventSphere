import api from "@/lib/axios";
import type { Event, MessageResponse } from "@/types";
import type { CreateEventFormValues, UpdateEventFormValues } from "@/schemas";

export const eventsService = {
  getAll: async (): Promise<Event[]> => {
    const res = await api.get<Event[]>("/events");
    console.log("Fetched events:", res);
    return res.data;
  },

  getById: async (id: string): Promise<Event> => {
    const res = await api.get<Event>(`/events/${id}`);
    return res.data;
  },

  create: async (data: CreateEventFormValues): Promise<{ message: string; event: Event }> => {
    const res = await api.post<{ message: string; event: Event }>("/events", data);
    return res.data;
  },

  update: async (
    id: string,
    data: UpdateEventFormValues
  ): Promise<{ message: string; event: Event }> => {
    const res = await api.patch<{ message: string; event: Event }>(`/events/${id}`, data);
    return res.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/events/${id}`);
  },

  getMyEvents: async (): Promise<Event[]> => {
    const res = await api.get<Event[]>("/events/me/my-events");
    return res.data;
  },
};

export const EVENT_CATEGORIES = [
  "Technology",
  "Cultural",
  "Sports",
  "Academic",
  "Workshop",
  "Seminar",
  "Competition",
  "Annual Day",
  "Other",
] as const;

export type EventCategory = (typeof EVENT_CATEGORIES)[number];
