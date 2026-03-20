"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import AdminLayout from "@/components/layout/AdminLayout";
import EventForm from "@/components/events/EventForm";
import CloudinaryUpload from "@/components/media/CloudinaryUpload";
import { eventsService } from "@/services/events.service";
import { mediaService } from "@/services/media.service";
import type { CreateEventFormValues } from "@/schemas";
import toast from "react-hot-toast";

export default function CreateEventPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [bannerUrl, setBannerUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");

  const handleSubmit = async (data: CreateEventFormValues) => {
    setLoading(true);
    try {
      const { event } = await eventsService.create(data);

      if (bannerUrl) {
        await mediaService.upload(event.id, {
          fileUrl: bannerUrl,
          thumbnailUrl: thumbnailUrl || bannerUrl,
          fileType: "image/jpeg",
          isBanner: true,
          isPrimary: true,
          position: 0,
        });
      }

      toast.success("Event created! Waiting for admin approval.");
      router.push("/organizer/events");
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      toast.error(e.response?.data?.message || "Failed to create event");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout isOrganizer>
      <div className="max-w-2xl space-y-6">
        <div>
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-white/50 hover:text-white mb-4 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <h1 className="text-2xl font-black text-white">Create New Event</h1>
          <p className="text-white/50 mt-1">
            Fill in the details below. The event will be reviewed before
            publishing.
          </p>
        </div>

        {/* Info Banner */}
        <div className="flex items-start gap-3 p-4 rounded-xl bg-violet-500/10 border border-violet-500/20">
          <Calendar className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-violet-300">
            New events enter <span className="font-semibold">Pending</span>{" "}
            status and must be approved by an admin before they appear publicly.
          </p>
        </div>

        {/* Cloudinary Banner Upload */}
        <div className="p-6 rounded-2xl bg-white/3 border border-white/5">
          <CloudinaryUpload
            label="Event Banner Image (Optional)"
            folder="eventsphere/banners"
            onUpload={({ fileUrl, thumbnailUrl }) => {
              setBannerUrl(fileUrl);
              setThumbnailUrl(thumbnailUrl);
            }}
          />
        </div>

        {/* Event Form */}
        <div className="p-6 rounded-2xl bg-white/3 border border-white/5">
          <EventForm
            onSubmit={handleSubmit}
            isLoading={loading}
            submitLabel="Create Event"
          />
        </div>
      </div>
    </AdminLayout>
  );
}
