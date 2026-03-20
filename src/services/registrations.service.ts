import api from "@/lib/axios";
import type { Registration } from "@/types";
import type {
  RegisterEventFormValues,
  CheckInFormValues,
  CancelRegistrationFormValues,
} from "@/schemas";

export const registrationsService = {
  register: async (
    eventId: string,
    data: RegisterEventFormValues
  ): Promise<{ message: string; registration: Registration }> => {
    const res = await api.post<{ message: string; registration: Registration }>(
      `/events/${eventId}/register`,
      data
    );
    return res.data;
  },

  getMyRegistrations: async (): Promise<Registration[]> => {
    const res = await api.get<Registration[]>("/registrations/me");
    return res.data;
  },

  getEventRegistrations: async (eventId: string): Promise<Registration[]> => {
    const res = await api.get<Registration[]>(`/registrations/event/${eventId}`);
    return res.data;
  },

  getById: async (registrationId: string): Promise<Registration> => {
    const res = await api.get<Registration>(`/registrations/${registrationId}`);
    return res.data;
  },

  checkIn: async (
    registrationId: string,
    data: CheckInFormValues
  ): Promise<{ message: string; registration: Registration }> => {
    const res = await api.patch<{ message: string; registration: Registration }>(
      `/registrations/${registrationId}/check-in`,
      data
    );
    return res.data;
  },

  cancel: async (
    registrationId: string,
    data: CancelRegistrationFormValues
  ): Promise<void> => {
    await api.patch(`/registrations/${registrationId}/cancel`, data);
  },
};
