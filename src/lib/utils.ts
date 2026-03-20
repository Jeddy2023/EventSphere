import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow, isPast } from "date-fns";

// ─── Tailwind Class Merger ────────────────────────────────────────────────────

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── Date Formatters ──────────────────────────────────────────────────────────

export function formatDate(date: string | Date): string {
  return format(new Date(date), "MMM dd, yyyy");
}

export function formatDateTime(date: string | Date): string {
  return format(new Date(date), "MMM dd, yyyy • h:mm a");
}

export function formatTime(date: string | Date): string {
  return format(new Date(date), "h:mm a");
}

export function timeAgo(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function isEventPast(date: string | Date): boolean {
  return isPast(new Date(date));
}

// ─── Status Helpers ───────────────────────────────────────────────────────────

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    PENDING: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    APPROVED: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    REJECTED: "text-red-400 bg-red-400/10 border-red-400/20",
    CANCELLED: "text-gray-400 bg-gray-400/10 border-gray-400/20",
    CONFIRMED: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    WAITLIST: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  };
  return map[status] || "text-gray-400 bg-gray-400/10 border-gray-400/20";
}

export function getRoleBadgeColor(role: string): string {
  const map: Record<string, string> = {
    ADMIN: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    ORGANIZER: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    PARTICIPANT: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  };
  return map[role] || "text-gray-400 bg-gray-400/10 border-gray-400/20";
}

// ─── Capacity Helpers ─────────────────────────────────────────────────────────

export function getCapacityPercent(booked: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((booked / total) * 100);
}

export function getCapacityColor(percent: number): string {
  if (percent >= 90) return "bg-red-500";
  if (percent >= 70) return "bg-orange-500";
  return "bg-emerald-500";
}

// ─── String Helpers ───────────────────────────────────────────────────────────

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "…";
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

// ─── Error Helpers ────────────────────────────────────────────────────────────

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "object" && error !== null) {
    const e = error as { response?: { data?: { message?: string } }; message?: string };
    return e.response?.data?.message || e.message || "An unexpected error occurred";
  }
  return "An unexpected error occurred";
}

// ─── Category Colors ──────────────────────────────────────────────────────────

export function getCategoryColor(category: string): string {
  const map: Record<string, string> = {
    Technology: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    Cultural: "bg-pink-500/20 text-pink-300 border-pink-500/30",
    Sports: "bg-green-500/20 text-green-300 border-green-500/30",
    Academic: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    Workshop: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    Seminar: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    Competition: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  };
  return map[category] || "bg-gray-500/20 text-gray-300 border-gray-500/30";
}
