// ─── Auth Types ─────────────────────────────────────────────────────────────

export type UserRole = "PARTICIPANT" | "ORGANIZER" | "ADMIN";

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse extends AuthTokens {
  user: AuthUser;
}

// ─── User Types ──────────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  department: string | null;
  enrollment: string | null;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

// ─── Event Types ─────────────────────────────────────────────────────────────

export type EventStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED";

export interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  organizerId: string;
  maxCapacity: number;
  seatBooked: number;
  waitListedEnabled: boolean;
  status: EventStatus;
  createdAt: string;
  updatedAt: string;
  media?: Media[];
}

// ─── Registration Types ───────────────────────────────────────────────────────

export type RegistrationStatus = "CONFIRMED" | "CANCELLED" | "WAITLIST";

export interface Registration {
  id: string;
  eventId: string;
  userId: string;
  status: RegistrationStatus;
  isCheckedIn: boolean;
  checkInTime: string | null;
  registeredOn: string;
  event?: Event;
  user?: User;
}

// ─── Role Upgrade Types ───────────────────────────────────────────────────────

export type RoleUpgradeStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface RoleUpgradeRequest {
  id: string;
  userId: string;
  requestedRole: UserRole;
  status: RoleUpgradeStatus;
  reason: string;
  createdAt: string;
  reviewedAt: string | null;
  reviewedBy: string | null;
  user?: User;
}

export interface RoleUpgradeListResponse {
  total: number;
  items: RoleUpgradeRequest[];
}

// ─── Media Types ──────────────────────────────────────────────────────────────

export interface Media {
  id: string;
  fileUrl: string;
  thumbnailUrl: string | null;
  caption: string | null;
  altText: string | null;
  isBanner: boolean;
  isPrimary: boolean;
  position: number;
  uploadedBy: string;
  createdAt: string;
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface ApiError {
  statusCode: number;
  message: string;
}

export interface MessageResponse {
  message: string;
}
