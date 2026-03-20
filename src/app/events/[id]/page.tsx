"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ArrowLeft,
  Share2,
  CalendarPlus,
  CheckCircle,
  XCircle,
  Loader2,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { eventsService } from "@/services/events.service";
import { registrationsService } from "@/services/registrations.service";
import { useAuth } from "@/lib/auth";
import {
  formatDate,
  formatTime,
  getCapacityPercent,
  getCapacityColor,
  getCategoryColor,
  getStatusColor,
} from "@/lib/utils";
import type { Event } from "@/types";
import toast from "react-hot-toast";

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    eventsService
      .getById(id)
      .then(setEvent)
      .catch(() => toast.error("Event not found"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleRegister = async () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to register for events");
      router.push("/login");
      return;
    }
    setRegistering(true);
    try {
      const res = await registrationsService.register(id, {});
      toast.success(
        res.registration.status === "WAITLIST"
          ? "Added to waitlist successfully!"
          : "Registered successfully! Check your dashboard."
      );
      setShowConfirm(false);
      const updated = await eventsService.getById(id);
      setEvent(updated);
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      toast.error(e.response?.data?.message || "Registration failed");
    } finally {
      setRegistering(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: event?.title,
        text: event?.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    }
  };

  const handleAddToCalendar = () => {
    if (!event) return;
    const start =
      new Date(event.startTime)
        .toISOString()
        .replace(/[-:]/g, "")
        .split(".")[0] + "Z";
    const end =
      new Date(event.endTime)
        .toISOString()
        .replace(/[-:]/g, "")
        .split(".")[0] + "Z";
    const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${start}/${end}&location=${encodeURIComponent(event.venue)}&details=${encodeURIComponent(event.description)}`;
    window.open(url, "_blank");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-violet-400" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex flex-col items-center justify-center gap-4">
        <XCircle className="w-16 h-16 text-red-400" />
        <p className="text-white/60 text-lg">Event not found</p>
        <Button
          onClick={() => router.push("/events")}
          variant="outline"
          size="sm"
        >
          Back to Events
        </Button>
      </div>
    );
  }

  const capacityPercent = getCapacityPercent(
    event.seatBooked,
    event.maxCapacity
  );
  const isFull = event.seatBooked >= event.maxCapacity;

  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 pt-28 pb-24">
        {/* Back */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-white/50 hover:text-white mb-8 transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Events
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Banner */}
            <div className="relative h-48 sm:h-64 rounded-2xl bg-gradient-to-br from-violet-900/50 to-indigo-900/50 border border-white/5 overflow-hidden">
              <div className="absolute inset-0 bg-grid opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Calendar className="w-20 h-20 text-violet-400/30" />
              </div>
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full border ${getCategoryColor(event.category)}`}
                >
                  {event.category}
                </span>
              </div>
              <div className="absolute top-4 right-4">
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full border ${getStatusColor(event.status)}`}
                >
                  {event.status}
                </span>
              </div>
            </div>

            {/* Title & Description */}
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">
                {event.title}
              </h1>
              <p className="mt-4 text-white/60 leading-relaxed">
                {event.description}
              </p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Calendar,
                  label: "Date",
                  value: formatDate(event.date),
                  color: "text-violet-400",
                },
                {
                  icon: Clock,
                  label: "Time",
                  value: `${formatTime(event.startTime)} – ${formatTime(event.endTime)}`,
                  color: "text-cyan-400",
                },
                {
                  icon: MapPin,
                  label: "Venue",
                  value: event.venue,
                  color: "text-pink-400",
                },
                {
                  icon: Users,
                  label: "Capacity",
                  value: `${event.seatBooked}/${event.maxCapacity} registered`,
                  color: "text-emerald-400",
                },
              ].map(({ icon: Icon, label, value, color }) => (
                <div
                  key={label}
                  className="p-4 rounded-xl bg-white/3 border border-white/5"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className={`w-4 h-4 ${color}`} />
                    <span className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                      {label}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-white">{value}</p>
                </div>
              ))}
            </div>

            {/* Capacity Bar */}
            <div className="p-4 rounded-xl bg-white/3 border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-white">
                  Registration Progress
                </span>
                <span className="text-sm font-bold text-white">
                  {capacityPercent}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${getCapacityColor(capacityPercent)}`}
                  style={{
                    width: `${Math.min(capacityPercent, 100)}%`,
                  }}
                />
              </div>
              <p className="text-xs text-white/40 mt-2">
                {event.maxCapacity - event.seatBooked} seats remaining
                {event.waitListedEnabled && isFull && " · Waitlist enabled"}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Register Card */}
            <div className="p-6 rounded-2xl bg-white/3 border border-white/5 space-y-4">
              <h3 className="font-semibold text-white text-lg">
                {isFull
                  ? event.waitListedEnabled
                    ? "Join Waitlist"
                    : "Event Full"
                  : "Register Now"}
              </h3>

              {event.status !== "APPROVED" ? (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                  <XCircle className="w-4 h-4 text-yellow-400" />
                  <p className="text-sm text-yellow-400">
                    Registration not available (Event is{" "}
                    {event.status.toLowerCase()})
                  </p>
                </div>
              ) : isFull && !event.waitListedEnabled ? (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                  <XCircle className="w-4 h-4 text-red-400" />
                  <p className="text-sm text-red-400">
                    This event is fully booked
                  </p>
                </div>
              ) : (
                <Button
                  onClick={() => {
                    if (!isAuthenticated) {
                      router.push("/login");
                      return;
                    }
                    setShowConfirm(true);
                  }}
                  className="w-full"
                  variant={isFull ? "secondary" : "primary"}
                >
                  <CheckCircle className="w-4 h-4" />
                  {isAuthenticated
                    ? isFull
                      ? "Join Waitlist"
                      : "Register for Event"
                    : "Sign In to Register"}
                </Button>
              )}

              {user && (
                <p className="text-xs text-white/40 text-center">
                  Registering as{" "}
                  <span className="text-white/60">{user.email}</span>
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="p-4 rounded-2xl bg-white/3 border border-white/5 space-y-2">
              <button
                onClick={handleShare}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                Share Event
              </button>
              <button
                onClick={handleAddToCalendar}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              >
                <CalendarPlus className="w-4 h-4" />
                Add to Google Calendar
              </button>
            </div>

            {/* Organizer */}
            <div className="p-4 rounded-2xl bg-white/3 border border-white/5">
              <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">
                Organized By
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                  ES
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    EventSphere Team
                  </p>
                  <p className="text-xs text-white/40">Verified Organizer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirm Registration Modal */}
      <Modal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        title="Confirm Registration"
      >
        <div className="space-y-4">
          <p className="text-white/60">
            You&apos;re about to register for{" "}
            <span className="text-white font-semibold">{event.title}</span>.
          </p>
          <div className="p-3 rounded-xl bg-white/5 space-y-1.5 text-sm">
            <div className="flex justify-between text-white/60">
              <span>Date:</span>
              <span className="text-white">{formatDate(event.date)}</span>
            </div>
            <div className="flex justify-between text-white/60">
              <span>Time:</span>
              <span className="text-white">
                {formatTime(event.startTime)}
              </span>
            </div>
            <div className="flex justify-between text-white/60">
              <span>Venue:</span>
              <span className="text-white">{event.venue}</span>
            </div>
          </div>
          {isFull && (
            <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/20">
              <p className="text-sm text-orange-400">
                This event is full. You&apos;ll be added to the waitlist and
                notified if a spot opens.
              </p>
            </div>
          )}
          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setShowConfirm(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleRegister}
              loading={registering}
              className="flex-1"
            >
              Confirm
            </Button>
          </div>
        </div>
      </Modal>

      <Footer />
    </div>
  );
}
