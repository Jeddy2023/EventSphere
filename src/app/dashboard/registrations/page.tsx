"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle, QrCode, X, XCircle, Loader2 } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { useAuth } from "@/lib/auth";
import { registrationsService } from "@/services/registrations.service";
import { formatDate, formatTime, getStatusColor } from "@/lib/utils";
import type { Registration } from "@/types";
import toast from "react-hot-toast";

export default function RegistrationsPage() {
  const { isLoading } = useAuth();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState<string | null>(null);
  const [confirmCancel, setConfirmCancel] = useState<Registration | null>(null);

  useEffect(() => {
    if (isLoading) return;
    registrationsService
      .getMyRegistrations()
      .then(setRegistrations)
      .catch(() => toast.error("Failed to load registrations"))
      .finally(() => setLoading(false));
  }, [isLoading]);

  const handleCancel = async (reg: Registration) => {
    setCancelling(reg.id);
    try {
      await registrationsService.cancel(reg.id, {
        reason: "Cancelled by participant",
      });
      setRegistrations((prev) =>
        prev.map((r) =>
          r.id === reg.id ? { ...r, status: "CANCELLED" as const } : r
        )
      );
      toast.success("Registration cancelled successfully");
      setConfirmCancel(null);
    } catch {
      toast.error("Failed to cancel registration");
    } finally {
      setCancelling(null);
    }
  };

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
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-white">My Registrations</h1>
          <p className="text-white/50 mt-1">
            Track all your event registrations
          </p>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-20 rounded-2xl bg-white/3 animate-pulse"
              />
            ))}
          </div>
        ) : registrations.length === 0 ? (
          <div className="py-20 text-center rounded-2xl border border-white/5 bg-white/2">
            <Calendar className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <p className="text-white/40 text-lg font-semibold">
              No registrations yet
            </p>
            <p className="text-white/30 text-sm mt-1">
              Browse events and register for ones you&apos;re interested in.
            </p>
            <Link
              href="/events"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-500 transition-colors"
            >
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {registrations.map((reg) => (
              <div
                key={reg.id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-2xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-violet-400" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-white text-sm">
                      Event ID: {reg.eventId.slice(0, 16)}...
                    </p>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full border ${getStatusColor(reg.status)}`}
                    >
                      {reg.status}
                    </span>
                    {reg.isCheckedIn && (
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full border text-emerald-400 bg-emerald-400/10 border-emerald-400/20">
                        Checked In ✓
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-white/40 mt-1">
                    Registered on {formatDate(reg.registeredOn)}
                    {reg.checkInTime &&
                      ` · Check-in: ${formatTime(reg.checkInTime)}`}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {reg.status === "CONFIRMED" && !reg.isCheckedIn && (
                    <button
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/20 text-violet-400 text-xs font-medium hover:bg-violet-500/30 transition-colors"
                      onClick={() =>
                        toast.success("Show this QR code at the event!")
                      }
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      QR Code
                    </button>
                  )}
                  {reg.isCheckedIn && (
                    <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium">
                      <CheckCircle className="w-4 h-4" />
                      Attended
                    </div>
                  )}
                  {reg.status === "CONFIRMED" && (
                    <button
                      onClick={() => setConfirmCancel(reg)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-xs font-medium hover:bg-red-500/20 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Confirm Cancel Modal */}
      <Modal
        isOpen={!!confirmCancel}
        onClose={() => setConfirmCancel(null)}
        title="Cancel Registration"
        size="sm"
      >
        <div className="space-y-4">
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20">
            <div className="flex items-center gap-2">
              <XCircle className="w-4 h-4 text-red-400" />
              <p className="text-sm text-red-400">
                This action cannot be undone if cancellation is not allowed by
                event rules.
              </p>
            </div>
          </div>
          <p className="text-sm text-white/60">
            Are you sure you want to cancel this registration?
          </p>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setConfirmCancel(null)}
              className="flex-1"
            >
              Keep It
            </Button>
            <Button
              variant="danger"
              onClick={() => confirmCancel && handleCancel(confirmCancel)}
              loading={cancelling === confirmCancel?.id}
              className="flex-1"
            >
              Cancel Registration
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
