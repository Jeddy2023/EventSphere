"use client";

import { Suspense, useEffect, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, Calendar, X } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventCard from "@/components/events/EventCard";
import { eventsService, EVENT_CATEGORIES } from "@/services/events.service";
import type { Event } from "@/types";

const statusOptions = ["All", "APPROVED", "PENDING"];

function EventsContent() {
  const searchParams = useSearchParams();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All");
  const [selectedStatus, setSelectedStatus] = useState("APPROVED");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    eventsService.getAll()
      .then(setEvents)
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return events.filter((e) => {
      const matchSearch =
        !search ||
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.description.toLowerCase().includes(search.toLowerCase()) ||
        e.venue.toLowerCase().includes(search.toLowerCase());
      const matchCategory = selectedCategory === "All" || e.category === selectedCategory;
      const matchStatus = selectedStatus === "All" || e.status === selectedStatus;
      return matchSearch && matchCategory && matchStatus;
    });
  }, [events, search, selectedCategory, selectedStatus]);

  return (
    <>
      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 pb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events by name, venue..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder:text-white/30 focus:outline-none focus:border-violet-500 transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 hover:border-white/20 text-white/70 hover:text-white transition-colors text-sm"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {(selectedCategory !== "All" || selectedStatus !== "APPROVED") && (
              <span className="w-2 h-2 rounded-full bg-violet-500" />
            )}
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 p-4 rounded-xl bg-white/3 border border-white/5 space-y-4">
            <div>
              <p className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Category</p>
              <div className="flex flex-wrap gap-2">
                {["All", ...EVENT_CATEGORIES].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      selectedCategory === cat
                        ? "bg-violet-600 text-white"
                        : "bg-white/5 text-white/50 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Status</p>
              <div className="flex gap-2">
                {statusOptions.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedStatus(s)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      selectedStatus === s
                        ? "bg-violet-600 text-white"
                        : "bg-white/5 text-white/50 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="max-w-6xl mx-auto px-4 pb-24">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="h-80 rounded-2xl bg-white/3 border border-white/5 animate-pulse" />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <>
            <p className="text-white/40 text-sm mb-6">{filtered.length} event{filtered.length !== 1 && "s"} found</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-24">
            <Calendar className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <p className="text-white/40 text-xl font-semibold">No events found</p>
            <p className="text-white/30 text-sm mt-2">Try adjusting your filters or search query</p>
            <button
              onClick={() => { setSearch(""); setSelectedCategory("All"); setSelectedStatus("APPROVED"); }}
              className="mt-5 text-sm text-violet-400 hover:text-violet-300 underline transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <Navbar />

      {/* Header */}
      <div className="pt-28 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="relative">
          <h1 className="text-4xl sm:text-5xl font-black text-white">
            All <span className="gradient-text">Events</span>
          </h1>
          <p className="mt-3 text-white/50 text-lg max-w-xl mx-auto">
            Discover upcoming and past college events across all departments
          </p>
        </div>
      </div>

      <Suspense fallback={
        <div className="max-w-6xl mx-auto px-4 pb-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="h-80 rounded-2xl bg-white/3 border border-white/5 animate-pulse" />
            ))}
          </div>
        </div>
      }>
        <EventsContent />
      </Suspense>

      <Footer />
    </div>
  );
}
