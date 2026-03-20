"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  Plus,
  Users,
  Star,
  ArrowRight,
  TrendingUp,
  Loader2,
} from "lucide-react";
import AdminLayout from "@/components/layout/AdminLayout";
import { useAuth } from "@/lib/auth";
import { eventsService } from "@/services/events.service";
import { formatDate, getStatusColor } from "@/lib/utils";
import type { Event } from "@/types";

export default function OrganizerDashboard() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (
      !isLoading &&
      user &&
      user.role !== "ORGANIZER" &&
      user.role !== "ADMIN"
    ) {
      router.push("/dashboard");
      return;
    }
    if (isLoading) return;

    eventsService
      .getMyEvents()
      .then(setEvents)
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return (
      <AdminLayout isOrganizer>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
        </div>
      </AdminLayout>
    );
  }

  const approved = events.filter((e) => e.status === "APPROVED");
  const pending = events.filter((e) => e.status === "PENDING");
  const totalRegistrations = events.reduce(
    (sum, e) => sum + e.seatBooked,
    0
  );

  const stats = [
    {
      label: "My Events",
      value: events.length,
      icon: Calendar,
      color: "from-violet-600 to-indigo-600",
    },
    {
      label: "Published",
      value: approved.length,
      icon: TrendingUp,
      color: "from-emerald-600 to-teal-600",
    },
    {
      label: "Pending",
      value: pending.length,
      icon: Star,
      color: "from-amber-600 to-orange-600",
    },
    {
      label: "Total Registrations",
      value: totalRegistrations,
      icon: Users,
      color: "from-cyan-600 to-blue-600",
    },
  ];

  return (
    <AdminLayout isOrganizer>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-white">
              Welcome,{" "}
              <span className="gradient-text">{user?.firstName}</span>
            </h1>
            <p className="text-white/50 mt-1">Your organizer dashboard</p>
          </div>
          <Link
            href="/organizer/events/create"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/25"
          >
            <Plus className="w-4 h-4" />
            New Event
          </Link>
        </div>

        {/* Stats */}
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-28 rounded-2xl bg-white/3 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map(({ label, value, icon: Icon, color }) => (
              <div
                key={label}
                className="p-5 rounded-2xl bg-white/3 border border-white/5"
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-black text-white">{value}</div>
                <div className="text-xs text-white/40 mt-1">{label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Events List */}
        <div className="rounded-2xl bg-white/3 border border-white/5">
          <div className="flex items-center justify-between p-5 border-b border-white/5">
            <h2 className="font-semibold text-white">My Events</h2>
            <Link
              href="/organizer/events"
              className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1"
            >
              Manage All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {loading ? (
            <div className="p-5 space-y-3">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-16 rounded-xl bg-white/3 animate-pulse"
                />
              ))}
            </div>
          ) : events.length === 0 ? (
            <div className="p-12 text-center">
              <Calendar className="w-12 h-12 text-white/20 mx-auto mb-3" />
              <p className="text-white/40 text-sm">No events created yet</p>
              <Link
                href="/organizer/events/create"
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-500 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Create First Event
              </Link>
            </div>
          ) : (
            <div className="p-3 space-y-2">
              {events.slice(0, 6).map((event) => (
                <Link key={event.id} href={`/organizer/events/${event.id}`}>
                  <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-violet-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {event.title}
                      </p>
                      <p className="text-xs text-white/40">
                        {formatDate(event.date)} · {event.seatBooked}/
                        {event.maxCapacity} registered
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full border ${getStatusColor(event.status)}`}
                    >
                      {event.status}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
