"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Users, CheckCircle, QrCode, Upload, Loader2 } from "lucide-react";
import AdminLayout from "@/components/layout/AdminLayout";
import EventForm from "@/components/events/EventForm";
import CloudinaryUpload from "@/components/media/CloudinaryUpload";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { eventsService } from "@/services/events.service";
import { registrationsService } from "@/services/registrations.service";
import { mediaService } from "@/services/media.service";
import { getStatusColor, formatDate, getInitials } from "@/lib/utils";
import type { Event, Registration } from "@/types";
import type { UpdateEventFormValues } from "@/schemas";
import toast from "react-hot-toast";

export default function EditEventPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(null);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [checkingIn, setCheckingIn] = useState<string | null>(null);
  const [uploadModal, setUploadModal] = useState(false);
  const [uploadUrl, setUploadUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState<"details" | "registrations" | "media">("details");

  useEffect(() => {
    Promise.all([
      eventsService.getById(id),
      registrationsService.getEventRegistrations(id).catch(() => []),
    ]).then(([evt, regs]) => {
      setEvent(evt);
      setRegistrations(regs);
    }).catch(() => toast.error("Failed to load event"))
    .finally(() => setLoading(false));
  }, [id]);

  const handleUpdate = async (data: UpdateEventFormValues) => {
    setSaving(true);
    try {
      const { event: updated } = await eventsService.update(id, data);
      setEvent(updated);
      toast.success("Event updated successfully!");
    } catch { toast.error("Failed to update event"); }
    finally { setSaving(false); }
  };

  const handleCheckIn = async (regId: string) => {
    setCheckingIn(regId);
    try {
      await registrationsService.checkIn(regId, { checkInMethod: "QR_SCAN" });
      setRegistrations((prev) =>
        prev.map((r) => r.id === regId ? { ...r, isCheckedIn: true } : r)
      );
      toast.success("Attendee checked in!");
    } catch { toast.error("Check-in failed"); }
    finally { setCheckingIn(null); }
  };

  const handleMediaUpload = async () => {
    if (!uploadUrl) return;
    setUploading(true);
    try {
      await mediaService.upload(id, {
        fileUrl: uploadUrl,
        fileType: "image/jpeg",
        isBanner: false,
        isPrimary: false,
        position: 0,
      });
      toast.success("Media uploaded!");
      setUploadModal(false);
      setUploadUrl("");
    } catch { toast.error("Upload failed"); }
    finally { setUploading(false); }
  };

  if (loading) {
    return (
      <AdminLayout isOrganizer>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
        </div>
      </AdminLayout>
    );
  }

  if (!event) {
    return (
      <AdminLayout isOrganizer>
        <p className="text-white/50">Event not found</p>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout isOrganizer>
      <div className="space-y-6">
        <div>
          <button onClick={() => router.back()} className="flex items-center gap-2 text-white/50 hover:text-white mb-4 transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />
            Back to Events
          </button>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-black text-white line-clamp-1">{event.title}</h1>
              <span className={`inline-flex mt-1 text-xs font-medium px-2.5 py-1 rounded-full border ${getStatusColor(event.status)}`}>
                {event.status}
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-white/5 rounded-xl w-fit">
          {(["details", "registrations", "media"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                activeTab === tab ? "bg-violet-600 text-white" : "text-white/50 hover:text-white"
              }`}
            >
              {tab}
              {tab === "registrations" && ` (${registrations.length})`}
            </button>
          ))}
        </div>

        {activeTab === "details" && (
          <div className="max-w-2xl p-6 rounded-2xl bg-white/3 border border-white/5">
            <EventForm
              onSubmit={handleUpdate}
              defaultValues={{
                title: event.title,
                description: event.description,
                category: event.category,
                venue: event.venue,
                maxCapacity: event.maxCapacity,
                waitListedEnabled: event.waitListedEnabled,
                status: event.status,
              }}
              isLoading={saving}
              submitLabel="Update Event"
            />
          </div>
        )}

        {activeTab === "registrations" && (
          <div className="rounded-2xl bg-white/3 border border-white/5">
            <div className="p-5 border-b border-white/5 flex items-center justify-between">
              <h2 className="font-semibold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-violet-400" />
                Registrations ({registrations.length})
              </h2>
            </div>
            {registrations.length === 0 ? (
              <div className="p-10 text-center">
                <Users className="w-10 h-10 text-white/20 mx-auto mb-2" />
                <p className="text-sm text-white/40">No registrations yet</p>
              </div>
            ) : (
              <div className="p-3 space-y-2">
                {registrations.map((reg) => (
                  <div key={reg.id} className="flex items-center gap-3 p-4 rounded-xl hover:bg-white/3 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                      {reg.userId.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">User ID: {reg.userId.slice(0, 16)}...</p>
                      <p className="text-xs text-white/40">{formatDate(reg.registeredOn)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {reg.isCheckedIn ? (
                        <span className="flex items-center gap-1 text-xs text-emerald-400">
                          <CheckCircle className="w-3.5 h-3.5" /> Checked In
                        </span>
                      ) : (
                        <button
                          onClick={() => handleCheckIn(reg.id)}
                          disabled={checkingIn === reg.id}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/20 text-violet-400 text-xs font-medium hover:bg-violet-500/30 transition-colors disabled:opacity-50"
                        >
                          {checkingIn === reg.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <QrCode className="w-3.5 h-3.5" />
                          )}
                          Check In
                        </button>
                      )}
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(reg.status)}`}>
                        {reg.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "media" && (
          <div className="max-w-2xl space-y-4">
            <div className="p-6 rounded-2xl bg-white/3 border border-white/5">
              <h2 className="font-semibold text-white mb-4">Upload Media</h2>
              <CloudinaryUpload
                label="Add event photos"
                folder="eventsphere/events"
                onUpload={({ fileUrl }) => setUploadUrl(fileUrl)}
              />
              {uploadUrl && (
                <Button onClick={handleMediaUpload} loading={uploading} className="mt-4 w-full">
                  <Upload className="w-4 h-4" />
                  Save to Event Gallery
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
