"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle,
  Clock,
  Trophy,
  ArrowRight,
  BookOpen,
  Loader2,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/lib/auth";
import { registrationsService } from "@/services/registrations.service";
import { eventsService } from "@/services/events.service";
import { formatDate, formatTime, getStatusColor } from "@/lib/utils";
import type { Registration, Event } from "@/types";

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoading) return;
    Promise.all([
      registrationsService.getMyRegistrations().catch(() => []),
      eventsService.getAll().catch(() => []),
    ])
      .then(([regs, evts]) => {
        setRegistrations(regs);
        setEvents(evts.filter((e) => e.status === "APPROVED").slice(0, 4));
      })
      .finally(() => setLoading(false));
  }, [isLoading]);

  const confirmed = registrations.filter((r) => r.status === "CONFIRMED");
  const attended = registrations.filter((r) => r.isCheckedIn);
  const upcoming = registrations.filter(
    (r) => r.status === "CONFIRMED" && !r.isCheckedIn
  );

  const stats = [
    {
      label: "Total Registrations",
      value: registrations.length,
      icon: Calendar,
      color: "from-violet-600 to-indigo-600",
    },
    {
      label: "Confirmed",
      value: confirmed.length,
      icon: CheckCircle,
      color: "from-emerald-600 to-teal-600",
    },
    {
      label: "Upcoming",
      value: upcoming.length,
      icon: Clock,
      color: "from-cyan-600 to-blue-600",
    },
    {
      label: "Attended",
      value: attended.length,
      icon: Trophy,
      color: "from-amber-600 to-orange-600",
    },
  ];

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome */}
        <div>
          <h1 className="text-2xl font-black text-white">
            Welcome back,{" "}
            <span className="gradient-text">{user?.firstName}</span> 👋
          </h1>
          <p className="text-white/50 mt-1">
            Here&apos;s what&apos;s happening with your events.
          </p>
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
                className="p-5 rounded-2xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors"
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Registrations */}
          <div className="rounded-2xl bg-white/3 border border-white/5">
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <h2 className="font-semibold text-white">My Registrations</h2>
              <Link
                href="/dashboard/registrations"
                className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1"
              >
                View All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            {loading ? (
              <div className="p-5 space-y-3">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="h-14 rounded-xl bg-white/3 animate-pulse"
                  />
                ))}
              </div>
            ) : registrations.length === 0 ? (
              <div className="p-8 text-center">
                <Calendar className="w-10 h-10 text-white/20 mx-auto mb-2" />
                <p className="text-sm text-white/40">No registrations yet</p>
                <Link
                  href="/events"
                  className="mt-3 inline-block text-xs text-violet-400 hover:text-violet-300"
                >
                  Browse Events →
                </Link>
              </div>
            ) : (
              <div className="p-3 space-y-2">
                {registrations.slice(0, 4).map((reg) => (
                  <div
                    key={reg.id}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/3 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-4 h-4 text-violet-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {reg.eventId}
                      </p>
                      <p className="text-xs text-white/40">
                        {formatDate(reg.registeredOn)}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full border ${getStatusColor(reg.status)}`}
                    >
                      {reg.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming Events */}
          <div className="rounded-2xl bg-white/3 border border-white/5">
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <h2 className="font-semibold text-white">Discover Events</h2>
              <Link
                href="/events"
                className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1"
              >
                View All <ArrowRight className="w-3 h-3" />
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
              <div className="p-8 text-center">
                <BookOpen className="w-10 h-10 text-white/20 mx-auto mb-2" />
                <p className="text-sm text-white/40">No events available</p>
              </div>
            ) : (
              <div className="p-3 space-y-2">
                {events.map((event) => (
                  <Link key={event.id} href={`/events/${event.id}`}>
                    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                      <div className="w-9 h-9 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-4 h-4 text-indigo-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                          {event.title}
                        </p>
                        <p className="text-xs text-white/40">
                          {formatDate(event.date)} ·{" "}
                          {formatTime(event.startTime)}
                        </p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-white/30" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Role Upgrade CTA */}
        {user?.role === "PARTICIPANT" && (
          <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-900/30 to-indigo-900/30 border border-violet-500/20">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
              <div>
                <h3 className="font-bold text-white">
                  Want to organize events?
                </h3>
                <p className="text-sm text-white/60 mt-1">
                  Apply for an Organizer role to create and manage your own
                  campus events.
                </p>
              </div>
              <Link
                href="/dashboard/role-upgrade"
                className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Apply Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
