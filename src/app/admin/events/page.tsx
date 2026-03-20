"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar,
  CheckCircle,
  XCircle,
  Trash2,
  Search,
  Loader2,
} from "lucide-react";
import AdminLayout from "@/components/layout/AdminLayout";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { useAuth } from "@/lib/auth";
import { eventsService } from "@/services/events.service";
import { formatDate, getCategoryColor, getStatusColor } from "@/lib/utils";
import type { Event } from "@/types";
import toast from "react-hot-toast";

export default function AdminEventsPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [processing, setProcessing] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Event | null>(null);

  useEffect(() => {
    if (!isLoading && user && user.role !== "ADMIN") {
      router.push("/dashboard");
      return;
    }
    if (isLoading) return;

    eventsService
      .getAll()
      .then(setEvents)
      .catch(() => toast.error("Failed to load events"))
      .finally(() => setLoading(false));
  }, [isLoading, user, router]);

  const handleApprove = async (id: string) => {
    setProcessing(id);
    try {
      await eventsService.update(id, { status: "APPROVED" });
      setEvents((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status: "APPROVED" } : e))
      );
      toast.success("Event approved and published!");
    } catch {
      toast.error("Failed to approve event");
    } finally {
      setProcessing(null);
    }
  };

  const handleReject = async (id: string) => {
    setProcessing(id);
    try {
      await eventsService.update(id, { status: "REJECTED" });
      setEvents((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status: "REJECTED" } : e))
      );
      toast.success("Event rejected");
    } catch {
      toast.error("Failed to reject event");
    } finally {
      setProcessing(null);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setProcessing(deleteTarget.id);
    try {
      await eventsService.delete(deleteTarget.id);
      setEvents((prev) => prev.filter((e) => e.id !== deleteTarget.id));
      toast.success("Event deleted permanently");
      setDeleteTarget(null);
    } catch {
      toast.error("Failed to delete event");
    } finally {
      setProcessing(null);
    }
  };

  const filtered = events.filter((e) => {
    const matchSearch =
      !search || e.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "ALL" || e.status === filterStatus;
    return matchSearch && matchStatus;
  });

  if (isLoading || !user) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white">Manage Events</h1>
            <p className="text-white/50 mt-1">
              Approve, reject, or remove events
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder:text-white/30 focus:outline-none focus:border-violet-500 transition-colors text-sm"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {["ALL", "PENDING", "APPROVED", "REJECTED"].map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  filterStatus === s
                    ? "bg-violet-600 text-white"
                    : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-16 rounded-2xl bg-white/3 animate-pulse"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center rounded-2xl border border-white/5 bg-white/2">
            <Calendar className="w-14 h-14 text-white/20 mx-auto mb-3" />
            <p className="text-white/40">No events found</p>
          </div>
        ) : (
          <div className="rounded-2xl border border-white/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5 bg-white/2">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider">
                      Event
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider hidden sm:table-cell">
                      Category
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider hidden md:table-cell">
                      Date
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider hidden lg:table-cell">
                      Capacity
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-right px-5 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filtered.map((event) => (
                    <tr
                      key={event.id}
                      className="hover:bg-white/2 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-white line-clamp-1">
                          {event.title}
                        </p>
                        <p className="text-xs text-white/40 mt-0.5">
                          {event.venue}
                        </p>
                      </td>
                      <td className="px-4 py-4 hidden sm:table-cell">
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded-full border ${getCategoryColor(event.category)}`}
                        >
                          {event.category}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-white/60 hidden md:table-cell">
                        {formatDate(event.date)}
                      </td>
                      <td className="px-4 py-4 text-sm text-white/60 hidden lg:table-cell">
                        {event.seatBooked}/{event.maxCapacity}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${getStatusColor(event.status)}`}
                        >
                          {event.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {event.status === "PENDING" && (
                            <>
                              <button
                                onClick={() => handleApprove(event.id)}
                                disabled={processing === event.id}
                                className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors disabled:opacity-50"
                                title="Approve"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleReject(event.id)}
                                disabled={processing === event.id}
                                className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors disabled:opacity-50"
                                title="Reject"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => setDeleteTarget(event)}
                            className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation */}
      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete Event"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-white/60 text-sm">
            Permanently delete{" "}
            <span className="text-white font-semibold">
              {deleteTarget?.title}
            </span>
            ? This cannot be undone.
          </p>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              loading={processing === deleteTarget?.id}
              className="flex-1"
            >
              Delete Event
            </Button>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  );
}
