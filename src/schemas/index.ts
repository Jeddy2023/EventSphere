import { z } from "zod";

// ─── Auth Schemas ─────────────────────────────────────────────────────────────

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const signupSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[@$!%*?&]/, "Password must contain at least one special character"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

// ─── Event Schemas ────────────────────────────────────────────────────────────

export const createEventSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.string().min(1, "Please select a category"),
  date: z.string().min(1, "Date is required"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  venue: z.string().min(3, "Venue must be at least 3 characters"),
  maxCapacity: z.number().min(1, "Capacity must be at least 1"),
  waitListedEnabled: z.boolean(),
  status: z.enum(["PENDING", "APPROVED", "REJECTED", "CANCELLED"]),
});

export const updateEventSchema = createEventSchema.partial();

// ─── Registration Schemas ─────────────────────────────────────────────────────

export const registerEventSchema = z.object({
  additionalNotes: z.string().optional(),
});

export const checkInSchema = z.object({
  checkInMethod: z.enum(["QR_SCAN", "MANUAL"]).default("QR_SCAN"),
});

export const cancelRegistrationSchema = z.object({
  reason: z.string().optional(),
});

// ─── Role Upgrade Schemas ─────────────────────────────────────────────────────

export const roleUpgradeRequestSchema = z.object({
  requestedRole: z.literal("ORGANIZER"),
  reason: z.string().min(10, "Please provide a reason with at least 10 characters"),
});

export const reviewRoleUpgradeSchema = z.object({
  decision: z.enum(["APPROVED", "REJECTED"]),
  reason: z.string().optional(),
});

// ─── Media Schemas ────────────────────────────────────────────────────────────

export const uploadMediaSchema = z.object({
  fileUrl: z.string().url("Please provide a valid URL"),
  thumbnailUrl: z.string().url().optional(),
  fileType: z.string().min(1, "File type is required"),
  caption: z.string().optional(),
  altText: z.string().optional(),
  isBanner: z.boolean().default(false),
  isPrimary: z.boolean().default(false),
  position: z.number().default(0),
});

// ─── Type Exports ─────────────────────────────────────────────────────────────

export type LoginFormValues = z.infer<typeof loginSchema>;
export type SignupFormValues = z.infer<typeof signupSchema>;
export type CreateEventFormValues = z.infer<typeof createEventSchema>;
export type UpdateEventFormValues = z.infer<typeof updateEventSchema>;
export type RegisterEventFormValues = z.infer<typeof registerEventSchema>;
export type CheckInFormValues = z.infer<typeof checkInSchema>;
export type CancelRegistrationFormValues = z.infer<typeof cancelRegistrationSchema>;
export type RoleUpgradeRequestFormValues = z.infer<typeof roleUpgradeRequestSchema>;
export type ReviewRoleUpgradeFormValues = z.infer<typeof reviewRoleUpgradeSchema>;
export type UploadMediaFormValues = z.infer<typeof uploadMediaSchema>;
