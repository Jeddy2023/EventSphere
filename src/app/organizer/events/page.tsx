"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Calendar, Plus, Edit, Users, Search, Loader2 } from "lucide-react";
import AdminLayout from "@/components/layout/AdminLayout";
import { useAuth } from "@/lib/auth";
import { eventsService } from "@/services/events.service";
import {
  formatDate,
  formatTime,
  getStatusColor,
  getCategoryColor,
  getCapacityPercent,
  getCapacityColor,
} from "@/lib/utils";
import type { Event } from "@/types";
import toast from "react-hot-toast";

export default function OrganizerEventsPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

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
      .catch(() => toast.error("Failed to load events"))
      .finally(() => setLoading(false));
  }, [isLoading, user, router]);

  const filtered = events.filter(
    (e) => !search || e.title.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading || !user) {
    return (
      <AdminLayout isOrganizer>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout isOrganizer>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-white">My Events</h1>
            <p className="text-white/50 mt-1">
              Manage all your created events
            </p>
          </div>
          <Link
            href="/organizer/events/create"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/25"
          >
            <Plus className="w-4 h-4" />
            Create Event
          </Link>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search my events..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder:text-white/30 focus:outline-none focus:border-violet-500 transition-colors text-sm"
          />
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-52 rounded-2xl bg-white/3 animate-pulse"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center rounded-2xl border border-white/5">
            <Calendar className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <p className="text-white/40">No events found</p>
            <Link
              href="/organizer/events/create"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-500"
            >
              <Plus className="w-4 h-4" /> Create Event
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.map((event) => {
              const pct = getCapacityPercent(
                event.seatBooked,
                event.maxCapacity
              );
              return (
                <div
                  key={event.id}
                  className="p-5 rounded-2xl bg-white/3 border border-white/5 hover:border-violet-500/20 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded-full border ${getCategoryColor(event.category)}`}
                        >
                          {event.category}
                        </span>
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded-full border ${getStatusColor(event.status)}`}
                        >
                          {event.status}
                        </span>
                      </div>
                      <h3 className="font-semibold text-white line-clamp-1">
                        {event.title}
                      </h3>
                    </div>
                    <Link
                      href={`/organizer/events/${event.id}`}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors flex-shrink-0"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="space-y-1.5 text-sm text-white/50 mb-4">
                    <p>
                      📅 {formatDate(event.date)} ·{" "}
                      {formatTime(event.startTime)}
                    </p>
                    <p>📍 {event.venue}</p>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-white/40 flex items-center gap-1">
                        <Users className="w-3 h-3" /> {event.seatBooked}/
                        {event.maxCapacity}
                      </span>
                      <span className="text-white/40">{pct}% full</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5">
                      <div
                        className={`h-full rounded-full ${getCapacityColor(pct)}`}
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
