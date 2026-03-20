"use client";

import Link from "next/link";
import { Calendar, MapPin, Users, Clock, ArrowRight } from "lucide-react";
import { cn, formatDate, formatTime, getCapacityPercent, getCapacityColor, getCategoryColor, truncate } from "@/lib/utils";
import type { Event } from "@/types";

interface EventCardProps {
  event: Event;
  className?: string;
}

const statusLabel: Record<string, string> = {
  APPROVED: "Active",
  PENDING: "Pending",
  REJECTED: "Rejected",
  CANCELLED: "Cancelled",
};

const statusStyles: Record<string, string> = {
  APPROVED: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  PENDING: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  REJECTED: "text-red-400 bg-red-400/10 border-red-400/20",
  CANCELLED: "text-gray-400 bg-gray-400/10 border-gray-400/20",
};

export default function EventCard({ event, className }: EventCardProps) {
  const capacityPercent = getCapacityPercent(event.seatBooked, event.maxCapacity);
  const isFull = event.seatBooked >= event.maxCapacity;
  const seatsLeft = event.maxCapacity - event.seatBooked;

  return (
    <Link href={`/events/${event.id}`}>
      <div
        className={cn(
          "group relative bg-[#12121A] border border-white/5 rounded-2xl overflow-hidden",
          "hover:border-violet-500/30 hover:shadow-xl hover:shadow-violet-500/10",
          "transition-all duration-300 cursor-pointer",
          className
        )}
      >
        {/* Banner / Placeholder */}
        <div className="relative h-44 bg-gradient-to-br from-violet-900/40 to-indigo-900/40 overflow-hidden">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center">
              <Calendar className="w-8 h-8 text-violet-400" />
            </div>
          </div>
          {/* Status badge */}
          <div className="absolute top-3 right-3">
            <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full border", statusStyles[event.status])}>
              {statusLabel[event.status]}
            </span>
          </div>
          {/* Category */}
          <div className="absolute top-3 left-3">
            <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full border", getCategoryColor(event.category))}>
              {event.category}
            </span>
          </div>
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#12121A] to-transparent opacity-60" />
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-semibold text-white group-hover:text-violet-300 transition-colors line-clamp-1">
            {event.title}
          </h3>
          <p className="mt-1.5 text-sm text-white/50 line-clamp-2 leading-relaxed">
            {truncate(event.description, 100)}
          </p>

          {/* Details */}
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-sm text-white/40">
              <Calendar className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
              <span>{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/40">
              <Clock className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
              <span>{formatTime(event.startTime)} – {formatTime(event.endTime)}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/40">
              <MapPin className="w-3.5 h-3.5 text-pink-400 flex-shrink-0" />
              <span className="truncate">{event.venue}</span>
            </div>
          </div>

          {/* Capacity Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <Users className="w-3 h-3" />
                <span>{event.seatBooked}/{event.maxCapacity} registered</span>
              </div>
              {isFull ? (
                <span className="text-xs text-orange-400 font-medium">
                  {event.waitListedEnabled ? "Waitlist" : "Full"}
                </span>
              ) : (
                <span className="text-xs text-emerald-400 font-medium">{seatsLeft} left</span>
              )}
            </div>
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all", getCapacityColor(capacityPercent))}
                style={{ width: `${Math.min(capacityPercent, 100)}%` }}
              />
            </div>
          </div>

          {/* CTA */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-white/30">View details</span>
            <ArrowRight className="w-4 h-4 text-violet-400 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
}
